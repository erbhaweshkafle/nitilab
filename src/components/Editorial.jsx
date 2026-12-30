import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Arrow } from './Icons'
import { fmtDate, renderMarkdown, topicBySlug, typeSlug, imgUrl, imgSrcSet, photoSource } from '../lib/editorial'
import { submitForm, FORM_ENDPOINT } from '../lib/submit'
import { CONTACT } from '../lib/site'
import { copyText } from '../lib/toast'

/* Typographic cover: navy paper, the topic's name in Devanagari, a thin topic-colour rule.
   Colour carries meaning (topic and article type), not decoration. */
export function Cover({ color = '#1d4ed8', label, kicker, ne, video, image, size = 'md', alt = '', eager = false }) {
  if (image) return (
    <div className={`cover cover--${size} cover--img`} style={{ '--c': color }}>
      <img src={imgUrl(image, 800, 450)} srcSet={imgSrcSet(image)} sizes={size === 'lg' ? '(max-width: 900px) 100vw, 50vw' : '(max-width: 600px) 100vw, 33vw'} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" width="800" height="450" />
      {kicker && <span className={`cover-kicker type type--${typeSlug(kicker)}`} aria-hidden="true">{kicker}</span>}
      {video && <span className="cover-play" aria-hidden="true" />}
    </div>
  )
  return (
    <div className={`cover cover--${size}`} style={{ '--c': color }} aria-hidden="true">
      {kicker && <span className={`cover-kicker type type--${typeSlug(kicker)}`}>{kicker}</span>}
      {ne && <span className="cover-ne" lang="ne" data-ne={ne} />}
      {label && <span className="cover-label">{label}</span>}
      {video && <span className="cover-play" />}
    </div>
  )
}

/* Lead photo with a visible credit line */
export function Photo({ post, size = 'lg' }) {
  const t = topicBySlug(post.topic)
  if (!post.cover) return null
  const src = photoSource(post.cover)
  return (
    <figure className="photo">
      <Cover image={post.cover} alt={post.coverAlt} color={t?.color} size={size} eager />
      {(post.coverCredit || src) && (
        <figcaption>{post.coverAlt && <span>{post.coverAlt}. </span>}Photo: {post.coverCreditUrl ? <a href={post.coverCreditUrl} target="_blank" rel="noopener noreferrer">{post.coverCredit || 'photographer'}</a> : post.coverCredit}{src ? ` / ${src}` : ''}</figcaption>
      )}
    </figure>
  )
}

export function TypeLabel({ type }) {
  return <span className={`type type--${typeSlug(type)}`}>{type}</span>
}

export function PostCard({ post, variant = 'card' }) {
  const t = topicBySlug(post.topic)
  return (
    <article className={`pcard pcard--${variant}`}>
      <Link to={`/insights/${post.slug}/`} className="pcard-cover" tabIndex={-1} aria-hidden="true">
        <Cover color={t?.color} kicker={post.category} ne={t?.ne} label={variant === 'feature' ? null : t?.title} image={post.cover} video={!!post.video} size={variant === 'feature' ? 'lg' : 'md'} />
      </Link>
      <div className="pcard-body">
        <span className="pcard-meta"><TypeLabel type={post.category} />{t ? <span className="pcard-topic">{t.title}</span> : null}</span>
        <h3><Link to={`/insights/${post.slug}/`}>{post.title}</Link></h3>
        {variant !== 'compact' && <p>{post.summary}</p>}
        <span className="pcard-date"><time dateTime={post.date}>{fmtDate(post.date)}</time> · {post.minutes} min {post.video ? 'watch' : 'read'} · {post.author}</span>
      </div>
    </article>
  )
}

/* Reusable "where does this come from" box: every figure gets a source, a date and a method. */
export function SourceBox({ title = 'Source and method', source, url, covers, published, compiled, checked, method, children, compact = false }) {
  return (
    <aside className={`sourcebox ${compact ? 'sourcebox--compact' : ''}`} aria-label={title}>
      <div className="sourcebox-head"><span className="verified" aria-hidden="true">✓</span><b>{title}</b></div>
      {children}
      <dl>
        {source && <div><dt>Primary source</dt><dd>{url ? <a href={url} target="_blank" rel="noopener noreferrer">{source}</a> : source}</dd></div>}
        {covers && <div><dt>Covers</dt><dd>{covers}</dd></div>}
        {published && <div><dt>Published</dt><dd>{published}</dd></div>}
        {compiled && <div><dt>Dataset compiled</dt><dd>{compiled}</dd></div>}
        {checked && <div><dt>Last checked</dt><dd>{checked}</dd></div>}
        {method && <div className="sourcebox-method"><dt>Method</dt><dd>{method} <Link to="/methodology/">How we work with data</Link></dd></div>}
      </dl>
      <p className="sourcebox-foot"><Link to="/contact/?topic=correction">Report an error</Link><Link to="/corrections/">Corrections log</Link></p>
    </aside>
  )
}

/* Numbered source list at the end of an article */
export function SourceList({ sources }) {
  if (!sources?.length) return null
  return (
    <section className="source-list" aria-labelledby="sources-title">
      <h2 id="sources-title">Sources</h2>
      <ol>
        {sources.map((x, i) => (
          <li key={i}>{x.url
            ? (x.url.startsWith('/') ? <Link to={x.url}>{x.label}</Link> : <a href={x.url} target="_blank" rel="noopener noreferrer">{x.label}</a>)
            : x.label}</li>
        ))}
      </ol>
      <p className="small muted">We link to the original document wherever one exists. See our <Link to="/standards/">editorial standards</Link>.</p>
    </section>
  )
}

/* state.gov-style topic row: cover on the left, title link and summary on the right */
export function TopicRow({ topic }) {
  return (
    <article className="trow">
      <Link to={`/policy/${topic.slug}/`} className="trow-cover" tabIndex={-1} aria-hidden="true">
        <Cover color={topic.color} ne={topic.ne} label={topic.formal || topic.title} size="md" />
      </Link>
      <div className="trow-body">
        <h3><Link to={`/policy/${topic.slug}/`}>{topic.title}</Link></h3>
        <p>{topic.summary}</p>
        <ul className="trow-facts">{topic.facts.slice(0, 3).map((f) => <li key={f.k}><b>{f.v}</b> {f.k}</li>)}</ul>
      </div>
    </article>
  )
}

export function TopicTile({ topic }) {
  return (
    <Link to={`/policy/${topic.slug}/`} className="ttile" style={{ '--c': topic.color }}>
      <span className="ttile-ne" lang="ne">{topic.ne}</span>
      <b>{topic.title}</b>
      <span className="ttile-sum">{topic.summary.split('. ')[0].replace(/\.$/, '')}.</span>
      <span className="ttile-go" aria-hidden="true">→</span>
    </Link>
  )
}

/* YouTube: shows a thumbnail first and only loads the player when clicked (faster pages, no tracking until then) */
export function LiteYouTube({ id, title }) {
  const [on, setOn] = useState(false)
  if (on) return <div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen /></div>
  return (
    <button type="button" className="video-frame video-lite" onClick={() => setOn(true)} aria-label={`Play video: ${title}`}>
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
      <span className="video-play" aria-hidden="true"><svg viewBox="0 0 68 48"><path d="M66.5 7.7A8.5 8.5 0 0 0 60.5 1.7C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4A8.5 8.5 0 0 0 1.5 7.7C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#dc2626" /><path d="M45 24 27 14v20z" fill="#fff" /></svg></span>
    </button>
  )
}

export function VideoCard({ v }) {
  const t = topicBySlug(v.topic)
  return (
    <article className="vcard">
      <LiteYouTube id={v.id} title={v.title} />
      <div className="vcard-body">
        <span className="pcard-meta">{t ? t.title : 'Video'}{v.by ? ` · ${v.by}` : ''}</span>
        <h3>{v.title}</h3>
        <p>{v.summary}</p>
        <a className="small" href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
      </div>
    </article>
  )
}

export function QuizCard({ quiz }) {
  let best = null
  try { best = localStorage.getItem(`nl_quiz_${quiz.slug}`) } catch { /* private mode */ }
  return (
    <Link to={`/quiz/${quiz.slug}/`} className="qcard" style={{ '--c': quiz.color }}>
      <span className="qcard-n">{quiz.level || 'Beginner'} · {quiz.questions.length} questions</span>
      <b>{quiz.title}</b>
      <span className="qcard-blurb">{quiz.blurb}</span>
      <span className="qcard-foot">{best ? `Your best: ${best}/${quiz.questions.length}` : 'Take the quiz'} →</span>
    </Link>
  )
}

/* Renders an article body and keeps internal links inside the single-page app */
export function ArticleBody({ markdown }) {
  const html = useMemo(() => renderMarkdown(markdown), [markdown])
  const nav = useNavigate()
  const onClick = (e) => {
    const a = e.target.closest('a[data-internal]')
    if (!a) return
    e.preventDefault()
    const base = import.meta.env.BASE_URL
    const href = a.getAttribute('href')
    nav(href.startsWith(base) ? `/${href.slice(base.length)}` : href)
  }
  return <div className="article-body" onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
}

export function ShareRow({ title }) {
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const u = encodeURIComponent(url), t = encodeURIComponent(title)
  return (
    <div className="share-row" aria-label="Share">
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer">Facebook</a>
      <a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a href={`https://x.com/intent/post?text=${t}&url=${u}`} target="_blank" rel="noopener noreferrer">X</a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <button type="button" onClick={() => copyText(url, 'Link copied')}>Copy link</button>
    </div>
  )
}

export function NewsletterBand({ id = 'newsletter' }) {
  const [email, setEmail] = useState('')
  const [nl, setNl] = useState(null)
  const started = useRef(Date.now())
  const subscribe = async (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) { setNl({ ok: false, text: 'Please enter a valid email address.' }); return }
    if (!FORM_ENDPOINT) {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Newsletter subscription')}&body=${encodeURIComponent(`Please add ${email} to the NiTi_LAB newsletter.`)}`
      setNl({ ok: true, text: 'Your email app should open to confirm.' }); return
    }
    setNl('sending')
    const r = await submitForm('newsletter', { email: email.trim(), interest: 'A voter or journalist' }, { startedAt: started.current })
    if (r.ok) { setNl({ ok: true, text: r.ref === 'already-subscribed' ? 'You are already on the list. Thank you.' : 'You are subscribed. Look out for the next issue.' }); setEmail('') }
    else setNl({ ok: false, text: r.message })
  }
  return (
    <section className="nlband" id={id} aria-labelledby={`${id}-title`}>
      <div className="container nlband-inner">
        <div>
          <span className="eyebrow">The NiTi Weekly</span>
          <h2 id={`${id}-title`}>One email a week. Policy, explained.</h2>
          <p>Every week: the three public decisions that affect you most, explained in five minutes, with links to the original documents. Neutral and free. Unsubscribe any time.</p>
        </div>
        <form onSubmit={subscribe} noValidate>
          <label className="visually-hidden" htmlFor={`${id}-email`}>Email address</label>
          <div className="nlband-row">
            <input id={`${id}-email`} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
            <button className="btn btn--crimson" type="submit" disabled={nl === 'sending'}>{nl === 'sending' ? 'Subscribing…' : 'Subscribe'}</button>
          </div>
          <p className="small" aria-live="polite">{nl && nl !== 'sending' ? <b>{nl.text}</b> : 'No campaign messages, ever.'}</p>
        </form>
      </div>
    </section>
  )
}

export function SeeAll({ to, children }) {
  return <Link className="see-all" to={to}>{children} <Arrow /></Link>
}
