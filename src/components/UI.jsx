import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { PHOTOS, src, srcSet } from '../lib/images'
import { party } from '../lib/parties'
import { useInView, prefersReducedMotion, fmt } from '../lib/hooks'
import { Arrow } from './Icons'

/** Unsplash photo with fade-in and visible credit */
export function Photo({ name, className = 'photo', sizes = '(min-width: 900px) 50vw, 100vw', eager, credit = true, position }) {
  const p = PHOTOS[name]
  const [loaded, setLoaded] = useState(false)
  return (
    <figure className={className}>
      <img
        className={`img-fade ${loaded ? 'loaded' : ''}`}
        src={src(p, 1600)} srcSet={srcSet(p)} sizes={sizes} alt={p.alt}
        loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async"
        onLoad={() => setLoaded(true)} style={position ? { objectPosition: position } : undefined}
      />
      {credit && <figcaption><Credit name={name} inline /></figcaption>}
    </figure>
  )
}
export function Credit({ name, inline }) {
  const p = PHOTOS[name]
  return (
    <a className={inline ? undefined : 'credit'} href={`${p.page}?utm_source=nitilab&utm_medium=referral`} target="_blank" rel="noopener noreferrer">
      Photo: {p.by} / Unsplash
    </a>
  )
}
/** Background image used inside hero / photo sections */
export function Bg({ name, eager, position }) {
  const p = PHOTOS[name]
  const [loaded, setLoaded] = useState(false)
  return (
    <div className="bg hero-bg" aria-hidden="true">
      <img className={`img-fade ${loaded ? 'loaded' : ''}`} src={src(p, 2000)} srcSet={srcSet(p)} sizes="100vw" alt=""
        loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} onLoad={() => setLoaded(true)}
        style={position ? { objectPosition: position } : undefined} />
    </div>
  )
}

export function PageHero({ eyebrow, title, lede, photo, crumbs, children, position }) {
  return (
    <section className={`page-hero ${photo ? '' : 'plain'}`} aria-labelledby="page-title">
      {photo && <Bg name={photo} eager position={position} />}
      {photo && <Credit name={photo} />}
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span><span>{crumbs || eyebrow}</span>
        </nav>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 id="page-title" data-reveal>{title}</h1>
        {lede && <p className="lede" data-reveal style={{ '--d': '.1s' }}>{lede}</p>}
        {children}
      </div>
    </section>
  )
}

export function SectionHead({ eyebrow, title, children, center, id }) {
  return (
    <div className={`section-head ${center ? 'center' : ''}`} data-reveal>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 id={id}>{title}</h2>
      {children && (typeof children === 'string' ? <p>{children}</p> : children)}
    </div>
  )
}

export function Counter({ to, duration = 1600, suffix = '' }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (prefersReducedMotion()) { setV(to); return }
    let raf; const t0 = performance.now()
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / duration)
      setV(Math.round(to * (1 - Math.pow(1 - k, 4))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, duration])
  return <span ref={ref}>{fmt(v)}{suffix}</span>
}

export function Tabs({ tabs, value, onChange, label, size }) {
  const refs = useRef([])
  const onKey = (e, i) => {
    let n = null
    if (e.key === 'ArrowRight') n = (i + 1) % tabs.length
    if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length
    if (e.key === 'Home') n = 0
    if (e.key === 'End') n = tabs.length - 1
    if (n !== null) { e.preventDefault(); onChange(tabs[n].id); refs.current[n]?.focus() }
  }
  return (
    <div className={`tabs ${size === 'lg' ? 'tabs--lg' : ''}`} role="tablist" aria-label={label}>
      {tabs.map((t, i) => (
        <button key={t.id} ref={(el) => (refs.current[i] = el)} role="tab" type="button"
          id={`tab-${t.id}`} aria-controls={`panel-${t.id}`} aria-selected={value === t.id}
          tabIndex={value === t.id ? 0 : -1} onClick={() => onChange(t.id)} onKeyDown={(e) => onKey(e, i)}>
          {t.label}
        </button>
      ))}
    </div>
  )
}

export function Seg({ options, value, onChange, label }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((o) => {
        const id = typeof o === 'string' ? o : o.id
        const lab = typeof o === 'string' ? o : o.label
        return <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>{lab}</button>
      })}
    </div>
  )
}

export function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen)
  const base = useId()
  return (
    <div className="accordion">
      {items.map((it, i) => (
        <div className={`acc-item ${open === i ? 'open' : ''}`} key={i}>
          <h3 style={{ margin: 0 }}>
            <button type="button" aria-expanded={open === i} aria-controls={`${base}-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
              {it.q}<span className="pm" aria-hidden="true" />
            </button>
          </h3>
          <div className="acc-body" id={`${base}-${i}`} role="region"><div><p>{it.a}</p></div></div>
        </div>
      ))}
    </div>
  )
}

export function PartyChip({ code, label, lg, sub }) {
  const p = party(code)
  return (
    <span className={`party-chip ${lg ? 'lg' : ''}`}>
      <i style={{ background: p.color }} aria-hidden="true" />{label || p.name}{sub && <small> {sub}</small>}
    </span>
  )
}

export function CTA({ title = "Working on democratic participation or governance? Let's talk.", text, primary = { to: '/contact/', label: 'Get in touch' }, secondary = { to: '/partner/', label: 'Partnerships & research' } }) {
  return (
    <section className="section section--tight" aria-label="Get in touch">
      <div className="container">
        <div className="cta" data-reveal>
          <span className="eyebrow">Next step</span>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
          <div className="btn-row">
            <Link className="btn btn--light" to={primary.to}>{primary.label} <Arrow /></Link>
            {secondary && <Link className="btn btn--ghost-light" to={secondary.to}>{secondary.label}</Link>}
          </div>
          <svg className="flagmark" viewBox="0 0 36.5 40" aria-hidden="true"><rect width="15.6" height="40" rx="2.6" fill="#fff" /><rect x="20.4" width="15.6" height="17.7" rx="2.6" fill="#fff" /><rect x="20.4" y="22.3" width="15.6" height="17.7" rx="2.6" fill="#fff" /></svg>
        </div>
      </div>
    </section>
  )
}

/** In-page sticky navigation with scroll-spy */
export function SubNav({ items }) {
  const [on, setOn] = useState(items[0]?.id)
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setOn(e.target.id) })
    }, { rootMargin: '-40% 0px -55% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])
  return (
    <nav className="subnav" aria-label="On this page">
      <div className="container">
        <ul>
          {items.map((i, n) => (
            <li key={i.id}><a href={`#${i.id}`} className={on === i.id ? 'on' : ''}><span className="num">{String(n + 1).padStart(2, '0')}</span>{i.label}</a></li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
