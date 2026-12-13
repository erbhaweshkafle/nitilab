// Turns the single-page build into GitHub Pages friendly folders:
//   dist/about/index.html, dist/services/index.html, ... (one per route, with its own <title>)
//   dist/404.html        (SPA fallback for any unknown URL)
//   dist/about.html ...  (redirects from the old flat URLs)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'
const routes = JSON.parse(readFileSync('src/routes.json', 'utf8'))
const shell = readFileSync(join(dist, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const withMeta = (html, r) =>
  html
    .replace(/<title>.*?<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(r.description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(r.title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(r.description)}$2`)

for (const r of routes) {
  const dir = join(dist, r.path)
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), withMeta(shell, r))
}
writeFileSync(join(dist, '404.html'), shell)
writeFileSync(join(dist, '.nojekyll'), '')

// Old flat URLs (about.html, services.html, ...) keep working
for (const r of routes) {
  if (r.path === '/') continue
  const slug = r.path.replace(/\//g, '')
  writeFileSync(
    join(dist, `${slug}.html`),
    `<!doctype html><meta charset="utf-8"><title>${esc(r.title)}</title><link rel="canonical" href="./${slug}/"><meta http-equiv="refresh" content="0; url=./${slug}/"><script>location.replace('./${slug}/'+location.search+location.hash)</script><a href="./${slug}/">Continue</a>`
  )
}
console.log(`postbuild: wrote ${routes.length} route folders, 404.html and legacy redirects`)
