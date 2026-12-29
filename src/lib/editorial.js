// Citizen-facing content: articles (Markdown files), policy topics, videos and quizzes.
// All of it is editable in the admin panel (/admin/) and lives in src/content/.
import topics from '../content/topics.json'
import videos from '../content/videos.json'
import quizzes from '../content/quizzes.json'

const BASE = import.meta.env.BASE_URL

/** Minimal front-matter reader for the simple key: value pairs the admin panel writes. */
export function parseFrontMatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!m) return { data: {}, body: raw }
  const data = {}
  m[1].split(/\r?\n/).forEach((line) => {
    const i = line.indexOf(':')
    if (i < 1 || /^\s/.test(line)) return
    const key = line.slice(0, i).trim()
    let v = line.slice(i + 1).trim()
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1).replace(/\\"/g, '"')
    data[key] = v === 'true' ? true : v === 'false' ? false : v
  })
  return { data, body: m[2] }
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const withBase = (url) => (url.startsWith('/') && !url.startsWith('//') ? BASE + url.slice(1) : url)

export function youTubeId(s = '') {
  const m = String(s).trim().match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{11})|^([\w-]{11})$/)
  return m ? m[1] || m[2] : null
}
export const ytEmbed = (id) => `<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="YouTube video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`

function inline(text) {
  let s = esc(text)
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => `<img src="${withBase(src)}" alt="${alt}" loading="lazy">`)
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, href) => {
    const ext = /^https?:/.test(href)
    return `<a href="${ext ? href : withBase(href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ' data-internal'}>${t}</a>`
  })
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
  return s
}

/** Small Markdown renderer: headings, paragraphs, lists, quotes, images, links, rules and YouTube links on their own line. */
export function renderMarkdown(md = '') {
  const lines = md.replace(/\r/g, '').split('\n')
  const out = []
  let para = [], list = null, quote = []
  const flushPara = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = [] } }
  const flushList = () => { if (list) { out.push(`<${list.t}>${list.items.map((i) => `<li>${inline(i)}</li>`).join('')}</${list.t}>`); list = null } }
  const flushQuote = () => { if (quote.length) { out.push(`<blockquote><p>${inline(quote.join(' '))}</p></blockquote>`); quote = [] } }
  const flushAll = () => { flushPara(); flushList(); flushQuote() }
  for (const raw of lines) {
    const line = raw.trimEnd()
    if (!line.trim()) { flushAll(); continue }
    const yt = youTubeId(line.trim().replace(/^<|>$/g, ''))
    if (yt && /youtu/.test(line)) { flushAll(); out.push(ytEmbed(yt)); continue }
    let m
    if ((m = line.match(/^(#{2,4})\s+(.*)$/))) { flushAll(); const n = m[1].length; out.push(`<h${n}>${inline(m[2])}</h${n}>`); continue }
    if (/^(-{3,}|\*{3,})$/.test(line.trim())) { flushAll(); out.push('<hr>'); continue }
    if ((m = line.match(/^>\s?(.*)$/))) { flushPara(); flushList(); quote.push(m[1]); continue }
    if ((m = line.match(/^\s*[-*]\s+(.*)$/))) { flushPara(); flushQuote(); if (!list || list.t !== 'ul') { flushList(); list = { t: 'ul', items: [] } } list.items.push(m[1]); continue }
    if ((m = line.match(/^\s*\d+[.)]\s+(.*)$/))) { flushPara(); flushQuote(); if (!list || list.t !== 'ol') { flushList(); list = { t: 'ol', items: [] } } list.items.push(m[1]); continue }
    flushList(); flushQuote(); para.push(line.trim())
  }
  flushAll()
  return out.join('\n')
}

const files = import.meta.glob('../content/posts/*.md', { query: '?raw', import: 'default', eager: true })

export const POSTS = Object.entries(files).map(([path, raw]) => {
  const slug = path.split('/').pop().replace(/\.md$/, '')
  const { data, body } = parseFrontMatter(raw)
  const words = body.split(/\s+/).filter(Boolean).length
  return {
    slug,
    title: data.title || slug,
    date: String(data.date || '').slice(0, 10),
    category: data.category || 'Article',
    topic: data.topic || '',
    summary: data.summary || '',
    author: data.author || 'NiTi_LAB',
    color: data.color || '#1d4ed8',
    cover: data.cover ? withBase(data.cover) : '',
    video: youTubeId(data.video || ''),
    draft: data.draft === true,
    minutes: Math.max(1, Math.ceil(words / 200)),
    body
  }
}).filter((p) => !p.draft).sort((a, b) => (a.date < b.date ? 1 : -1))

export const TOPICS = topics.items
export const VIDEOS = videos.items
export const QUIZZES = quizzes.items
export const postBySlug = (s) => POSTS.find((p) => p.slug === s)
export const topicBySlug = (s) => TOPICS.find((t) => t.slug === s)
export const quizBySlug = (s) => QUIZZES.find((q) => q.slug === s)
export const fmtDate = (d) => {
  if (!d) return ''
  const dt = new Date(`${d}T12:00:00`)
  return Number.isNaN(dt.getTime()) ? d : dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
