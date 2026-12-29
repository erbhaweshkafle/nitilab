// Turns the single-page build into GitHub Pages friendly folders:
//   dist/about/index.html, dist/services/index.html, ... (one per route, with its own <title>)
//   dist/404.html        (SPA fallback for any unknown URL)
//   dist/about.html ...  (redirects from the old flat URLs)
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'
const base = JSON.parse(readFileSync('src/routes.json', 'utf8'))
// One page per election type, generated from the editable content file
const elections = JSON.parse(readFileSync('src/content/elections.json', 'utf8')).items
// Articles (Markdown with front matter), policy topics and quizzes each get their own page too
const fm = (raw) => {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/); const d = {}
  if (m) m[1].split(/\r?\n/).forEach((l) => { const i = l.indexOf(':'); if (i > 0 && !/^\s/.test(l)) d[l.slice(0, i).trim()] = l.slice(i + 1).trim().replace(/^["']|["']$/g, '') })
  return d
}
const postDir = 'src/content/posts'
const posts = existsSync(postDir) ? readdirSync(postDir).filter((f) => f.endsWith('.md')).map((f) => ({ slug: f.replace(/\.md$/, ''), ...fm(readFileSync(join(postDir, f), 'utf8')) })).filter((p) => p.draft !== 'true') : []
const topics = JSON.parse(readFileSync('src/content/topics.json', 'utf8')).items
const quizzes = JSON.parse(readFileSync('src/content/quizzes.json', 'utf8')).items
const routes = [
  ...base,
  ...topics.map((t) => ({ path: `/policy/${t.slug}/`, title: `${t.title}, explained | NiTi_LAB`, description: t.summary })),
  ...posts.map((p) => ({ path: `/insights/${p.slug}/`, title: `${p.title || p.slug} | NiTi_LAB`, description: p.summary || '' })),
  ...quizzes.map((q) => ({ path: `/quiz/${q.slug}/`, title: `Quiz: ${q.title} | NiTi_LAB`, description: q.blurb })),
  ...elections.map((e) => ({
    path: `/campaigns/${e.slug}/`,
    title: `${e.name}: campaign strategy, data and media | NiTi_LAB`,
    description: `${e.short} ${e.next}. How NiTi_LAB plans and runs ${e.chip} campaigns.`
  }))
]
const SITE = (process.env.SITE_URL || 'https://erbhaweshkafle.github.io/nitilab').replace(/\/$/, '')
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
for (const r of base) {
  if (r.path === '/' || r.path.split('/').filter(Boolean).length > 1) continue
  const slug = r.path.replace(/\//g, '')
  writeFileSync(
    join(dist, `${slug}.html`),
    `<!doctype html><meta charset="utf-8"><title>${esc(r.title)}</title><link rel="canonical" href="./${slug}/"><meta http-equiv="refresh" content="0; url=./${slug}/"><script>location.replace('./${slug}/'+location.search+location.hash)</script><a href="./${slug}/">Continue</a>`
  )
}
// Sitemap and robots.txt help search engines find every page (including the election-type pages)
const today = new Date().toISOString().slice(0, 10)
writeFileSync(join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  routes.filter((r) => r.path !== '/credits/').map((r) => `  <url><loc>${SITE}${r.path}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
  `\n</urlset>\n`)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`postbuild: wrote ${routes.length} route folders, sitemap.xml, 404.html and legacy redirects`)
