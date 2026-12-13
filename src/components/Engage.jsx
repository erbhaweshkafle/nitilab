import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CONTACT } from '../lib/site'
import { submitForm, FORM_ENDPOINT } from '../lib/submit'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const store = {
  get(k) { try { return localStorage.getItem(k) } catch { return null } },
  set(k, v) { try { localStorage.setItem(k, v) } catch {} }
}
/** Keeps keyboard focus inside an open dialog and closes it on Escape. */
function useDialog(open, onClose, ref) {
  useEffect(() => {
    if (!open) return
    const prev = document.activeElement
    const t = setTimeout(() => ref.current?.querySelector('button, input, select, textarea, a[href]')?.focus(), 30)
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose() }
      if (e.key !== 'Tab' || !ref.current) return
      const f = [...ref.current.querySelectorAll('button:not([disabled]), input, select, textarea, a[href]')].filter((x) => x.offsetParent !== null)
      if (!f.length) return
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus() }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus() }
    }
    window.addEventListener('keydown', onKey, true)
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey, true); prev?.focus?.({ preventScroll: true }) }
  }, [open])
}

/* ─────────────────────────────────────────────────────────────
   Help desk: floating button, three steps
   ───────────────────────────────────────────────────────────── */
const TYPES = [
  { id: 'Feedback', label: 'Give feedback', hint: 'Tell us what works and what does not' },
  { id: 'Suggestion', label: 'Make a suggestion', hint: 'An idea for our research or this website' },
  { id: 'Question', label: 'Ask a question', hint: 'About elections, governance or our work' },
  { id: 'Report an error', label: 'Report an error', hint: 'A mistake in our content or data' },
  { id: 'Complaint', label: 'Make a complaint', hint: 'About our conduct, staff or services', red: true }
]
const AREAS = ['This website', 'Our content or research', 'Our services', 'Our team', 'Something else']
const RATING = ['Poor', 'Fair', 'Good', 'Very good', 'Excellent']

export function HelpWidget() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(1)
  const [v, setV] = useState({ type: '', rating: '', area: '', message: '', name: '', email: '' })
  const [err, setErr] = useState('')
  const [state, setState] = useState(null)
  const [ready, setReady] = useState(false)
  const panel = useRef(null)
  const fab = useRef(null)
  const started = useRef(Date.now())
  useEffect(() => { const t = setTimeout(() => setReady(true), 1500); return () => clearTimeout(t) }, [])
  useEffect(() => {
    const openIt = () => { setOpen(true) }
    window.addEventListener('nl:help', openIt)
    return () => window.removeEventListener('nl:help', openIt)
  }, [])
  const close = () => { setOpen(false); setTimeout(() => fab.current?.focus(), 0) }
  useDialog(open, close, panel)
  const reset = () => { setStep(1); setV({ type: '', rating: '', area: '', message: '', name: '', email: '' }); setErr(''); setState(null); started.current = Date.now() }
  const type = TYPES.find((t) => t.id === v.type)

  const next = () => {
    setErr('')
    if (step === 1 && !v.type) return setErr('Choose one option to continue.')
    if (step === 2) {
      if (v.type === 'Feedback' && !v.rating) return setErr('Please choose a rating.')
      if (!v.area) return setErr('Please choose what it is about.')
      if (v.message.trim().length < 10) return setErr('Please write a little more (at least 10 characters).')
    }
    setStep(step + 1)
  }
  const send = async () => {
    if (v.email && !EMAIL_RE.test(v.email)) return setErr('Please check the email address, or leave it empty.')
    setErr('')
    const data = { ...v, rating: v.type === 'Feedback' ? v.rating : '', message: v.message.trim() + (v.type === 'Report an error' ? `\n\nPage: ${pathname}` : '') }
    if (!FORM_ENDPOINT) {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Website ${v.type}`)}&body=${encodeURIComponent(`${v.area}\n\n${data.message}\n\n${v.name}`)}`
      setState({ done: true }); return
    }
    setState({ sending: true })
    const r = await submitForm('help', data, { startedAt: started.current })
    setState(r.ok ? { done: true, ref: r.ref } : null)
    if (!r.ok) setErr(r.message)
  }

  return (
    <>
      <button ref={fab} type="button" className={`help-fab ${ready ? 'in' : ''} ${open ? 'is-open' : ''}`} aria-haspopup="dialog" aria-expanded={open}
        onClick={() => { if (!open) { reset() } setOpen(!open) }} aria-label={open ? 'Close help' : 'Feedback and help'}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="i-chat"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5z" fill="currentColor" /></svg>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="i-close"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
        <span className="help-fab-label">Feedback &amp; help</span>
      </button>

      {open && <div className="help-scrim" onClick={close} aria-hidden="true" />}
      <div ref={panel} className={`help-panel ${open ? 'open' : ''}`} role="dialog" aria-modal="true" aria-labelledby="help-title" hidden={!open}>
        <header className="help-head">
          <div>
            <span className="help-kicker">{state?.done ? 'Sent' : `Step ${step} of 3`}</span>
            <h2 id="help-title">{state?.done ? 'Thank you' : step === 1 ? 'How can we help?' : step === 2 ? (type?.label || 'Details') : 'How can we reach you?'}</h2>
          </div>
          <button type="button" className="help-x" onClick={close} aria-label="Close">✕</button>
        </header>
        {!state?.done && <div className="help-steps" aria-hidden="true">{[1, 2, 3].map((n) => <span key={n} className={n <= step ? 'on' : ''} />)}</div>}

        <div className="help-body">
          {state?.done ? (
            <div className="help-done" role="status">
              <span className="form-done-mark" aria-hidden="true">✓</span>
              <p><b>{v.type === 'Complaint' ? 'Your complaint has been received and will be reviewed independently of the team involved.' : 'Your message has reached our team.'}</b></p>
              {state.ref && <p>Reference <b className="mono">{state.ref}</b>{v.email ? '. We will reply by email.' : '.'}</p>}
              <div className="help-actions"><button type="button" className="btn btn--ghost btn--sm" onClick={reset}>Send another</button><button type="button" className="btn btn--sm" onClick={close}>Close</button></div>
            </div>
          ) : step === 1 ? (
            <div className="help-types" role="radiogroup" aria-label="Type of message">
              {TYPES.map((t) => (
                <button key={t.id} type="button" role="radio" aria-checked={v.type === t.id} className={`help-type ${v.type === t.id ? 'on' : ''} ${t.red ? 'red' : ''}`}
                  onClick={() => { setV({ ...v, type: t.id }); setErr('') }} onDoubleClick={() => { setV({ ...v, type: t.id }); setStep(2) }}>
                  <b>{t.label}</b><span>{t.hint}</span>
                </button>
              ))}
            </div>
          ) : step === 2 ? (
            <div className="help-fields">
              {v.type === 'Feedback' && (
                <fieldset className="help-rating"><legend>How would you rate your experience?</legend>
                  <div>{RATING.map((r, k) => (
                    <button key={r} type="button" aria-pressed={v.rating === String(k + 1)} onClick={() => setV({ ...v, rating: String(k + 1) })}>
                      <b>{k + 1}</b><span>{r}</span>
                    </button>))}</div>
                </fieldset>
              )}
              <label htmlFor="help-area">What is it about?</label>
              <select id="help-area" value={v.area} onChange={(e) => setV({ ...v, area: e.target.value })}>
                <option value="">Choose one</option>{AREAS.map((a) => <option key={a}>{a}</option>)}
              </select>
              <label htmlFor="help-msg">{v.type === 'Question' ? 'Your question' : v.type === 'Complaint' ? 'What happened?' : v.type === 'Report an error' ? 'What is wrong, and where?' : 'Tell us more'}</label>
              <textarea id="help-msg" rows={4} maxLength={5000} value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })}
                placeholder={v.type === 'Complaint' ? 'What happened, when and who was involved. Please do not include other people’s private details.' : ''} />
            </div>
          ) : (
            <div className="help-fields">
              <p className="small muted" style={{ marginTop: 0 }}>{v.type === 'Complaint' ? 'You can stay anonymous, but leaving an email lets us tell you the outcome.' : 'Optional. Leave these empty to stay anonymous.'}</p>
              <label htmlFor="help-name">Name <span className="opt">(optional)</span></label>
              <input id="help-name" value={v.name} maxLength={120} autoComplete="name" onChange={(e) => setV({ ...v, name: e.target.value })} />
              <label htmlFor="help-email">Email <span className="opt">(optional)</span></label>
              <input id="help-email" type="email" value={v.email} maxLength={160} autoComplete="email" onChange={(e) => setV({ ...v, email: e.target.value })} />
              <div className="help-review"><span>{type?.label}{v.rating && ` · ${v.rating}/5`}</span><span>{v.area}</span><p>{v.message.slice(0, 140)}{v.message.length > 140 && '…'}</p></div>
            </div>
          )}
          {err && <p className="help-err" role="alert">{err}</p>}
        </div>

        {!state?.done && (
          <footer className="help-foot">
            {step > 1 ? <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setErr(''); setStep(step - 1) }}>Back</button> : <span className="small muted">Takes under a minute</span>}
            {step < 3
              ? <button type="button" className="btn btn--sm" onClick={next}>Continue <span className="arrow">→</span></button>
              : <button type="button" className={`btn btn--sm ${v.type === 'Complaint' ? 'btn--red' : ''}`} onClick={send} disabled={state?.sending}>{state?.sending ? 'Sending…' : 'Send'}</button>}
          </footer>
        )}
      </div>
    </>
  )
}

/* ─────────────────────────────────────────────────────────────
   Welcome popup: after 10 s or 3 sections, whichever first. Two steps.
   ───────────────────────────────────────────────────────────── */
const PATHS = {
  citizen: { label: 'I want to understand how my government works', who: 'A citizen', title: 'Start with these', links: [['Who represents you?', '/#find'], ['How your local government works', '/local-government-nepal/'], ['Take the civic quiz', '/#tools']] },
  candidate: { label: 'I am thinking of standing for office', who: 'A candidate or would-be candidate', title: 'Prepare seriously', links: [['Am I ready to stand?', '/nepal-local-election-2027/'], ['Register for a candidate cohort', '/contact/?topic=cohort'], ['The 2027 local election guide', '/nepal-local-election-2027/']] },
  office: { label: 'I work in an elected office', who: 'An elected representative or staff', title: 'Support for your office', links: [['Post-election support', '/services/#post-election'], ['Ask about office support', '/contact/?topic=office'], ['Election results explorer', '/elections/']] },
  org: { label: 'I represent an organisation, funder or newsroom', who: 'An organisation, funder or journalist', title: 'Work with us', links: [['Partnerships and research', '/partner/'], ['Press and media', '/contact/?topic=media'], ['Our ethics code', '/ethics/']] }
}
export function WelcomePopup() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [path, setPath] = useState('')
  const [email, setEmail] = useState('')
  const [state, setState] = useState(null)
  const box = useRef(null)
  const started = useRef(Date.now())
  const close = (days = 7) => { setOpen(false); store.set('nl_welcome_until', String(Date.now() + days * 864e5)) }
  useDialog(open, () => close(), box)

  useEffect(() => {
    if (Number(store.get('nl_welcome_until') || 0) > Date.now()) return
    if (/^\/(contact|credits)\//.test(pathname)) return
    let shown = false
    let lastTouch = 0
    const touched = () => { lastTouch = Date.now() }
    // Never interrupt: wait while a menu, dialog or form is in use, or the visitor clicked/typed in the last 3 seconds
    const busy = () => document.documentElement.classList.contains('menu-open') || document.querySelector('.cmdk, .help-panel.open') ||
      !!document.activeElement?.closest('form, .help-panel') || Date.now() - lastTouch < 3000
    window.addEventListener('pointerdown', touched, { passive: true })
    window.addEventListener('keydown', touched)
    const show = () => {
      if (shown) return
      if (busy()) { setTimeout(show, 2000); return }
      shown = true; started.current = Date.now(); setOpen(true)
    }
    const timer = setTimeout(show, 10000)
    const onScroll = () => {
      const secs = document.querySelectorAll('main > section')
      const third = secs[3]
      if (third && third.getBoundingClientRect().top < window.innerHeight * 0.6) show()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { clearTimeout(timer); window.removeEventListener('scroll', onScroll); window.removeEventListener('pointerdown', touched); window.removeEventListener('keydown', touched) }
  }, [pathname])

  const subscribe = async (e) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) { setState({ err: 'Please enter a valid email address.' }); return }
    if (!FORM_ENDPOINT) {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Newsletter subscription')}&body=${encodeURIComponent(`Please add ${email} (${PATHS[path]?.who || ''}).`)}`
      setState({ done: true }); store.set('nl_welcome_until', String(Date.now() + 180 * 864e5)); return
    }
    setState({ sending: true })
    const r = await submitForm('newsletter', { email: email.trim(), interest: PATHS[path]?.who || '' }, { startedAt: started.current })
    if (r.ok) { setState({ done: true, already: r.ref === 'already-subscribed' }); store.set('nl_welcome_until', String(Date.now() + 180 * 864e5)) }
    else setState({ err: r.message })
  }

  if (!open) return null
  const p = PATHS[path]
  return (
    <div className="welcome-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div ref={box} className="welcome" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
        <button type="button" className="help-x welcome-x" onClick={() => close()} aria-label="Close">✕</button>
        <div className="welcome-art" aria-hidden="true">
          <svg viewBox="0 0 36.5 40"><rect width="15.6" height="40" rx="2.6" fill="#1d4ed8" /><rect x="20.4" width="15.6" height="17.7" rx="2.6" fill="#dc2626" /><rect x="20.4" y="22.3" width="15.6" height="17.7" rx="2.6" fill="#fff" /></svg>
        </div>
        <div className="welcome-body">
          <span className="help-kicker">{state?.done ? 'Subscribed' : p ? 'Step 2 of 2' : 'Step 1 of 2'}</span>
          {!p ? (
            <>
              <h2 id="welcome-title">What brings you to NiTi_LAB?</h2>
              <p className="muted">Choose one and we will point you to the most useful places.</p>
              <div className="welcome-paths">
                {Object.entries(PATHS).map(([k, x]) => <button key={k} type="button" onClick={() => setPath(k)}>{x.label}<span aria-hidden="true">→</span></button>)}
              </div>
              <button type="button" className="pf-link" style={{ marginLeft: 0 }} onClick={() => close(30)}>Just browsing, do not show again</button>
            </>
          ) : state?.done ? (
            <>
              <h2 id="welcome-title">{state.already ? 'You are already subscribed.' : 'You are on the list.'}</h2>
              <p className="muted">One short, nonpartisan briefing when we publish something new. Unsubscribe any time.</p>
              <button type="button" className="btn" onClick={() => close(180)}>Continue browsing</button>
            </>
          ) : (
            <>
              <h2 id="welcome-title">{p.title}</h2>
              <ul className="welcome-links">{p.links.map(([l, to]) => <li key={l}><Link to={to} onClick={() => close(30)}>{l} <span aria-hidden="true">→</span></Link></li>)}</ul>
              <form className="welcome-form" onSubmit={subscribe} noValidate>
                <label htmlFor="wl-email">Get our nonpartisan briefing</label>
                <div className="newsletter-row">
                  <input id="wl-email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
                  <button className="btn" type="submit" disabled={state?.sending}>{state?.sending ? 'Subscribing…' : 'Subscribe'}</button>
                </div>
                {state?.err && <p className="help-err" role="alert">{state.err}</p>}
              </form>
              <button type="button" className="pf-link" style={{ marginLeft: 0 }} onClick={() => setPath('')}>← Back</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
