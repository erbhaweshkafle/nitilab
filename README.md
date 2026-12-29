# NiTi_LAB website (React + Vite)

A citizen-first public platform: policy explained for every Nepali, with articles, videos, quizzes, open election data and civic tools. A separate *For leaders* section (`/leaders/`) presents NiTi_LAB's paid campaign work.

Where this is heading next (admin panel, client portal, MERN v2): see **[ROADMAP.md](ROADMAP.md)**.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

### Windows note (Application Control / Smart App Control)

Some Windows PCs block the native `.node`/`.exe` helpers that Vite's bundlers ship with
(`An Application Control policy has blocked this file`). This project avoids them:
`package.json` uses `overrides` to swap `rollup` for `@rollup/wasm-node` and `esbuild` for `esbuild-wasm`,
which run as WebAssembly inside Node. If you ever see the error again, delete `node_modules` and run `npm install`.

On the same PCs Node may also fail with `ERR_OSSL_ENTROPY_SOURCE_STRENGTH_TOO_WEAK`. The npm scripts run Vite through
`scripts/vite.mjs`, which preloads `scripts/entropy-shim.cjs`: if, and only if, the system random source is blocked, it falls back
to `Math.random` for the build tools' internal hashing. On normal machines (and GitHub Actions) it does nothing.

## Build

```bash
npm run build      # outputs dist/ with one folder per page:
                   # dist/index.html, dist/about/index.html, dist/services/index.html, ...
npm run preview    # check the production build
```

`scripts/postbuild.mjs` copies the app shell into a folder for every route in `src/routes.json`
(each with its own `<title>` and description), writes `404.html` as the single-page-app fallback,
and adds redirects from the old flat URLs (`about.html` → `about/`).

## Deploy to GitHub Pages (automatic)

`npm install` copies `github-deploy.yml` to `.github/workflows/deploy.yml` (or copy it there yourself). Make sure that file is committed.

1. Create a repository on GitHub and push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "NiTi_LAB website v2"
   git branch -M main
   git remote add origin https://github.com/<your-account>/<repo-name>.git
   git push -u origin main
   ```
2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it.
   The base path is detected automatically:
   - `https://<account>.github.io/<repo-name>/` for a project site
   - `/` for a custom domain such as nitilabnepal.com (add it under Settings → Pages → Custom domain)

## Where things live

| Path | What it is |
| --- | --- |
| `src/content/posts/*.md` | **Articles** (Markdown with a short header). Paste a YouTube link on its own line to embed a video |
| `src/content/topics.json`, `videos.json`, `quizzes.json` | Policy topics, YouTube videos and quizzes |
| `src/content/*.json` | **Editable content**: election types, calendar, services, packages, training, FAQs, case studies, key numbers. Edit here or in the admin panel |
| `public/admin/` | The content admin panel (Sveltia CMS) and its `config.yml` |
| `src/pages/` | One file per page (`Campaigns.jsx` builds one page per election type from `src/content/elections.json`) |
| `src/components/` | Layout, header/footer, tabs, accordion, charts, search palette, forms |
| `src/data/elections.json` | 2022 local, 2022 provincial and 2026 federal results (from the Election Commission of Nepal) |
| `src/lib/images.js` | Unsplash photos and their credits |
| `src/lib/site.js` | Navigation, contact details, key dates |
| `src/routes.json` | Page list, titles and descriptions (also used by the build script) |
| `scripts/extract-elections.py` | One-off script that converted the old elections.html tables into JSON |

## Notes

- **Ctrl K** (or **/**) opens search across pages, services, all 753 local levels and 165 constituencies (also available from the search icon in the header).
- Photos load from Unsplash, so the venue needs an internet connection.

## Content admin panel (no server needed)

The site's business content lives in `src/content/*.json` and can be edited in a browser at **`/admin/`**
(for example https://erbhaweshkafle.github.io/nitilab/admin/). It is [Sveltia CMS](https://github.com/sveltia/sveltia-cms),
a free Git-based CMS: each save is a commit to this repository, and the GitHub Action redeploys the site in about two minutes.

- **On the live site:** create a GitHub *fine-grained personal access token* (GitHub → Settings → Developer settings →
  Fine-grained tokens → only this repository → *Contents: Read and write*), open `/admin/`, choose **Sign in with Token** and paste it.
  Treat the token like a password; set an expiry date.
- **On your laptop:** run `npm run dev`, open http://localhost:5173/admin/ in Chrome or Edge, choose **Work with Local Repository**
  and pick this folder. Changes are written straight to the files; commit and push as usual.
- Writing a new article (Articles → New) publishes it at `/insights/<file-name>/`, adds it to the home page and the sitemap.
- Adding a policy topic or quiz creates its page at `/policy/<web address>/` or `/quiz/<web address>/`.
- Adding a new election type creates its page at `/campaigns/<web address>/` and adds it to the sitemap automatically.
- Case studies appear on the home page as soon as one is added. Only publish them with the client's written permission.

`npm run build` also writes `sitemap.xml` and `robots.txt`. After the first deploy, add the site in
[Google Search Console](https://search.google.com/search-console) and submit `sitemap.xml` so the election pages get indexed.

## Forms → Google Sheets

Proposal, data-brief, training, contact, partnership and newsletter forms save to a private Google Sheet through a secure, write-only
Google Apps Script. Setup takes about 10 minutes: see **[apps-script/README.md](apps-script/README.md)**.
The endpoint is supplied at build time from the GitHub repository variable `FORM_ENDPOINT` (and optionally
`TURNSTILE_SITE_KEY`), so it is not written in the source code. Without it, forms fall back to email.

## Credits

Photography from [Unsplash](https://unsplash.com), credited on each image and on `/credits/`.
