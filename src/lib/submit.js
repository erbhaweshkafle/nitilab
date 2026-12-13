/**
 * Sends a form to the Google Apps Script endpoint.
 * The URL comes from the build environment (VITE_FORM_ENDPOINT), never from source code.
 * The request is sent as text/plain so the browser makes a simple request (no CORS preflight),
 * which Apps Script web apps can answer.
 */
export const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || ''
export const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || ''

const MESSAGES = {
  too_fast: 'That was quicker than we expected. Please check your details and send again.',
  rate_limited: 'We have already received several messages from this address. We will be in touch soon.',
  busy: 'We are receiving a lot of messages right now. Please try again in a minute.',
  bot_check: 'The security check did not complete. Please tick it again and resend.',
  invalid_email: 'Please check your email address.',
  already_voted: 'You have already voted from this browser. Thank you.',
  missing_consent: 'Please confirm we may use these details to reply.'
}

/** Random, anonymous id kept in this browser so anonymous forms (feedback, votes) can be rate-limited. */
export function clientId() {
  try {
    let id = localStorage.getItem('nl_client')
    if (!id) { id = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2)) ; localStorage.setItem('nl_client', id) }
    return id
  } catch { return 'no-storage' }
}

export async function submitForm(form, data, { startedAt, token, honeypot } = {}) {
  if (!FORM_ENDPOINT) return { ok: false, offline: true }
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 20000)
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      body: JSON.stringify({
        form,
        data,
        token: token || '',
        _gotcha: honeypot || '',
        elapsed: startedAt ? Date.now() - startedAt : 0,
        page: window.location.pathname,
        client: clientId()
      }),
      signal: controller.signal,
      redirect: 'follow'
    })
    const json = await res.json()
    if (json.ok) return { ok: true, ref: json.ref }
    return { ok: false, code: json.error, message: MESSAGES[json.error] || 'Sorry, something went wrong on our side. Please try again, or email us directly.' }
  } catch {
    return { ok: false, message: 'We could not reach our server. Check your connection and try again, or email us directly.' }
  } finally {
    clearTimeout(timer)
  }
}
