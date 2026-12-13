import { useEffect, useState, useCallback, Suspense } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { NAV, CONTACT, SOCIAL } from '../lib/site'
import { useRevealAll } from '../lib/hooks'
import { Logo, I } from './Icons'
import CommandPalette from './CommandPalette'
import routes from '../routes.json'

function Header({ onSearch }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()

  useEffect(() => setOpen(false), [loc.pathname, loc.hash])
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
  // Mobile drawer: lock page scroll, close on Escape or when resized to desktop
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 1101px)')
    const onMq = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => { window.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq) }
  }, [open])

  const solid = scrolled || open
  return (
    <header className={`site-header ${solid ? 'is-solid' : 'is-top'}`}>
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="NiTi_LAB home">
          <Logo />
          <span className="brand-name">NITILAB</span>
          <span className="brand-tag">Research · Strategy<br />Capacity building</span>
        </Link>

        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {n.label}{n.badge && <span className="badge">{n.badge}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="header-tools">
          <button className="icon-btn" type="button" onClick={onSearch} aria-label="Search the site">
            {I.search}
          </button>
          <Link className="btn btn--crimson btn--sm header-cta" to="/contact/">Contact</Link>
          <button className={`burger ${open ? 'is-open' : ''}`} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
      <div className="progress" aria-hidden="true" />

      <div className={`drawer ${open ? 'open' : ''}`} id="mobile-menu" inert={!open}>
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
        <div className="drawer-foot">
          <Link className="btn btn--crimson drawer-cta" to="/contact/">Contact us <span className="arrow">→</span></Link>
          <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br /><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></p>
        </div>
      </div>
      <div className={`drawer-scrim ${open ? 'open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" to="/"><Logo /><span className="brand-name">NITILAB</span></Link>
            <p>An independent, nonpartisan research, strategy and capacity-building organisation for democratic participation and effective governance in Nepal.</p>
            <div className="social">{SOCIAL.map((s) => <a key={s.label} href={s.href} target="_blank" rel="me noopener noreferrer">{s.label}</a>)}</div>
          </div>
          <nav aria-labelledby="f-org">
            <h2 id="f-org">Organisation</h2>
            <ul>
              <li><Link to="/about/">About</Link></li>
              <li><Link to="/services/">Services</Link></li>
              <li><Link to="/who-we-serve/">Who we serve</Link></li>
              <li><Link to="/insights/">Insights</Link></li>
              <li><Link to="/elections/">Election data</Link></li>
            </ul>
          </nav>
          <nav aria-labelledby="f-trust">
            <h2 id="f-trust">Accountability</h2>
            <ul>
              <li><Link to="/ethics/">Ethics &amp; compliance</Link></li>
              <li><Link to="/transparency/">Public reporting</Link></li>
              <li><Link to="/partner/">Partnerships &amp; funding</Link></li>
              <li><Link to="/ethics/#concerns">Raise a concern</Link></li>
              <li><Link to="/credits/">Photo credits</Link></li>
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
          <p>© {new Date().getFullYear()} NiTi_LAB (Niti Lab Pvt. Ltd.). All rights reserved.</p>
          <p>NiTi_LAB does not endorse any political party or candidate. <Link to="/ethics/#nonpartisan">Our nonpartisan policy</Link>.</p>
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
  const [cmd, setCmd] = useState(false)
  useRevealAll()
  const onKey = useCallback((e) => {
    const t = e.target
    const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setCmd((v) => !v) }
    else if (!typing && e.key === '/') { e.preventDefault(); setCmd(true) }
  }, [])
  useEffect(() => { window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey) }, [onKey])
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header onSearch={() => setCmd(true)} />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<section className="page-hero plain" style={{ minHeight: '70vh' }}><div className="container"><p className="lede">Loading…</p></div></section>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ScrollManager />
      <BackToTop />
      {cmd && <CommandPalette onClose={() => setCmd(false)} />}
    </>
  )
}
