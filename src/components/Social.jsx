import { useEffect, useRef, useState } from 'react'
import settings from '../content/settings.json'
import { Link } from 'react-router-dom'
import { SectionHead } from './UI'
import { POSTS, imgUrl } from '../lib/editorial'

const S = settings.social || {}
const handle = S.instagramHandle || 'nitilabnepal'

/* Loads heavy third-party embeds only when they scroll near the screen (good for slow connections). */
function useNear(ref, margin = '400px') {
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || near) return
    if (!('IntersectionObserver' in window)) { setNear(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect() } }, { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [near])
  return near
}

const Glyph = {
  instagram: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" /></svg>,
  facebook: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21z" /></svg>,
  youtube: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" /></svg>,
  linkedin: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z" /></svg>
}

export const FOLLOW = [
  { id: 'facebook', label: 'Facebook', href: S.facebook, cta: 'Follow' },
  { id: 'instagram', label: 'Instagram', href: S.instagram, cta: 'Follow' },
  { id: 'youtube', label: 'YouTube', href: S.youtube && `${S.youtube.replace(/\/$/, '')}?sub_confirmation=1`, cta: 'Subscribe' },
  { id: 'linkedin', label: 'LinkedIn', href: S.linkedin, cta: 'Follow' }
].filter((x) => x.href)

export function SocialIcons({ className = 'social-icons' }) {
  return (
    <div className={className}>
      {FOLLOW.map((f) => <a key={f.id} href={f.href} target="_blank" rel="me noopener noreferrer" aria-label={`NiTi_LAB on ${f.label}`}>{Glyph[f.id]}</a>)}
    </div>
  )
}

function PanelHead({ id, title, sub, href, cta = 'Follow' }) {
  return (
    <div className="spanel-head">
      <span className={`spanel-logo spanel-logo--${id}`}>{Glyph[id]}</span>
      <div><b>{title}</b><span>{sub}</span></div>
      <a className="btn btn--sm" href={href} target="_blank" rel="noopener noreferrer">{cta}</a>
    </div>
  )
}

/* Instagram: the latest 6 posts. Automatic with a Behold JSON feed URL (free plan = 6 posts),
   or the posts chosen in the admin panel, or a follow card if neither is set. */
function InstagramPanel() {
  const ref = useRef(null)
  const near = useNear(ref)
  const [posts, setPosts] = useState(() => (S.instagramPosts || []).filter((p) => p.url).slice(0, 6))
  const [state, setState] = useState(S.instagramFeed ? 'loading' : 'ready')
  useEffect(() => {
    if (!near || !S.instagramFeed) return
    fetch(S.instagramFeed).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((j) => {
      const list = (j.posts || []).slice(0, 6).map((p) => ({
        url: p.permalink,
        image: p.sizes?.medium?.mediaUrl || p.thumbnailUrl || p.mediaUrl,
        caption: p.prunedCaption || p.caption || '',
        video: p.mediaType === 'VIDEO'
      }))
      if (list.length) setPosts(list)
      setState('ready')
    }).catch(() => setState('ready'))
  }, [near])
  return (
    <article className="spanel" ref={ref} aria-labelledby="ig-title">
      <PanelHead id="instagram" title={<span id="ig-title">Instagram</span>} sub={`@${handle}`} href={S.instagram} />
      {posts.length > 0 ? (
        <ul className="ig-grid">
          {posts.map((p, i) => (
            <li key={p.url + i}>
              {p.image
                ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="ig-tile">
                    {near && <img src={p.image} alt={p.caption ? p.caption.slice(0, 120) : `Instagram post ${i + 1} from @${handle}`} loading="lazy" />}
                    {p.video && <span className="ig-video" aria-hidden="true">▶</span>}
                  </a>
                : near && <iframe className="ig-embed" src={`${p.url.replace(/\/?(\?.*)?$/, '')}/embed/`} title={`Instagram post ${i + 1} from @${handle}`} loading="lazy" />}
            </li>
          ))}
        </ul>
      ) : (
        state === 'loading' ? <div className="spanel-empty"><p>Loading the latest posts…</p></div> : (
          <div className="ig-fallback">
            <p className="ig-fallback-label">Our latest explainers</p>
            <ul className="ig-grid">
              {POSTS.filter((p) => p.cover).slice(0, 5).map((p) => (
                <li key={p.slug}>
                  <Link to={`/insights/${p.slug}/`} className="ig-tile ig-tile--post">
                    {near && <img src={imgUrl(p.cover, 400, 400)} alt="" loading="lazy" />}
                    <span>{p.title}</span>
                  </Link>
                </li>
              ))}
              <li>
                <a href={S.instagram} target="_blank" rel="noopener noreferrer" className="ig-tile ig-tile--follow">
                  {Glyph.instagram}<b>@{handle}</b><span>Follow us</span>
                </a>
              </li>
            </ul>
          </div>
        )
      )}
      <div className="spanel-foot"><a href={S.instagram} target="_blank" rel="noopener noreferrer">See more on Instagram →</a></div>
    </article>
  )
}

/* Facebook: the official Page plugin shows the page's most recent posts automatically. */
function FacebookPanel() {
  const ref = useRef(null)
  const near = useNear(ref)
  const [w, setW] = useState(500)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setW(Math.max(180, Math.min(500, Math.floor(el.querySelector('.fb-box')?.clientWidth || 500))))
    measure()
    let t
    const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(measure, 250) })
    ro.observe(el)
    return () => { ro.disconnect(); clearTimeout(t) }
  }, [])
  const manual = (S.facebookPosts || []).filter((p) => p.url).slice(0, 6)
  const src = `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(S.facebook)}&tabs=timeline&width=${w}&height=520&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false&lazy=true`
  return (
    <article className="spanel" ref={ref} aria-labelledby="fb-title">
      <PanelHead id="facebook" title={<span id="fb-title">Facebook</span>} sub="NiTi_LAB Nepal" href={S.facebook} />
      {manual.length > 0 ? (
        <ul className="fb-list">
          {manual.map((p, i) => near && <li key={p.url}><iframe src={`https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(p.url)}&show_text=true&width=${w}`} width={w} height="520" title={`Facebook post ${i + 1} from NiTi_LAB`} loading="lazy" /></li>)}
        </ul>
      ) : (
        <div className="fb-box">
          {near ? <iframe key={w} src={src} width={w} height="520" title="Latest posts from NiTi_LAB on Facebook" loading="lazy" allow="encrypted-media; clipboard-write; picture-in-picture; web-share" /> : <p className="spanel-wait">Latest posts load as you scroll.</p>}
        </div>
      )}
      <div className="spanel-foot"><a href={S.facebook} target="_blank" rel="noopener noreferrer">See more on Facebook →</a></div>
    </article>
  )
}

/* YouTube: the channel's uploads playlist, newest first. Loads only when tapped. */
function YouTubePanel() {
  const [on, setOn] = useState(false)
  const list = S.youtubeChannelId ? `UU${S.youtubeChannelId.slice(2)}` : ''
  return (
    <article className="spanel spanel--yt" aria-labelledby="yt-title">
      <PanelHead id="youtube" title={<span id="yt-title">YouTube</span>} sub="@nitilabnepal" href={`${S.youtube}?sub_confirmation=1`} cta="Subscribe" />
      {list && (on
        ? <div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/videoseries?list=${list}&autoplay=1&rel=0`} title="Latest videos from NiTi_LAB" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen /></div>
        : <button type="button" className="yt-poster" onClick={() => setOn(true)}>
            <span className="yt-poster-play" aria-hidden="true">{Glyph.youtube}</span>
            <b>Play our latest videos</b>
            <span>Newest first. The player loads when you tap.</span>
          </button>)}
      <div className="spanel-foot"><a href={S.youtube} target="_blank" rel="noopener noreferrer">See all videos on YouTube →</a></div>
    </article>
  )
}

function LinkedInPanel() {
  return (
    <article className="spanel spanel--li" aria-labelledby="li-title">
      <PanelHead id="linkedin" title={<span id="li-title">LinkedIn</span>} sub="NiTi_LAB Nepal" href={S.linkedin} />
      <div className="spanel-empty">
        <p className="spanel-big">Research notes, reports and openings.</p>
        <p>Follow us on LinkedIn for new datasets, methodology notes, events and jobs at NiTi_LAB.</p>
      </div>
      <div className="spanel-foot"><a href={S.linkedin} target="_blank" rel="noopener noreferrer">See more on LinkedIn →</a></div>
    </article>
  )
}

export function SocialSection({ eyebrow = 'Follow us' }) {
  return (
    <section className="section social" id="follow" aria-labelledby="follow-title">
      <div className="container">
        <div className="head-row">
          <SectionHead eyebrow={eyebrow} title="Follow NiTi_LAB" id="follow-title">Daily explainers, short videos and election updates, wherever you already spend your time.</SectionHead>
          <div className="follow-row">
            {FOLLOW.map((f) => <a key={f.id} className={`follow-btn follow-btn--${f.id}`} href={f.href} target="_blank" rel="noopener noreferrer">{Glyph[f.id]}<span>{f.cta} on {f.label}</span></a>)}
          </div>
        </div>
        <div className="social-grid">
          <InstagramPanel />
          <FacebookPanel />
        </div>
        <div className="social-grid social-grid--b">
          <YouTubePanel />
          <LinkedInPanel />
        </div>
        <p className="small muted social-note">Posts load from Instagram, Facebook and YouTube as you scroll to them, and those services may set their own cookies.</p>
      </div>
    </section>
  )
}
