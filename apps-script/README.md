# Website forms → Google Sheets (final setup)

Every form on the site posts to one Google Apps Script web app. It checks each submission against the same form
definitions the website uses (`src/data/forms.json`), adds one row to the matching tab of a **private** Google Sheet,
emails you (optional) and returns a reference number such as `NL-COH-261213-4F2A`. It can only add rows; it never
sends sheet data back out.

**17 tabs are created automatically:** Proposals · Data requests · Training bookings · Contact · Cohort registrations ·
Campaign enquiries · Office support · Workshop requests · Media · Careers · Concerns · Partnerships · Help desk ·
Newsletter · Page feedback · Suggestions · Topic votes. Each has a *Status* column (starts as `New`) you can change to `Replied`, `Closed`, etc.

---

## Setup with your Gmail (about 10 minutes)

**1. Create the sheet**
- Sign in to Google with the Gmail account that should own the data.
- Go to <https://sheets.new> and name it, e.g. **NiTi_LAB website submissions**.
- Copy the ID from the address bar: `https://docs.google.com/spreadsheets/d/`**`THIS_LONG_PART`**`/edit`

**2. Create the script**
- Go to <https://script.google.com> → **New project** → rename it **NiTi_LAB forms**.
- Delete the sample code in `Code.gs` and paste **all** of `apps-script/Code.gs` from this project. Save (Ctrl+S).

**3. Add your settings** (Project Settings ⚙ → *Script properties* → *Add script property*)

| Property | Value |
| --- | --- |
| `SHEET_ID` | the ID from step 1 (required) |
| `NOTIFY_EMAIL` | your Gmail, e.g. `yourname@gmail.com` (optional: an email for each new enquiry, concern and suggestion) |
| `TURNSTILE_SECRET` | optional, see the end |

**4. Authorise and create the tabs**
- In the editor, pick **`setup`** in the function dropdown → **Run**.
- Google asks for permission → choose your Gmail → *Advanced* → *Go to NiTi_LAB forms (unsafe)* → **Allow**.
  ("Unsafe" only means Google has not reviewed your personal script.)
- Open your sheet: the 17 tabs are there.
- Optional check: run **`testSubmission`**. A test row appears in *Contact* and, if you set `NOTIFY_EMAIL`, you get an email.

**5. Publish it as a web app**
- **Deploy → New deployment** → ⚙ *Select type* → **Web app**
- *Execute as*: **Me** · *Who has access*: **Anyone** → **Deploy**
- Copy the **Web app URL** (ends in `/exec`).

> **Already set up?** Paste the new `Code.gs`, run **`setup`** once (it adds the new Proposals, Data requests and
> Training bookings tabs), then **Deploy → Manage deployments → ✏ Edit → Version: New version → Deploy**.

**6. Connect the website**
- GitHub → your repo → **Settings → Secrets and variables → Actions → Variables** → **New repository variable**
  - Name `FORM_ENDPOINT`, value = the Web app URL
- Push any change (or *Actions → Deploy to GitHub Pages → Run workflow*). Done.

**Test it live:** send the contact form on the site; within seconds a row appears in *Contact* with a reference number.

---

## Updating later

- **Changed the script?** Paste the new `Code.gs`, then **Deploy → Manage deployments → ✏ Edit → Version: New version → Deploy**.
  The URL stays the same, so nothing on the website changes.
- **Changed a form?** Edit `src/data/forms.json`, run `npm run apps-script` (regenerates `Code.gs`), paste it into
  Apps Script and deploy a new version as above. Headers update themselves.

## What protects it

| Protection | How |
| --- | --- |
| Private data | The sheet stays in your Google account; the script runs as you. Visitors never get access. |
| Write-only | Submissions are appended; nothing is ever read back out. |
| Strict validation | Only known forms and fields; dropdown, radio and checkbox values must be from the allowed list; email, phone, link and date formats checked; length limits. |
| Formula injection | Values starting with `=`, `+`, `-`, `@` are stored as text, so nothing executes in Sheets. |
| Bots | Hidden honeypot field, minimum fill time, optional Cloudflare Turnstile verified on the server. |
| Abuse | Max 5 submissions per sender per form per hour (one vote per browser), 40 per minute overall. |
| Concurrency | `LockService`, so simultaneous submissions never overwrite each other. |
| Secrets | Sheet ID, email and Turnstile secret live in Script Properties, never in the website. |

## Optional: Cloudflare Turnstile bot check

<https://dash.cloudflare.com> → **Turnstile** → *Add widget* → domain `erbhaweshkafle.github.io` (and your own domain) → *Managed*.
Put the **site key** in the GitHub variable `TURNSTILE_SITE_KEY` and the **secret key** in the Script Property
`TURNSTILE_SECRET`. The check then appears on the eight main forms.

## Note on the endpoint address

On any static website the browser must know where it sends data, so the `/exec` address is visible in developer tools.
Knowing it lets someone *submit* (which the protections above police), not read your sheet.
