import { useEffect, useState, useCallback, useRef, Suspense, Component } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { NAV, UTILITY, CONTACT } from '../lib/site'
import { SocialIcons } from './Social'
import { bsLong } from '../lib/bsdate'
import { useRevealAll } from '../lib/hooks'
import { Logo, I } from './Icons'
import CommandPalette from './CommandPalette'
import { PageFeedback, NitiSpinner } from './Interactive'
import { HelpWidget, WelcomePopup } from './Engage'
import { ROUTES as routes } from '../lib/routes'

/** iOS-safe scroll lock: pins the page in place while the menu is open and restores the exact position after. */
function useScrollLock(locked) {
  const y = useRef(0)
  useEffect(() => {
    if (!locked) return
    const b = document.body
    y.current = window.scrollY
    const prev = { position: b.style.position, top: b.style.top, width: b.style.width }
    b.style.position = 'fixed'; b.style.top = `-${y.current}px`; b.style.width = '100%'
    document.documentElement.classList.add('menu-open')
    return () => {
      b.style.position = prev.position; b.style.top = prev.top; b.style.width = prev.width
      document.documentElement.classList.remove('menu-open')
      window.scrollTo({ top: y.current, behavior: 'instant' })
    }
  }, [locked])
}

function Header({ onSearch }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useScrollLock(open)

  // Close on every navigation, including tapping the page you are already on (location.key always changes)
  useEffect(() => setOpen(false), [loc.key])
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const h = document.documentElement
      h.style.setProperty('--p', (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)).toFixed(4))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  // Mobile drawer: close on Escape or when resized to desktop
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 1101px)')
    const onMq = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => { window.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq) }
  }, [open])

  const solid = scrolled || open
  return (
    <>
    <div className="utility">
      <div className="container utility-inner">
        <p className="utility-date"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M2 6.5h12M5 1.5v3M11 1.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg><b lang="ne">{bsLong()}</b><span> · {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span></p>
        <nav aria-label="About NiTi_LAB">
          {UTILITY.map((u) => <Link key={u.to} to={u.to}>{u.label}</Link>)}
          <SocialIcons />
        </nav>
      </div>
    </div>
    <header className={`site-header ${solid ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="NiTi_LAB home">
          <Logo />
          <span className="brand-name">NITILAB</span>
          <span className="brand-tag">Policy, explained<br /><span lang="ne">नीति, सजिलो भाषामा</span></span>
        </Link>

        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {n.label}{n.badge && <span className="badge">{n.badge}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="header-tools">
          <button className="icon-btn" type="button" onClick={() => { setOpen(false); onSearch() }} aria-label="Search the site">
            {I.search}
          </button>
          <Link className="btn btn--sm header-cta header-cta--leaders" to="/leaders/">For leaders</Link>
          <button className={`burger ${open ? 'is-open' : ''}`} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
      <div className="progress" aria-hidden="true" />

      <div className={`drawer ${open ? 'open' : ''}`} id="mobile-menu" inert={!open} onClick={(e) => { if (e.target.closest('a')) setOpen(false) }}>
        <nav aria-label="Mobile">
          <ul>
            {[{ to: '/', label: 'Home' }, ...NAV].map((n, i) => (
              <li key={n.to} style={{ '--i': i }}>
                <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
                  <span>{n.label}{n.badge && <span className="badge">{n.badge}</span>}</span>
                  <span className="chev" aria-hidden="true">→</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="drawer-utility">{UTILITY.map((u) => <li key={u.to}><Link to={u.to}>{u.label}</Link></li>)}</ul>
        <div className="drawer-foot">
          <SocialIcons />
          <Link className="btn btn--crimson drawer-cta" to="/leaders/">For leaders <span className="arrow">→</span></Link>
          <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br /><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></p>
        </div>
      </div>
      <div className={`drawer-scrim ${open ? 'open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
    </header>
    </>
  )
}

/** Keeps one broken component from blanking the whole site: shows a calm fallback with a reload button. */
class ErrorBoundary extends Component {
  constructor(p) { super(p); this.state = { error: null } }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error, info) { console.error('NiTi_LAB page error', error, info) }
  componentDidUpdate(prev) { if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null }) }
  render() {
    if (!this.state.error) return this.props.children
    return (
      <section className="page-hero not-found">
        <div className="container narrow">
          <span className="eyebrow">Something went wrong</span>
          <h1>This section could not load.</h1>
          <p className="lede" style={{ marginInline: 'auto' }}>Please reload the page. If it keeps happening, email {CONTACT.email}.</p>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <button className="btn" type="button" onClick={() => window.location.reload()}>Reload page</button>
            <Link className="btn btn--ghost" to="/">Go home</Link>
          </div>
        </div>
      </section>
    )
  }
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-statement">
          <p><b>Independent. Evidence-based. For everyone.</b> NiTi_LAB explains how Nepal is governed, links every fact to its source and corrects its mistakes in public.</p>
          <SocialIcons />
        </div>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" to="/"><Logo /><span className="brand-name">NITILAB</span></Link>
            <p>Policy, explained for every Nepali: explainers, guides, open election data, videos, quizzes and civic tools. Free to read and share.</p>
          </div>
          <nav aria-labelledby="f-org">
            <h2 id="f-org">Explore</h2>
            <ul>
              <li><Link to="/policy/">Policy topics</Link></li>
              <li><Link to="/insights/">Articles</Link></li>
              <li><Link to="/videos/">Videos</Link></li>
              <li><Link to="/quiz/">Quizzes</Link></li>
              <li><Link to="/lab/">Civic tools</Link></li>
              <li><Link to="/elections/">Election results</Link></li>
              <li><Link to="/insights/#newsletter">Newsletter</Link></li>
            </ul>
          </nav>
          <nav aria-labelledby="f-trust">
            <h2 id="f-trust">Trust and transparency</h2>
            <ul>
              <li><Link to="/about/">About us</Link></li>
              <li><Link to="/standards/">Editorial standards</Link></li>
              <li><Link to="/standards/#independence">Independence and funding</Link></li>
              <li><Link to="/methodology/">Sources and methodology</Link></li>
              <li><Link to="/corrections/">Corrections</Link></li>
              <li><Link to="/contact/?topic=correction">Report an error</Link></li>
            </ul>
          </nav>
          <nav aria-labelledby="f-leaders">
            <h2 id="f-leaders">For leaders</h2>
            <ul>
              <li><Link to="/leaders/">Overview</Link></li>
              <li><Link to="/services/">Services and packages</Link></li>
              <li><Link to="/campaigns/">Elections we cover</Link></li>
              <li><Link to="/training/">Speech and media training</Link></li>
              <li><Link to="/ethics/">Campaign ethics</Link></li>
              <li><Link to="/leaders/about/">About our professional team</Link></li>
            </ul>
          </nav>
          <div>
            <h2>Contact</h2>
            <address>
              <span>{CONTACT.address}</span>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
              <span>{CONTACT.hours}</span>
            </address>
          </div>
        </div>
        <div className="footer-legal">
          <p>© {new Date().getFullYear()} NiTi_LAB is published by Niti Lab Pvt. Ltd., Kathmandu. <Link to="/credits/">Photo credits</Link>.</p>
          <p>Our paid work for leaders funds this platform and never decides what we publish. <Link to="/standards/#independence">Our independence rules</Link>.</p>
        </div>
      </div>
    </footer>
  )
}

/** Scroll to top on navigation, or to #hash when present; set per-route document title. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const path = pathname.endsWith('/') ? pathname : pathname + '/'
    const r = routes.find((x) => x.path === path)
    if (r) document.title = r.title
    if (hash) {
      let tries = 0
      const go = () => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        else if (tries++ < 20) setTimeout(go, 60)
      }
      go()
    } else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > 900)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return <button className={`back-top ${show ? 'show' : ''}`} type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
}

export default function Layout() {
  const loc = useLocation()
  const [cmd, setCmd] = useState(false)
  useRevealAll()
  const onKey = useCallback((e) => {
    const t = e.target
    const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setCmd((v) => !v) }
    else if (!typing && e.key === '/') { e.preventDefault(); setCmd(true) }
  }, [])
  useEffect(() => { window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey) }, [onKey])
  useEffect(() => { const open = () => setCmd(true); window.addEventListener('nl:search', open); return () => window.removeEventListener('nl:search', open) }, [])
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header onSearch={() => setCmd(true)} />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<section className="page-loading" role="status"><NitiSpinner /><span>Loading…</span></section>}>
          <ErrorBoundary resetKey={loc.pathname}>
            <Outlet />
          </ErrorBoundary>
        </Suspense>
      </main>
      <PageFeedback />
      <Footer />
      <ScrollManager />
      <BackToTop />
      {cmd && <CommandPalette onClose={() => setCmd(false)} />}
      <HelpWidget />
      <WelcomePopup />
    </>
  )
}
