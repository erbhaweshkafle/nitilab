import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { CONTACT } from '../lib/site'

/**
 * Accessible enquiry form with inline validation.
 * Set ENDPOINT to a form service URL (Formspree, Getform, your API) to post directly;
 * otherwise it opens the visitor's email app with the message pre-filled.
 */
const ENDPOINT = ''

export default function EnquiryForm({ topics, subjectPrefix = 'Website enquiry', topicLabel = 'What is your enquiry about?' }) {
  const { search } = useLocation()
  const [v, setV] = useState({ name: '', email: '', organisation: '', phone: '', topic: '', message: '', consent: false, _gotcha: '' })
  const [err, setErr] = useState({})
  const [status, setStatus] = useState(null)
  useEffect(() => {
    const t = new URLSearchParams(search).get('topic')
    const match = topics.find((x) => x.id === t)
    if (match) setV((s) => ({ ...s, topic: match.id }))
  }, [search])
  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const validate = () => {
    const e = {}
    if (!v.name.trim()) e.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Please enter a valid email address.'
    if (!v.topic) e.topic = 'Please choose an option.'
    if (v.message.trim().length < 10) e.message = 'Please write a short message (at least 10 characters).'
    if (!v.consent) e.consent = 'Please confirm we may use these details to reply.'
    return e
  }
  const submit = async (ev) => {
    ev.preventDefault()
    if (v._gotcha) return
    const e = validate(); setErr(e)
    if (Object.keys(e).length) { document.getElementById(`f-${Object.keys(e)[0]}`)?.focus(); return }
    const topic = topics.find((x) => x.id === v.topic)?.label || ''
    if (ENDPOINT) {
      setStatus({ k: 'sending' })
      try {
        const r = await fetch(ENDPOINT, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ ...v, topic }) })
        if (!r.ok) throw new Error()
        setStatus({ k: 'ok', m: 'Thank you. We have received your message and will reply within five working days.' })
        setV({ name: '', email: '', organisation: '', phone: '', topic: '', message: '', consent: false, _gotcha: '' })
      } catch { setStatus({ k: 'err', m: `Sorry, the message could not be sent. Please email ${CONTACT.email}.` }) }
      return
    }
    const body = `Name: ${v.name}\nEmail: ${v.email}\nOrganisation: ${v.organisation || '-'}\nPhone: ${v.phone || '-'}\nTopic: ${topic}\n\n${v.message}`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`${subjectPrefix}: ${topic}`)}&body=${encodeURIComponent(body)}`
    setStatus({ k: 'ok', m: 'Your email app should now open with your message ready to send. If it does not, email us at ' + CONTACT.email + '.' })
  }
  const F = ({ k, label, opt, children }) => (
    <div className={`field ${err[k] ? 'err' : ''}`}>
      <label htmlFor={`f-${k}`}>{label} {opt ? <span className="opt">(optional)</span> : <span aria-hidden="true">*</span>}</label>
      {children}
      {err[k] && <p className="msg" id={`e-${k}`}>{err[k]}</p>}
    </div>
  )
  const a = (k) => ({ id: `f-${k}`, name: k, value: v[k], onChange: set(k), 'aria-invalid': !!err[k], 'aria-describedby': err[k] ? `e-${k}` : undefined })
  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="form-row">
        {F({ k: 'name', label: 'Full name', children: <input {...a('name')} autoComplete="name" required /> })}
        {F({ k: 'email', label: 'Email', children: <input {...a('email')} type="email" autoComplete="email" required /> })}
      </div>
      <div className="form-row">
        {F({ k: 'organisation', label: 'Organisation or office', opt: true, children: <input {...a('organisation')} autoComplete="organization" /> })}
        {F({ k: 'phone', label: 'Phone', opt: true, children: <input {...a('phone')} type="tel" autoComplete="tel" /> })}
      </div>
      {F({ k: 'topic', label: topicLabel, children: (
        <select {...a('topic')} required>
          <option value="">Choose one</option>
          {topics.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>) })}
      {F({ k: 'message', label: 'Message', children: <textarea {...a('message')} placeholder="Tell us briefly what you are working on and how we can help." required /> })}
      <div className={`field ${err.consent ? 'err' : ''}`}>
        <label className="check" htmlFor="f-consent" style={{ fontWeight: 400 }}>
          <input id="f-consent" type="checkbox" checked={v.consent} onChange={set('consent')} aria-describedby={err.consent ? 'e-consent' : undefined} />
          I agree that NiTi_LAB may use these details to respond to my enquiry. They are not shared with anyone else.
        </label>
        {err.consent && <p className="msg" id="e-consent">{err.consent}</p>}
      </div>
      <input className="hp" tabIndex={-1} autoComplete="off" name="_gotcha" value={v._gotcha} onChange={set('_gotcha')} aria-hidden="true" />
      <div><button className="btn btn--crimson" type="submit" disabled={status?.k === 'sending'}>{status?.k === 'sending' ? 'Sending…' : 'Send message'} <span className="arrow">→</span></button></div>
      <div aria-live="polite">{status && status.k !== 'sending' && <p className={`form-status ${status.k === 'ok' ? 'ok' : 'note--red note'}`}>{status.m}</p>}</div>
    </form>
  )
}
