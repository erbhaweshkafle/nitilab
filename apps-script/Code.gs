/**
 * NiTi_LAB website forms → Google Sheets
 * --------------------------------------
 * A write-only endpoint: it validates a submission, appends one row and returns a reference number.
 * It never reads data back out, so the public URL cannot be used to see what is in the sheet.
 *
 * Script properties (Project Settings → Script properties):
 *   SHEET_ID          required  ID of the Google Sheet (the long part of its URL)
 *   NOTIFY_EMAIL      optional  address that gets an email for every contact/partner enquiry
 *   TURNSTILE_SECRET  optional  Cloudflare Turnstile secret key; when set, every submission must pass the bot check
 *
 * Deploy: Deploy → New deployment → Web app → Execute as: Me → Who has access: Anyone.
 * Full steps: apps-script/README.md
 */

const TZ = 'Asia/Kathmandu';

const FORMS = {
  contact: {
    sheet: 'Contact',
    fields: ['name', 'email', 'organisation', 'phone', 'topic', 'message'],
    required: ['name', 'email', 'topic', 'message'],
    consent: true
  },
  partner: {
    sheet: 'Partnerships',
    fields: ['name', 'email', 'organisation', 'phone', 'topic', 'message'],
    required: ['name', 'email', 'topic', 'message'],
    consent: true
  },
  newsletter: {
    sheet: 'Newsletter',
    fields: ['email'],
    required: ['email'],
    consent: false
  }
};

const MAX_LEN = { name: 120, email: 160, organisation: 160, phone: 40, topic: 120, message: 5000 };
const MIN_FILL_MS = 2500;        // humans take longer than this to fill a form
const PER_EMAIL_PER_HOUR = 3;    // repeat submissions from one address
const GLOBAL_PER_MINUTE = 30;    // overall flood guard
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

function doPost(e) {
  try {
    const body = parse_(e);
    const form = FORMS[body.form];
    if (!form) return reply_({ ok: false, error: 'invalid_form' });

    // Spam trap: bots fill hidden fields. Pretend success so they learn nothing.
    if (body._gotcha) return reply_({ ok: true, ref: makeRef_(body.form) });
    if (typeof body.elapsed !== 'number' || body.elapsed < MIN_FILL_MS) return reply_({ ok: false, error: 'too_fast' });

    const props = PropertiesService.getScriptProperties();
    const secret = props.getProperty('TURNSTILE_SECRET');
    if (secret && !verifyTurnstile_(secret, body.token)) return reply_({ ok: false, error: 'bot_check' });

    // Validate and normalise
    const data = body.data || {};
    const row = {};
    for (const f of form.fields) {
      let v = String(data[f] == null ? '' : data[f]).replace(/\u0000/g, '').trim();
      if (v.length > MAX_LEN[f]) v = v.slice(0, MAX_LEN[f]);
      row[f] = v;
    }
    for (const f of form.required) if (!row[f]) return reply_({ ok: false, error: 'missing_' + f });
    row.email = row.email.toLowerCase();
    if (!EMAIL_RE.test(row.email)) return reply_({ ok: false, error: 'invalid_email' });
    if (form.consent && data.consent !== true) return reply_({ ok: false, error: 'missing_consent' });

    // Rate limits (Apps Script cannot see IP addresses, so limit per email and globally)
    const cache = CacheService.getScriptCache();
    const emailKey = 'rl_' + hash_(body.form + ':' + row.email);
    const perEmail = Number(cache.get(emailKey) || 0);
    if (perEmail >= PER_EMAIL_PER_HOUR) return reply_({ ok: false, error: 'rate_limited' });
    const minuteKey = 'rl_global_' + Math.floor(Date.now() / 60000);
    const global = Number(cache.get(minuteKey) || 0);
    if (global >= GLOBAL_PER_MINUTE) return reply_({ ok: false, error: 'busy' });
    cache.put(emailKey, String(perEmail + 1), 3600);
    cache.put(minuteKey, String(global + 1), 120);

    // Newsletter: do not store the same address twice
    const ref = makeRef_(body.form);
    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      const sheet = getSheet_(props, form);
      if (body.form === 'newsletter' && emailExists_(sheet, row.email)) return reply_({ ok: true, ref: 'already-subscribed' });
      sheet.appendRow([
        ref,
        Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss'),
        ...form.fields.map((f) => safe_(row[f])),
        safe_(String(body.page || '').slice(0, 200)),
        'New'
      ]);
    } finally {
      lock.releaseLock();
    }

    notify_(props, body.form, ref, row);
    return reply_({ ok: true, ref: ref });
  } catch (err) {
    console.error(err && err.stack ? err.stack : err);
    return reply_({ ok: false, error: 'server' });
  }
}

/** Health check. Returns nothing about the sheet. */
function doGet() {
  return reply_({ ok: true, service: 'nitilab-forms' });
}

/** Run once from the editor: authorises the script and creates the three tabs with headers. */
function setup() {
  const props = PropertiesService.getScriptProperties();
  Object.keys(FORMS).forEach((k) => getSheet_(props, FORMS[k]));
  Logger.log('Tabs ready in sheet ' + props.getProperty('SHEET_ID'));
}

/* ---------- helpers ---------- */

function parse_(e) {
  const raw = e && e.postData && e.postData.contents;
  if (!raw || raw.length > 20000) throw new Error('empty or oversized body');
  return JSON.parse(raw);
}

function getSheet_(props, form) {
  const id = props.getProperty('SHEET_ID');
  if (!id) throw new Error('SHEET_ID script property is not set');
  const ss = SpreadsheetApp.openById(id);
  let sh = ss.getSheetByName(form.sheet);
  if (!sh) {
    sh = ss.insertSheet(form.sheet);
    const header = ['Reference', 'Received (Nepal time)', ...form.fields.map(title_), 'Page', 'Status'];
    sh.appendRow(header);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, header.length).setFontWeight('bold').setBackground('#1736a8').setFontColor('#ffffff');
    sh.autoResizeColumns(1, header.length);
  }
  return sh;
}

function emailExists_(sheet, email) {
  const last = sheet.getLastRow();
  if (last < 2) return false;
  const col = 3; // Reference, Received, Email
  return sheet.getRange(2, col, last - 1, 1).getValues().some((r) => String(r[0]).toLowerCase() === email);
}

/** Stops spreadsheet formula injection: values starting with = + - @ are stored as plain text. */
function safe_(v) {
  v = String(v == null ? '' : v);
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function verifyTurnstile_(secret, token) {
  if (!token || String(token).length > 4096) return false;
  const res = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'post',
    payload: { secret: secret, response: String(token) },
    muteHttpExceptions: true
  });
  try { return JSON.parse(res.getContentText()).success === true; } catch (e) { return false; }
}

function notify_(props, formName, ref, row) {
  const to = props.getProperty('NOTIFY_EMAIL');
  if (!to || formName === 'newsletter') return;
  try {
    const lines = Object.keys(row).map((k) => title_(k) + ': ' + (row[k] || '-'));
    MailApp.sendEmail({
      to: to,
      replyTo: row.email,
      subject: '[NiTi_LAB website] ' + title_(formName) + ' enquiry ' + ref + (row.topic ? ' · ' + row.topic : ''),
      body: lines.join('\n') + '\n\nReply to this email to answer the sender directly.'
    });
  } catch (e) {
    console.error('notify failed: ' + e);
  }
}

function makeRef_(formName) {
  const prefix = { contact: 'NL', partner: 'NP', newsletter: 'NS' }[formName] || 'NX';
  return prefix + '-' + Utilities.formatDate(new Date(), TZ, 'yyMMdd') + '-' + Utilities.getUuid().slice(0, 4).toUpperCase();
}

function hash_(s) {
  return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s)).slice(0, 32);
}

function title_(k) {
  return k.charAt(0).toUpperCase() + k.slice(1);
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
