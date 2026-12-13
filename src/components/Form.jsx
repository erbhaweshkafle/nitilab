import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { CONTACT } from '../lib/site'
import { submitForm, FORM_ENDPOINT, TURNSTILE_SITE_KEY } from '../lib/submit'
import Turnstile from './Turnstile'

/**
 * Enquiry form: inline validation, then saved to Google Sheets through the Apps Script endpoint.
 * If no endpoint is configured (e.g. local preview), it falls back to opening the visitor's email app.
 */
const EMPTY = { name: '', email: '', organisation: '', phone: '', topic: '', message: '', consent: false }

export default function EnquiryForm({ topics, form = 'contact', subjectPrefix = 'Website enquiry', topicLabel = 'What is your enquiry about?' }) {
  const { search } = useLocation()
  const [v, setV] = useState(EMPTY)
  const [hp, setHp] = useState('')
  const [err, setErr] = useState({})
  const [status, setStatus] = useState(null) // null | {k:'sending'} | {k:'done', ref} | {k:'error', m}
  const [token, setToken] = useState('')
  const [resetKey, setResetKey] = useState(0)
  const startedAt = useRef(Date.now())
  const doneRef = useRef(null)

  useEffect(() => {
    const t = new URLSearchParams(search).get('topic')
    const match = topics.find((x) => x.id === t)
    if (match) setV((s) => ({ ...s, topic: match.id }))
  }, [search])
  useEffect(() => { if (status?.k === 'done') doneRef.current?.focus() }, [status])

  const set = (k) => (e) => {
    setV({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
    if (err[k]) setErr({ ...err, [k]: undefined })
  }
  const validate = () => {
    const e = {}
    if (!v.name.trim()) e.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
    if (!v.topic) e.topic = 'Please choose an option.'
    if (v.message.trim().length < 10) e.message = 'Please write a short message (at least 10 characters).'
    if (!v.consent) e.consent = 'Please confirm we may use these details to reply.'
    if (FORM_ENDPOINT && TURNSTILE_SITE_KEY && !token) e.bot = 'Please complete the security check.'
    return Object.fromEntries(Object.entries(e).filter(([, x]) => x))
  }

  const submit = async (ev) => {
    ev.preventDefault()
    const e = validate(); setErr(e)
    if (Object.keys(e).length) { document.getElementById(`f-${Object.keys(e)[0]}`)?.focus(); return }
    const topic = topics.find((x) => x.id === v.topic)?.label || ''

    if (!FORM_ENDPOINT) {
      const body = `Name: ${v.name}\nEmail: ${v.email}\nOrganisation: ${v.organisation || '-'}\nPhone: ${v.phone || '-'}\nTopic: ${topic}\n\n${v.message}`
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`${subjectPrefix}: ${topic}`)}&body=${encodeURIComponent(body)}`
      setStatus({ k: 'done', ref: null })
      return
    }
    setStatus({ k: 'sending' })
    const r = await submitForm(form, { ...v, topic, consent: v.consent }, { startedAt: startedAt.current, token, honeypot: hp })
    if (r.ok) setStatus({ k: 'done', ref: r.ref, name: v.name.split(' ')[0] })
    else { setStatus({ k: 'error', m: r.message }); setResetKey((n) => n + 1) }
  }

  if (status?.k === 'done') {
    return (
      <div className="form-done" role="status" tabIndex={-1} ref={doneRef}>
        <span className="form-done-mark" aria-hidden="true">✓</span>
        <h3>{status.ref ? `Thank you${status.name ? `, ${status.name}` : ''}. Your message has been received.` : 'Your email app should now be open.'}</h3>
        {status.ref
          ? <p>We reply within five working days. Your reference is <b>{status.ref}</b>; please quote it if you write to us about this enquiry.</p>
          : <p>Press send in your email app to reach us. If nothing opened, write to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>}
        <button type="button" className="btn btn--ghost" onClick={() => { setV(EMPTY); setStatus(null); setToken(''); startedAt.current = Date.now() }}>Send another message</button>
      </div>
    )
  }

  const F = ({ k, label, opt, children }) => (
    <div className={`field ${err[k] ? 'err' : ''}`}>
      <label htmlFor={`f-${k}`}>{label} {opt ? <span className="opt">(optional)</span> : <span aria-hidden="true">*</span>}</label>
      {children}
      {err[k] && <p className="msg" id={`e-${k}`}>{err[k]}</p>}
    </div>
  )
  const a = (k) => ({ id: `f-${k}`, name: k, value: v[k], onChange: set(k), 'aria-invalid': !!err[k], 'aria-describedby': err[k] ? `e-${k}` : undefined })
  const sending = status?.k === 'sending'
  return (
    <form className="form" onSubmit={submit} noValidate aria-busy={sending}>
      <div className="form-row">
        {F({ k: 'name', label: 'Full name', children: <input {...a('name')} autoComplete="name" maxLength={120} required /> })}
        {F({ k: 'email', label: 'Email', children: <input {...a('email')} type="email" autoComplete="email" maxLength={160} required /> })}
      </div>
      <div className="form-row">
        {F({ k: 'organisation', label: 'Organisation or office', opt: true, children: <input {...a('organisation')} autoComplete="organization" maxLength={160} /> })}
        {F({ k: 'phone', label: 'Phone', opt: true, children: <input {...a('phone')} type="tel" autoComplete="tel" maxLength={40} /> })}
      </div>
      {F({ k: 'topic', label: topicLabel, children: (
        <select {...a('topic')} required>
          <option value="">Choose one</option>
          {topics.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>) })}
      {F({ k: 'message', label: 'Message', children: (
        <>
          <textarea {...a('message')} maxLength={5000} placeholder="Tell us briefly what you are working on and how we can help." required />
          <span className="counter" aria-hidden="true">{v.message.length} / 5000</span>
        </>) })}
      <div className={`field ${err.consent ? 'err' : ''}`}>
        <label className="check" htmlFor="f-consent" style={{ fontWeight: 400 }}>
          <input id="f-consent" type="checkbox" checked={v.consent} onChange={set('consent')} aria-describedby={err.consent ? 'e-consent' : undefined} />
          I agree that NiTi_LAB may use these details to respond to my enquiry. They are not shared with anyone else.
        </label>
        {err.consent && <p className="msg" id="e-consent">{err.consent}</p>}
      </div>
      <input className="hp" tabIndex={-1} autoComplete="off" name="company_website" value={hp} onChange={(e) => setHp(e.target.value)} aria-hidden="true" />
      <div id="f-bot" tabIndex={-1}>
        <Turnstile onToken={setToken} resetKey={resetKey} />
        {err.bot && <p className="msg" style={{ color: 'var(--red)', fontSize: '.84rem' }}>{err.bot}</p>}
      </div>
      <div className="form-actions">
        <button className="btn btn--crimson" type="submit" disabled={sending}>
          {sending ? <><span className="spinner" aria-hidden="true" /> Sending…</> : <>Send message <span className="arrow">→</span></>}
        </button>
        <span className="small muted">We reply within five working days.</span>
      </div>
      <div aria-live="polite">{status?.k === 'error' && <p className="form-status err">{status.m} <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>}</div>
    </form>
  )
}
