import { useEffect, useMemo, useRef, useState } from 'react'
import FORMS from '../data/forms.json'
import { CONTACT } from '../lib/site'
import { submitForm, FORM_ENDPOINT, TURNSTILE_SITE_KEY } from '../lib/submit'
import Turnstile from './Turnstile'

/** Client-side checks mirror the Apps Script validator exactly (same definitions in src/data/forms.json). */
const PATTERNS = {
  email: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, 'Please enter a valid email address.'],
  url: [/^https?:\/\/[^\s<>"]{3,}$/i, 'Please enter a full link starting with https://'],
  tel: [/^[0-9+()\-\s]{6,20}$/, 'Please enter a phone number (digits, spaces and + only).'],
  date: [/^\d{4}-\d{2}-\d{2}$/, 'Please choose a date.']
}
const emptyFor = (f) => (f.type === 'checkboxes' ? [] : f.type === 'consent' ? false : '')

export function validateField(f, v) {
  if (f.type === 'consent') return f.required && v !== true ? 'Please tick this box to continue.' : ''
  if (f.type === 'checkboxes') return f.required && !v.length ? 'Please choose at least one.' : ''
  const s = String(v || '').trim()
  if (!s) return f.required ? (f.type === 'select' || f.type === 'radio' ? 'Please choose an option.' : 'This field is required.') : ''
  if (PATTERNS[f.type] && !PATTERNS[f.type][0].test(s)) return PATTERNS[f.type][1]
  if (f.type === 'textarea' && f.required && s.length < 10) return 'Please write a little more (at least 10 characters).'
  return ''
}

export default function FormBuilder({ id, initial = {}, compact }) {
  const def = FORMS[id]
  const blank = useMemo(() => Object.fromEntries(def.fields.map((f) => [f.name, emptyFor(f)])), [id])
  const [v, setV] = useState({ ...blank, ...initial })
  const [err, setErr] = useState({})
  const [status, setStatus] = useState(null)
  const [token, setToken] = useState('')
  const [resetKey, setResetKey] = useState(0)
  const [hp, setHp] = useState('')
  const started = useRef(Date.now())
  const doneRef = useRef(null)
  useEffect(() => { setV({ ...blank, ...initial }); setErr({}); setStatus(null); started.current = Date.now() }, [id])
  useEffect(() => { if (status?.k === 'done') doneRef.current?.focus() }, [status])

  const set = (name, value) => { setV((s) => ({ ...s, [name]: value })); if (err[name]) setErr((e) => ({ ...e, [name]: '' })) }
  const needsBot = FORM_ENDPOINT && TURNSTILE_SITE_KEY && def.botCheck

  const submit = async (e) => {
    e.preventDefault()
    const errors = {}
    def.fields.forEach((f) => { const m = validateField(f, v[f.name]); if (m) errors[f.name] = m })
    if (needsBot && !token) errors._bot = 'Please complete the security check.'
    setErr(errors)
    const first = Object.keys(errors)[0]
    if (first) { document.getElementById(`${id}-${first}`)?.focus(); return }

    if (!FORM_ENDPOINT) {
      const body = def.fields.filter((f) => f.type !== 'consent').map((f) => `${f.label || f.name}: ${Array.isArray(v[f.name]) ? v[f.name].join(', ') : v[f.name] || '-'}`).join('\n')
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Website: ${def.title}`)}&body=${encodeURIComponent(body)}`
      setStatus({ k: 'done', ref: null }); return
    }
    setStatus({ k: 'sending' })
    const r = await submitForm(id, v, { startedAt: started.current, token, honeypot: hp })
    if (r.ok) setStatus({ k: 'done', ref: r.ref, name: String(v.name || '').split(' ')[0] })
    else { setStatus({ k: 'error', m: r.message }); setResetKey((n) => n + 1) }
  }

  if (status?.k === 'done') {
    return (
      <div className="form-done" role="status" tabIndex={-1} ref={doneRef}>
        <span className="form-done-mark" aria-hidden="true">✓</span>
        <h3>{status.ref ? `Thank you${status.name ? `, ${status.name}` : ''}. We have received it.` : 'Your email app should now be open.'}</h3>
        {status.ref
          ? <p>{id === 'concern' ? 'Your report will be reviewed by senior leadership, independently of the team involved.' : 'We reply within five working days.'} Your reference is <b>{status.ref}</b>.</p>
          : <p>Press send in your email app to reach us. If nothing opened, write to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>}
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setV(blank); setStatus(null); started.current = Date.now() }}>Send another</button>
      </div>
    )
  }

  const sending = status?.k === 'sending'
  return (
    <form className={`form fb ${compact ? 'fb--compact' : ''}`} onSubmit={submit} noValidate aria-busy={sending}>
      {def.note && <p className="note note--blue" style={{ marginTop: 0 }}>{def.note}</p>}
      <div className="fb-grid">
        {def.fields.map((f) => {
          const fid = `${id}-${f.name}`
          const e = err[f.name]
          const desc = e ? `${fid}-err` : undefined
          if (f.type === 'consent') return (
            <div key={f.name} className={`field fb-full ${e ? 'err' : ''}`}>
              <label className="check" htmlFor={fid} style={{ fontWeight: 400 }}>
                <input id={fid} type="checkbox" checked={v[f.name] === true} onChange={(x) => set(f.name, x.target.checked)} aria-describedby={desc} />
                {f.label}
              </label>
              {e && <p className="msg" id={desc}>{e}</p>}
            </div>
          )
          const label = <>{f.label} {f.required ? <span className="req" aria-hidden="true">*</span> : (!/optional/i.test(f.label) && <span className="opt">(optional)</span>)}</>
          if (f.type === 'radio' || f.type === 'checkboxes') return (
            <fieldset key={f.name} className={`field fb-full ${e ? 'err' : ''}`} aria-describedby={desc}>
              <legend>{label}</legend>
              <div className="choice-row" id={fid} tabIndex={-1}>
                {f.options.map((o) => {
                  const on = f.type === 'radio' ? v[f.name] === o : v[f.name].includes(o)
                  return (
                    <label key={o} className={`choice ${on ? 'on' : ''}`}>
                      <input type={f.type === 'radio' ? 'radio' : 'checkbox'} name={fid} checked={on}
                        onChange={() => set(f.name, f.type === 'radio' ? o : on ? v[f.name].filter((x) => x !== o) : [...v[f.name], o])} />
                      <span>{o}</span>
                    </label>
                  )
                })}
              </div>
              {e && <p className="msg" id={desc}>{e}</p>}
            </fieldset>
          )
          const common = { id: fid, name: f.name, value: v[f.name], onChange: (x) => set(f.name, x.target.value), 'aria-invalid': !!e, 'aria-describedby': desc, autoComplete: f.autocomplete, placeholder: f.placeholder, maxLength: f.max }
          return (
            <div key={f.name} className={`field ${f.half && !compact ? '' : 'fb-full'} ${e ? 'err' : ''}`}>
              <label htmlFor={fid}>{label}</label>
              {f.type === 'textarea' ? <><textarea {...common} rows={compact ? 3 : 5} /><span className="counter" aria-hidden="true">{String(v[f.name]).length} / {f.max || 5000}</span></>
                : f.type === 'select' ? (
                  <select {...common}><option value="">Choose one</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
                ) : <input {...common} type={f.type === 'tel' ? 'tel' : f.type} inputMode={f.type === 'tel' ? 'tel' : undefined} />}
              {e && <p className="msg" id={desc}>{e}</p>}
            </div>
          )
        })}
      </div>
      <input className="hp" tabIndex={-1} autoComplete="off" name="company_website" value={hp} onChange={(x) => setHp(x.target.value)} aria-hidden="true" />
      {def.botCheck && <div id={`${id}-_bot`} tabIndex={-1}><Turnstile onToken={setToken} resetKey={resetKey} />{err._bot && <p className="msg" style={{ color: 'var(--red)' }}>{err._bot}</p>}</div>}
      <div className="form-actions">
        <button className="btn" type="submit" disabled={sending}>{sending ? <><span className="spinner" aria-hidden="true" /> Sending…</> : <>Send <span className="arrow">→</span></>}</button>
        <span className="small muted">{id === 'concern' ? 'You can stay anonymous.' : 'We reply within five working days.'}</span>
      </div>
      <div aria-live="polite">{status?.k === 'error' && <p className="form-status err">{status.m} <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>}</div>
    </form>
  )
}
