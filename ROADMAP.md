# NiTi_LAB website roadmap

The plan is to stay cheap and simple until paid work comes in, then add a real backend in a way that does not throw away v1.

## v1: live now (React, GitHub Pages, no server)

| Need | How v1 does it | Cost |
| --- | --- | --- |
| Website | React + Vite, static pages on GitHub Pages, one folder per page for SEO | Free |
| Editable content | `src/content/*.json`, edited in the **admin panel at `/admin/`** (Sveltia CMS, Git-based). Each save is a commit and the site redeploys | Free |
| Leads | Proposal, data-brief, training and other forms → Google Apps Script → private Google Sheet, plus email alerts | Free |
| Traffic | Free tools (who represents me, close-race finder, data preview, quiz, results explorer), 12 election-type pages, sitemap | Free |

What the admin panel can change today: election types (each becomes a page), the election calendar, services, packages,
training programmes, FAQs, case studies and client quotes, and the headline numbers.

## v1.5: the next four to eight weeks (still almost free)

**Get found**
1. Point **nitilabnepal.com** at GitHub Pages (Settings → Pages → Custom domain) and put Cloudflare's free plan in front of it.
2. Add the site to **Google Search Console** and submit `sitemap.xml`. Add **Google Analytics 4** or a privacy-friendly tool (Plausible, Umami).
3. Create a **Google Business Profile** for the Kamalpokhari office.
4. **The biggest traffic opportunity: one results page per place.** We already hold the 2022 results for all 753 local
   governments and the 2026 results for all 165 constituencies. Generating a page for each one ("Tokha Municipality election
   results 2079", "Kathmandu 1 result 2026") adds about 900 pages that people actually search for, each with a
   "Running here in 2084? Get a data brief" call to action. It is a build-script change, with no backend needed.
5. Publish a Nepali version of every election-type page; many people search for स्थानीय तह निर्वाचन in Nepali.
6. A weekly post per election type (NRNA, Bar, FSU, local 2084) in the Insights section, shared on the social pages.

**Convert visitors**
- A WhatsApp click-to-chat button, if the office number is on WhatsApp.
- Two or three real case studies and quotes, with written client permission (add them in the admin panel).
- A Looker Studio dashboard on the leads sheet: proposals by election type, district and week.

## v2: after the first paid campaigns (MERN stack)

Keep React. Add a Node backend and a database once there are clients who need to log in.

```
Next.js (React)  ──>  Node API (Express or NestJS)  ──>  MongoDB Atlas
  public site            auth, roles, audit log            leads, clients, campaigns,
  client portal          CRM, proposals, files              results warehouse, content
  admin panel            integrations (Meta, email, SMS)
```

**Headless CMS choice for a MERN stack: Payload CMS.** It is open source, written in Node and TypeScript, runs on MongoDB,
and gives you an admin panel, users, roles and an API out of the box, so it can be the backend for both the website content
and the business data. Alternatives: Strapi (Node, but needs Postgres or MySQL rather than MongoDB), Sanity (hosted, generous
free tier, less control over data location). Moving from v1 is straightforward: the `src/content/*.json` files map one-to-one onto CMS collections.

**What v2 adds**
1. **Leads CRM:** pipeline New → Discovery call → Proposal sent → Won or Lost, owners, follow-up reminders, proposal PDF generator.
2. **Client portal:** each client logs in to see their campaign: content calendar with approve or reject, ad spend by platform
   (expense-ready), reach, contacts made, polls and the daily report. Files and invoices.
3. **Data warehouse:** Election Commission results for 2017, 2022 and 2026 at ward and booth level, voter-roll aggregates by age and gender,
   ward boundary maps (GeoJSON with Leaflet or Mapbox). Briefs are generated from it in minutes instead of days.
4. **Field app:** an offline-first mobile web app (PWA) for canvassers and polling agents: door logs, turnout counts, incident reports.
5. **Internal admin:** staff accounts, campaign workspaces, task boards, and the content studio's publishing queue.

**Security, because you will hold competing parties' plans**
- One workspace per client, with strict isolation. Staff see only the races they are assigned to (role-based access control).
- Staff accounts with two-factor sign-in; sessions in httpOnly cookies; rate limiting on every API route.
- Audit log of who viewed or exported what. Encrypted backups, tested restores.
- Privacy Act, 2075: record the lawful basis and consent for every personal list, delete client lists at the end of an engagement,
  never mix one client's data with another's.

**Hosting:** front end on Vercel or Netlify, API on Render, Railway or a DigitalOcean server, database on MongoDB Atlas.
All have free or low-cost starting tiers, so cost grows only with use.

## v3: once the data is in place
- Turnout and swing models by ward; message testing at scale.
- Social listening dashboards (within each platform's terms).
- Consent-based SMS and Viber outreach tools.
- A mobile app for candidates: daily brief, schedule, talking points.

## Suggested order of work
1. v1.5 items 1–4 (domain, Search Console, analytics, per-place results pages).
2. First case studies and the WhatsApp button.
3. v2 CRM and client portal together: they share auth and the database.
4. Data warehouse and field app ahead of the campaign window for local elections 2084.
