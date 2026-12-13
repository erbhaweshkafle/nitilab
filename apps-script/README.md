# Website forms → Google Sheets (Apps Script)

The contact, partnership and newsletter forms post to a Google Apps Script web app that appends one row per
submission to a private Google Sheet. The script is **write-only**: it never returns sheet data, so the public URL
cannot be used to read anything.

## What protects it

| Protection | How |
| --- | --- |
| Private data | The sheet stays private to your Google account; the script runs as you. Visitors never get access. |
| Write-only | `doPost` only appends. `doGet` returns a health check, nothing else. |
| Validation | Only known forms and fields; length limits; email format; consent required. |
| Formula injection | Values starting with `=`, `+`, `-`, `@` are stored as text, so nothing executes in Sheets. |
| Bots | Hidden honeypot field, minimum fill time, optional Cloudflare Turnstile verified server-side. |
| Abuse | Max 3 submissions per email per hour per form, 30 per minute overall. |
| Concurrency | `LockService` so simultaneous submissions never overwrite each other. |
| Secrets | Sheet ID, notification email and Turnstile secret live in Script Properties, never in the website. |

## Set up (about 10 minutes)

1. **Create the sheet.** In Google Sheets create a blank spreadsheet, e.g. *NiTi_LAB website submissions*.
   Copy its ID from the URL: `https://docs.google.com/spreadsheets/d/`**`THIS_PART`**`/edit`.
2. **Create the script.** Go to <https://script.google.com> → **New project** → name it *NiTi_LAB forms*.
   Replace everything in `Code.gs` with the contents of `apps-script/Code.gs` from this repo.
   (Optional: Project Settings → tick *Show "appsscript.json"* and paste `apps-script/appsscript.json`.)
3. **Add Script Properties.** Project Settings (gear icon) → *Script properties* → Add:
   - `SHEET_ID` = the ID from step 1 (required)
   - `NOTIFY_EMAIL` = `nitilab@nitilabnepal.com` (optional: an email for every contact/partner enquiry)
   - `TURNSTILE_SECRET` = your Cloudflare Turnstile secret key (optional, see below)
4. **Authorise.** In the editor choose the `setup` function and click **Run**. Approve the permissions
   (Google shows "unverified app" for personal scripts: *Advanced → Go to NiTi_LAB forms*). This creates the
   *Contact*, *Partnerships* and *Newsletter* tabs.
5. **Deploy.** **Deploy → New deployment** → type **Web app** → *Execute as*: **Me** → *Who has access*: **Anyone** → Deploy.
   Copy the **Web app URL** (ends in `/exec`).
6. **Connect the website.** On GitHub: repository **Settings → Secrets and variables → Actions → Variables → New repository variable**:
   - `FORM_ENDPOINT` = the Web app URL
   - `TURNSTILE_SITE_KEY` = your Turnstile site key (optional)
   Then push any commit (or re-run the workflow). The forms now save to the sheet.

> Updating the script later: **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**.
> This keeps the same URL, so nothing on the website needs to change.

## Optional: Cloudflare Turnstile (recommended)

Free, privacy-friendly bot check. <https://dash.cloudflare.com> → **Turnstile** → **Add widget** →
domain `erbhaweshkafle.github.io` (and `nitilabnepal.com` if used) → mode *Managed*.
Put the **site key** in the GitHub variable `TURNSTILE_SITE_KEY` and the **secret key** in the Script Property
`TURNSTILE_SECRET`. The secret never goes on the website.

## Local testing

Create `.env.local` (git-ignored) next to `package.json`:

```
VITE_FORM_ENDPOINT=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

Without an endpoint the forms fall back to opening the visitor's email app.

## A note on "hiding" the endpoint

On any static website the browser must know where it sends data, so the `/exec` URL is visible in developer tools.
That is fine: knowing the URL lets someone *submit* a form (which the protections above police), not read the sheet.
If you later want the URL fully hidden, put a small Cloudflare Worker in front (e.g. `api.nitilabnepal.com`) that
holds the Apps Script URL as a secret and forwards requests.
