import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { PartyChip, Tabs } from './UI'
import { Arrow } from './Icons'
import { party } from '../lib/parties'
import { fmt } from '../lib/hooks'
import { CONTACT } from '../lib/site'
import { submitForm, FORM_ENDPOINT } from '../lib/submit'
import { copyText } from '../lib/toast'

const norm = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]/g, '').trim()
const initials = (n) => n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

/* ─────────────────────────────────────────────────────────────
   1. Find who represents you
   ───────────────────────────────────────────────────────────── */
let placeData = null
export function usePlaceData() {
  const [data, setData] = useState(placeData)
  const load = () => {
    if (placeData) { setData(placeData); return }
    import('../data/elections.json').then((m) => { placeData = m.default; setData(placeData) })
  }
  return [data, load]
}
const QUICK = ['Kathmandu', 'Pokhara', 'Biratnagar', 'Bharatpur', 'Dhangadhi']

/** Accessible autocomplete over all 753 local levels. */
export function PlaceSearch({ onChoose, variant = 'panel', autoFocus, label = 'Your municipality or rural municipality' }) {
  const [data, load] = usePlaceData()
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const listId = useId()
  const matches = useMemo(() => {
    if (!data || q.trim().length < 2) return []
    const s = norm(q)
    const scored = []
    for (const r of data.local2022.rows) {
      const n = norm(r.l), d = norm(r.d)
      const score = n.startsWith(s) ? 0 : n.includes(s) ? 1 : d.startsWith(s) ? 2 : -1
      if (score >= 0) scored.push([score, r])
    }
    return scored.sort((a, b) => a[0] - b[0] || a[1].l.localeCompare(b[1].l)).slice(0, 8).map((x) => x[1])
  }, [q, data])
  useEffect(() => setActive(0), [q])
  const choose = (r) => { setQ(`${r.l} ${r.k}`); setOpen(false); onChoose(r) }
  const onKey = (e) => {
    if (!matches.length) return
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setActive((a) => Math.min(matches.length - 1, a + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)) }
    else if (e.key === 'Enter') { e.preventDefault(); choose(matches[active]) }
    else if (e.key === 'Escape') setOpen(false)
  }
  const pickQuick = (n) => import('../data/elections.json').then((m) => { placeData = m.default; const r = placeData.local2022.rows.find((x) => x.l === n); if (r) choose(r) })
  const inputId = `${listId}-input`
  return (
    <div className={`place-search place-search--${variant}`} role="search">
      <label htmlFor={inputId}>{label}</label>
      <div className="combo">
        <svg className="combo-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        <input id={inputId} type="text" autoComplete="off" autoFocus={autoFocus} placeholder="e.g. Pokhara, Tokha, Dhangadhi"
          value={q} onFocus={() => { load(); setOpen(true) }} onChange={(e) => { load(); setQ(e.target.value); setOpen(true) }} onKeyDown={onKey}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          role="combobox" aria-expanded={open && matches.length > 0} aria-controls={listId} aria-autocomplete="list"
          aria-activedescendant={open && matches[active] ? `${listId}-${active}` : undefined} />
        {open && q.trim().length >= 2 && !data && <div className="combo-list combo-empty"><NitiSpinner small /> Loading 753 local levels…</div>}
        {open && matches.length > 0 && (
          <ul className="combo-list" id={listId} role="listbox">
            {matches.map((r, i) => (
              <li key={r.l + r.d} id={`${listId}-${i}`} role="option" aria-selected={i === active}
                className={i === active ? 'on' : ''} onMouseDown={(e) => { e.preventDefault(); choose(r) }} onMouseEnter={() => setActive(i)}>
                <b>{r.l}</b> <span>{r.k} · {r.d}</span>
              </li>
            ))}
          </ul>
        )}
        {open && data && q.trim().length >= 2 && matches.length === 0 && <div className="combo-list combo-empty">No local level matches “{q}”. Try the district name.</div>}
      </div>
      <div className="quick-picks">
        <span className="small">Try</span>
        {QUICK.map((n) => <button key={n} type="button" className="pick-chip" onClick={() => pickQuick(n)}>{n}</button>)}
      </div>
    </div>
  )
}

/** Small spinning version of the NiTi_LAB mark, for inline loading states. */
export function NitiSpinner({ small }) {
  return (
    <svg className={`niti-spin ${small ? 'sm' : ''}`} viewBox="0 0 36.5 40" aria-hidden="true">
      <rect className="b1" width="15.6" height="40" rx="2.6" fill="#1d4ed8" />
      <rect className="b2" x="20.4" width="15.6" height="17.7" rx="2.6" fill="#dc2626" />
      <rect className="b3" x="20.4" y="22.3" width="15.6" height="17.7" rx="2.6" fill="#94a3b8" />
    </svg>
  )
}

export function FindRep() {
  const [data, load] = usePlaceData()
  const [params, setParams] = useSearchParams()
  const [sel, setSel] = useState(null)
  const wanted = params.get('place')
  useEffect(() => { if (wanted) load() }, [wanted])
  useEffect(() => {
    if (!wanted || !data) return
    const r = data.local2022.rows.find((x) => x.l.toLowerCase() === wanted.toLowerCase())
    if (r) { setSel(r); setTimeout(() => document.getElementById('find')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80) }
  }, [wanted, data])
  const choose = (r) => {
    setSel(r)
    const n = new URLSearchParams(params); n.set('place', r.l)
    setParams(n, { replace: true, preventScrollReset: true })
  }
  const fed = sel && data ? data.fed2026.rows.filter((r) => r.d === sel.d) : []
  const prov = sel && data ? data.prov2022.rows.filter((r) => r.d === sel.d) : []
  const isRural = sel?.k.includes('Rural')

  const Person = ({ role, o }) => (
    <div className="rep-person">
      <span className="avatar" style={{ background: party(o.p).color }} aria-hidden="true">{initials(o.n)}</span>
      <div>
        <span className="role">{role}</span>
        <b>{o.n}</b>
        <PartyChip code={o.p} />
        {o.v != null && <p className="small muted">{fmt(o.v)} votes · won by {fmt(o.m)}</p>}
      </div>
    </div>
  )

  return (
    <div className="findrep">
      <PlaceSearch onChoose={choose} />
      {sel ? (
        <div className="findrep-result" aria-live="polite" key={sel.l + sel.d}>
          <div className="rep-head">
            <div>
              <span className="eyebrow">Your local government</span>
              <h3>{sel.l} {sel.k}</h3>
              <p className="muted small">{sel.d} District · {sel.r} Province · elected 13 May 2022</p>
            </div>
            <div className="rep-actions">
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => copyText(window.location.href, 'Link copied')}>Copy link</button>
              <Link className="btn btn--ghost btn--sm" to={`/elections/?tab=local&q=${encodeURIComponent(sel.l)}`}>Full results <Arrow /></Link>
            </div>
          </div>
          <div className="rep-grid">
            <Person role={isRural ? 'Chairperson' : 'Mayor'} o={sel.c} />
            <Person role={isRural ? 'Vice-chairperson' : 'Deputy mayor'} o={sel.x} />
          </div>
          <div className="rep-cols">
            <div>
              <h4>House of Representatives, 2026</h4>
              <p className="small muted">Constituencies in {sel.d} District</p>
              <ul className="rep-list">{fed.map((r) => <li key={r.c}><span>{r.c}</span><b>{r.w}</b><PartyChip code={r.p} label={party(r.p).short} /></li>)}</ul>
            </div>
            <div>
              <h4>{sel.r} Provincial Assembly, 2022</h4>
              <p className="small muted">Constituencies in {sel.d} District</p>
              <ul className="rep-list">{prov.map((r) => <li key={r.c}><span>{r.c}</span><b>{r.w}</b><PartyChip code={r.p} label={party(r.p).short} /></li>)}</ul>
            </div>
          </div>
          <p className="small muted" style={{ margin: 0 }}>Parties as they stood on election day. Source: Election Commission of Nepal.</p>
        </div>
      ) : wanted && !data ? (
        <div className="findrep-empty"><NitiSpinner /><span>Loading results…</span></div>
      ) : (
        <div className="findrep-empty">
          <b>753</b><span>local governments, 165 House seats and 330 provincial seats, searchable in one place.</span>
        </div>
      )}
    </div>
  )
}

/** Compact version for the home hero: picking a place opens the full result further down the page. */
export function HeroFind() {
  const nav = useNavigate()
  return (
    <div className="hero-find">
      <span className="eyebrow">For citizens</span>
      <h2>Who represents you?</h2>
      <p>Find your mayor or chair, deputy and members of parliament in seconds.</p>
      <PlaceSearch variant="hero" onChoose={(r) => nav(`/?place=${encodeURIComponent(r.l)}#tools`)} />
      <p className="hero-find-foot">753 local governments · 2022 and 2026 results · Source: Election Commission of Nepal</p>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   2. "Was this page helpful?" bar (every page)
   ───────────────────────────────────────────────────────────── */
export function PageFeedback() {
  const { pathname } = useLocation()
  const [step, setStep] = useState('ask') // ask | form | sending | done
  const [kind, setKind] = useState('no')
  const [comment, setComment] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const started = useRef(Date.now())
  useEffect(() => { setStep('ask'); setComment(''); setEmail(''); setError(''); started.current = Date.now() }, [pathname])

  const send = async (helpful, text = '', mail = '') => {
    if (!FORM_ENDPOINT) { setStep('done'); return }
    setStep('sending'); setError('')
    const r = await submitForm('feedback', { helpful, comment: text, email: mail }, { startedAt: started.current })
    if (r.ok || r.code === 'rate_limited') setStep('done')
    else { setError(r.message); setStep(helpful === 'yes' ? 'ask' : 'form') }
  }
  const submitForm_ = (e) => {
    e.preventDefault()
    if (comment.trim().length < 3) { setError('Please tell us briefly what was missing or wrong.'); return }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setError('Please check the email address, or leave it empty.'); return }
    if (!FORM_ENDPOINT) {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Website feedback: ${pathname}`)}&body=${encodeURIComponent(comment)}`
      setStep('done'); return
    }
    send(kind, comment.trim(), email.trim())
  }

  return (
    <section className="page-feedback" aria-label="Page feedback">
      <div className="container">
        {step === 'done' ? (
          <p className="pf-done" role="status"><span aria-hidden="true">✓</span> Thank you. Your feedback helps us improve this page.</p>
        ) : step === 'form' || (step === 'sending' && kind !== 'yes') ? (
          <form className="pf-form" onSubmit={submitForm_} noValidate>
            <h2>{kind === 'problem' ? 'Report a problem with this page' : 'How could this page be better?'}</h2>
            <label htmlFor="pf-comment">{kind === 'problem' ? 'What went wrong?' : 'What were you looking for, or what was unclear?'}</label>
            <textarea id="pf-comment" value={comment} onChange={(e) => setComment(e.target.value)} maxLength={2000} rows={3} />
            <label htmlFor="pf-email">Email, if you would like a reply <span className="opt">(optional)</span></label>
            <input id="pf-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={160} autoComplete="email" />
            {error && <p className="msg" role="alert">{error}</p>}
            <div className="pf-actions">
              <button className="btn btn--sm" type="submit" disabled={step === 'sending'}>{step === 'sending' ? 'Sending…' : 'Send feedback'}</button>
              <button className="btn btn--ghost btn--sm" type="button" onClick={() => setStep('ask')}>Cancel</button>
            </div>
            <p className="small muted">Please do not include personal details such as your phone number or citizenship number.</p>
          </form>
        ) : (
          <div className="pf-ask">
            <span>Was this page helpful?</span>
            <div className="pf-btns">
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setKind('yes'); send('yes') }} disabled={step === 'sending'}>Yes</button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setKind('no'); setStep('form') }}>No</button>
            </div>
            <button type="button" className="pf-link" onClick={() => { setKind('problem'); setStep('form') }}>Report a problem with this page</button>
            {error && <p className="msg" role="alert">{error}</p>}
          </div>
        )}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────
   3. Have your say: suggest, ask, vote
   ───────────────────────────────────────────────────────────── */
export const POLL = [
  'How a municipal budget is made',
  'How to file a grievance with your ward',
  'What proportional representation lists mean for inclusion',
  'Campaign spending rules, explained',
  'What a ward committee can and cannot do'
]

function SuggestForm({ kind, placeholder }) {
  const [v, setV] = useState({ message: '', name: '', email: '' })
  const [state, setState] = useState(null)
  const started = useRef(Date.now())
  const submit = async (e) => {
    e.preventDefault()
    if (v.message.trim().length < 10) { setState({ err: 'Please write at least a sentence (10 characters).' }); return }
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) { setState({ err: 'Please check the email address, or leave it empty.' }); return }
    if (!FORM_ENDPOINT) {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(kind)}&body=${encodeURIComponent(`${v.message}\n\n${v.name}`)}`
      setState({ done: true }); return
    }
    setState({ sending: true })
    const r = await submitForm('suggestion', { kind, message: v.message.trim(), name: v.name.trim(), email: v.email.trim() }, { startedAt: started.current })
    setState(r.ok ? { done: true, ref: r.ref } : { err: r.message })
  }
  if (state?.done) return (
    <div className="form-done" role="status">
      <span className="form-done-mark" aria-hidden="true">✓</span>
      <h3>Thank you. We read every submission.</h3>
      <p>{v.email ? 'We will reply by email if we can help directly.' : 'Leave an email next time if you would like a reply.'}{state.ref && <> Reference <b>{state.ref}</b>.</>}</p>
      <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setV({ message: '', name: '', email: '' }); setState(null) }}>Send another</button>
    </div>
  )
  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor={`sg-${kind}`}>{kind === 'Ask a question' ? 'Your question' : 'Your suggestion'}</label>
        <textarea id={`sg-${kind}`} value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })} placeholder={placeholder} maxLength={5000} rows={4} />
      </div>
      <div className="form-row">
        <div className="field"><label htmlFor={`sgn-${kind}`}>Name <span className="opt">(optional)</span></label><input id={`sgn-${kind}`} value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} maxLength={120} autoComplete="name" /></div>
        <div className="field"><label htmlFor={`sge-${kind}`}>Email for a reply <span className="opt">(optional)</span></label><input id={`sge-${kind}`} type="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} maxLength={160} autoComplete="email" /></div>
      </div>
      {state?.err && <p className="msg" role="alert" style={{ color: 'var(--red)' }}>{state.err}</p>}
      <div className="form-actions"><button className="btn" type="submit" disabled={state?.sending}>{state?.sending ? 'Sending…' : 'Send'} <span className="arrow">→</span></button><span className="small muted">We read every question. We never share your details.</span></div>
    </form>
  )
}

function Poll() {
  const [mine, setMine] = useState(() => { try { return localStorage.getItem('nl_poll') || '' } catch { return '' } })
  const [pick, setPick] = useState('')
  const [state, setState] = useState(null)
  const started = useRef(Date.now())
  const vote = async () => {
    if (!pick) { setState({ err: 'Choose one topic first.' }); return }
    setState({ sending: true })
    const r = FORM_ENDPOINT ? await submitForm('poll', { choice: pick }, { startedAt: started.current }) : { ok: true }
    if (r.ok || r.code === 'already_voted') { try { localStorage.setItem('nl_poll', pick) } catch {} setMine(pick); setState(null) }
    else setState({ err: r.message })
  }
  if (mine) return (
    <div className="form-done" role="status">
      <span className="form-done-mark" aria-hidden="true">✓</span>
      <h3>You voted for “{mine}”.</h3>
      <p>We publish the most requested explainer first and will announce it in the newsletter.</p>
      <Link className="text-link" to="/insights/#newsletter">Get the newsletter <Arrow /></Link>
    </div>
  )
  return (
    <fieldset className="poll">
      <legend>Which explainer should we publish next?</legend>
      {POLL.map((o) => (
        <label key={o} className={`poll-opt ${pick === o ? 'on' : ''}`}>
          <input type="radio" name="poll" value={o} checked={pick === o} onChange={() => setPick(o)} />
          <span>{o}</span>
        </label>
      ))}
      {state?.err && <p className="msg" role="alert" style={{ color: 'var(--red)' }}>{state.err}</p>}
      <div className="form-actions"><button className="btn" type="button" onClick={vote} disabled={state?.sending}>{state?.sending ? 'Voting…' : 'Vote'}</button><span className="small muted">One vote per browser. Anonymous.</span></div>
    </fieldset>
  )
}

export function HaveYourSay() {
  const [tab, setTab] = useState('vote')
  return (
    <div className="say">
      <Tabs label="Have your say" value={tab} onChange={setTab} tabs={[{ id: 'vote', label: 'Vote on our next explainer' }, { id: 'suggest', label: 'Suggest a topic' }, { id: 'ask', label: 'Ask a question' }]} />
      <div className="say-panel tab-panel" key={tab} role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === 'vote' && <Poll />}
        {tab === 'suggest' && <SuggestForm kind="Suggest a research topic" placeholder="e.g. How do wards decide which roads get built first?" />}
        {tab === 'ask' && <SuggestForm kind="Ask a question" placeholder="e.g. Can an independent candidate stand for mayor?" />}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   4. Civic quiz
   ───────────────────────────────────────────────────────────── */
const QUIZ = [
  { q: 'How many local governments does Nepal have?', o: ['77', '165', '753', '6,743'], a: 2, e: '753: 6 metropolitan cities, 11 sub-metropolitan cities, 276 municipalities and 460 rural municipalities.' },
  { q: 'How many people does each ward elect?', o: ['1', '3', '5', '7'], a: 2, e: 'Five: a ward chairperson and four ward members.' },
  { q: 'Of the four ward members, how many must be women?', o: ['None', 'One', 'Two, including one Dalit woman', 'All four'], a: 2, e: 'Two of the four ward members must be women, and one of them must be a Dalit woman.' },
  { q: 'How many seats does the House of Representatives have?', o: ['165', '275', '330', '550'], a: 1, e: '275: 165 elected first-past-the-post and 110 by proportional representation.' },
  { q: 'What share of the PR vote does a party need to win PR seats in the House?', o: ['1%', '3%', '5%', '10%'], a: 1, e: 'At least 3% of the valid PR vote. Six parties crossed it in 2026.' },
  { q: 'When do the terms of local representatives elected in 2022 end?', o: ['March 2026', 'May 2027', 'November 2027', '2031'], a: 1, e: 'On 19 May 2027, five years after the 13 May 2022 election.' }
]

export function Quiz({ data = QUIZ, storeKey = 'nl_quiz_best', shareTo = '#tools', more = { to: '/local-government-nepal/', label: 'Read the explainer' }, name = 'the NiTi_LAB civic quiz' }) {
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState([])
  const picked = answers[i]
  const score = answers.filter((a, k) => a === data[k].a).length
  const done = i >= data.length
  const cur = data[i]
  const answer = (k) => { if (picked != null || done) return; const n = [...answers]; n[i] = k; setAnswers(n) }
  const next = () => setI(i + 1)
  const restart = () => { setI(0); setAnswers([]) }
  useEffect(() => { setI(0); setAnswers([]) }, [data])
  useEffect(() => {
    if (!done) return
    try { const b = Number(localStorage.getItem(storeKey) || 0); if (score > b) localStorage.setItem(storeKey, String(score)) } catch {}
  }, [done])
  // Keyboard: A–D or 1–4 to answer, Enter for next
  useEffect(() => {
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName) || e.ctrlKey || e.metaKey || done) return
      if (!document.getElementById('quiz')?.matches(':hover, :focus-within')) return
      const k = 'abcd'.indexOf(e.key.toLowerCase()); const n = '1234'.indexOf(e.key)
      if (k >= 0 || n >= 0) answer(k >= 0 ? k : n)
      else if (e.key === 'Enter' && picked != null) next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  const Dots = () => (
    <ol className="quiz-dots" aria-label="Progress">
      {data.map((q, k) => <li key={k} className={answers[k] == null ? (k === i ? 'cur' : '') : answers[k] === q.a ? 'ok' : 'no'} aria-label={`Question ${k + 1}${answers[k] == null ? '' : answers[k] === q.a ? ', correct' : ', incorrect'}`} />)}
    </ol>
  )
  if (done) {
    const pct = score / data.length
    const msg = score === data.length ? 'Excellent. You know your system well.' : score >= 4 ? 'Good result. A couple of details to brush up on.' : 'A good start. Our explainers cover every answer.'
    const C = 2 * Math.PI * 52
    return (
      <div className="quiz quiz-end" id="quiz" role="status">
        <div className="quiz-head"><span className="quiz-badge">Result</span><Dots /></div>
        <div className="quiz-result">
          <svg className="score-ring" viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="52" className="track" />
            <circle cx="60" cy="60" r="52" className="fill" style={{ strokeDasharray: C, strokeDashoffset: C * (1 - pct) }} />
          </svg>
          <div className="score-text"><b>{score}</b><span>out of {data.length}</span></div>
        </div>
        <h3>{msg}</h3>
        <div className="quiz-actions">
          <button className="btn" type="button" onClick={restart}>Try again</button>
          <button className="btn btn--ghost" type="button" onClick={() => copyText(`I scored ${score}/${data.length} on ${name}. Try it: ${window.location.origin}${import.meta.env.BASE_URL}${shareTo.replace(/^\//, '')}`, 'Result copied, paste it anywhere')}>Share my score</button>
          {more && <Link className="btn btn--ghost" to={more.to}>{more.label}</Link>}
        </div>
      </div>
    )
  }
  return (
    <div className="quiz" id="quiz">
      <div className="quiz-head">
        <span className="quiz-badge">Question {i + 1}<span>/{data.length}</span></span>
        <Dots />
      </div>
      <div className="quiz-progress" role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={data.length} aria-valuenow={answers.filter((a) => a != null).length}><i style={{ width: `${(answers.filter((a) => a != null).length / data.length) * 100}%` }} /></div>
      <h3 id="quiz-q" key={i} className="quiz-q">{cur.q}</h3>
      <div className="quiz-opts" role="group" aria-labelledby="quiz-q">
        {cur.o.map((o, k) => {
          const st = picked == null ? '' : k === cur.a ? 'right' : k === picked ? 'wrong' : 'dim'
          return (
            <button key={o} type="button" onClick={() => answer(k)} disabled={picked != null} className={st} aria-pressed={picked === k}>
              <span className="key" aria-hidden="true">{st === 'right' ? '✓' : st === 'wrong' ? '✕' : 'ABCD'[k]}</span>
              <span>{o}</span>
            </button>
          )
        })}
      </div>
      <div className="quiz-foot">
        {picked != null ? (
          <div className={`quiz-explain ${picked === cur.a ? 'is-right' : 'is-wrong'}`} role="status">
            <p><b>{picked === cur.a ? 'Correct.' : 'Not quite.'}</b> {cur.e}</p>
            {cur.r && <p className="quiz-ref"><span>Reference</span> {cur.r}</p>}
            <button className="btn btn--sm" type="button" onClick={next}>{i + 1 === data.length ? 'See my score' : 'Next question'} <span className="arrow">→</span></button>
          </div>
        ) : <p className="small muted quiz-hint">Choose an answer. Tip: press A–D on your keyboard.</p>}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   5. "Am I ready to stand?" self-check (answers never leave the device)
   ───────────────────────────────────────────────────────────── */
const READY = [
  ['I can name the three issues that matter most to people in my ward', 'Spend time listening: ward meetings, user groups and market days.'],
  ['I understand how nomination, deposits and the Election Commission timetable work', 'Read the Election Commission directives for your level before you commit.'],
  ['I know the Code of Conduct and the spending limits for my post', 'Our cohorts cover compliance in plain language.'],
  ['I can explain three concrete proposals in a minute each', 'Practise short, specific proposals people can hold you to.'],
  ['I have read my local government’s current budget and plan', 'Budgets are public: ask your municipal office for the current year’s copy.'],
  ['I have at least five committed volunteers', 'Start with people who already trust you; give each a clear role.'],
  ['I have a lawful plan to fund my campaign', 'Keep records of every rupee from day one.'],
  ['I know who I would talk to in the community before deciding', 'Speak with community groups, youth and women’s networks early.']
]
export function Readiness() {
  const [on, setOn] = useState(() => READY.map(() => false))
  const n = on.filter(Boolean).length
  const pct = Math.round((n / READY.length) * 100)
  const band = n >= 7 ? ['Well prepared', 'You have the foundations. Professional strategy can help you compete within the law.', '/contact/?topic=campaign', 'Talk about campaign support']
    : n >= 4 ? ['Getting ready', 'You are on your way. A structured cohort fills the gaps quickly.', '/contact/?topic=cohort', 'Register for a cohort']
    : ['Early stage', 'Start with the basics: listen, learn the rules and build a small team.', '/nepal-local-election-2027/', 'Read the 2027 guide']
  const gaps = READY.filter((_, k) => !on[k]).slice(0, 3)
  return (
    <div className="ready">
      <div className="ready-list" role="group" aria-label="Readiness statements">
        {READY.map(([t], k) => (
          <label key={t} className={`ready-item ${on[k] ? 'on' : ''}`}>
            <input type="checkbox" checked={on[k]} onChange={() => setOn(on.map((x, j) => (j === k ? !x : x)))} />
            <span>{t}</span>
          </label>
        ))}
      </div>
      <aside className="ready-result" aria-live="polite">
        <span className="small">Your readiness</span>
        <b className="ready-pct">{pct}%</b>
        <div className="quiz-bar"><span style={{ width: `${pct}%` }} /></div>
        <h3>{band[0]}</h3>
        <p>{band[1]}</p>
        {gaps.length > 0 && <><p className="small" style={{ marginBottom: '.4rem' }}><b>Next steps</b></p><ul className="checklist small">{gaps.map(([, tip]) => <li key={tip}>{tip}</li>)}</ul></>}
        <Link className="btn btn--light" to={band[2]} style={{ marginTop: '1rem' }}>{band[3]} <Arrow /></Link>
        <p className="small" style={{ marginTop: '.9rem', marginBottom: 0, opacity: .8 }}>Your answers stay on this device. Nothing is sent.</p>
      </aside>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   6. Share bar
   ───────────────────────────────────────────────────────────── */
export function ShareBar({ title }) {
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const t = encodeURIComponent(title || document.title)
  const u = encodeURIComponent(url)
  const native = typeof navigator !== 'undefined' && navigator.share
  return (
    <div className="share" aria-label="Share this page">
      <span className="small muted">Share</span>
      {native && <button type="button" className="share-btn" onClick={() => navigator.share({ title: title || document.title, url }).catch(() => {})}>Share…</button>}
      <button type="button" className="share-btn" onClick={() => copyText(url, 'Link copied')}>Copy link</button>
      <a className="share-btn" href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a className="share-btn" href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer">Facebook</a>
      <a className="share-btn" href={`https://twitter.com/intent/tweet?text=${t}&url=${u}`} target="_blank" rel="noopener noreferrer">X</a>
      <a className="share-btn" href={`mailto:?subject=${t}&body=${u}`}>Email</a>
    </div>
  )
}
