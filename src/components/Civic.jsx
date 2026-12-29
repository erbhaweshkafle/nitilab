import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { PlaceSearch, usePlaceData } from './Interactive'
import { PartyChip } from './UI'
import { Arrow } from './Icons'
import { TYPES } from './Lab'
import { party } from '../lib/parties'
import { fmt } from '../lib/hooks'
import { copyText, toast } from '../lib/toast'
import { submitForm, FORM_ENDPOINT } from '../lib/submit'
import FORMS from '../data/forms.json'

const DISTRICTS = FORMS.pulse?.fields.find((f) => f.name === 'district')?.options || []

/* ─────────────────────────────────────────────────────────────
   Shared: a 1080×1350 share card for stories and WhatsApp
   ───────────────────────────────────────────────────────────── */
async function downloadCard({ kicker, title, line, bars = [], big, file }) {
  try { await document.fonts.ready } catch { /* older browsers */ }
  const W = 1080, H = 1350
  const c = document.createElement('canvas'); c.width = W; c.height = H
  const x = c.getContext('2d')
  x.fillStyle = '#182638'; x.fillRect(0, 0, W, H)
  x.strokeStyle = 'rgba(255,255,255,.05)'; x.lineWidth = 2
  for (let i = 0; i < W; i += 54) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke() }
  for (let j = 0; j < H; j += 54) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke() }
  const rr = (px, py, w, h, r, col) => { x.fillStyle = col; x.beginPath(); x.roundRect(px, py, w, h, r); x.fill() }
  rr(90, 90, 46, 118, 8, '#1d4ed8'); rr(150, 90, 46, 52, 8, '#dc2626'); rr(150, 156, 46, 52, 8, '#ffffff')
  x.fillStyle = '#fff'; x.font = '800 40px Inter, sans-serif'; x.fillText('NITILAB', 222, 166)
  x.fillStyle = '#fca5a5'; x.font = '750 34px Inter, sans-serif'; x.fillText(kicker.toUpperCase(), 90, 320)
  let y = 330
  if (big) { x.fillStyle = '#fff'; x.font = '900 220px Inter, sans-serif'; x.fillText(big, 80, 540); y = 560 }
  x.fillStyle = '#fff'; x.font = '800 76px Inter, sans-serif'
  const wrap = (text, font, maxW, lh, color) => {
    x.font = font; x.fillStyle = color
    const words = text.split(' '); let lineTxt = ''
    for (const w of words) {
      const test = lineTxt ? `${lineTxt} ${w}` : w
      if (x.measureText(test).width > maxW && lineTxt) { y += lh; x.fillText(lineTxt, 90, y); lineTxt = w } else lineTxt = test
    }
    if (lineTxt) { y += lh; x.fillText(lineTxt, 90, y) }
  }
  wrap(title, '800 72px Inter, sans-serif', 900, 84, '#fff')
  if (line) { y += 20; wrap(line, '500 38px Inter, sans-serif', 900, 50, '#c9d5fb') }
  y += 50
  bars.slice(0, 6).forEach((b) => {
    x.fillStyle = '#fff'; x.font = '650 32px Inter, sans-serif'; x.fillText(b.label, 90, y + 28)
    rr(470, y + 4, 510, 30, 15, 'rgba(255,255,255,.12)')
    rr(470, y + 4, Math.max(30, 510 * b.value), 30, 15, b.value >= 0.6 ? '#22c55e' : b.value >= 0.4 ? '#f59e0b' : '#dc2626')
    y += 66
  })
  const site = `${window.location.host}${import.meta.env.BASE_URL}lab`.replace(/\/$/, '')
  x.fillStyle = '#fff'; x.font = '700 34px Inter, sans-serif'; x.fillText(`Free civic tools → ${site}`, 90, 1285)
  c.toBlob((blob) => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file; a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
    toast('Card downloaded')
  })
}

function shareText(text) {
  const url = window.location.href
  if (navigator.share) navigator.share({ text, url }).catch(() => {})
  else copyText(`${text} ${url}`, 'Copied. Paste it anywhere.')
}

/** Anonymous "citizen pulse": no names or contact details, one short record for NiTi_LAB research. */
function PulseButton({ data, label = 'Add my answers to the NiTi citizen pulse' }) {
  const [district, setDistrict] = useState('')
  const [state, setState] = useState(null)
  const started = useRef(Date.now())
  if (!FORM_ENDPOINT) return null
  if (state?.done) return <p className="pulse-done">Thank you. Your answers are counted anonymously. We publish what Nepal says in our Insights.</p>
  const send = async () => {
    setState({ sending: true })
    const r = await submitForm('pulse', { ...data, district }, { startedAt: started.current })
    setState(r.ok ? { done: true } : { err: r.message })
  }
  return (
    <div className="pulse">
      <div>
        <b>{label}</b>
        <p>Anonymous. No name, phone or email. It helps us show leaders what citizens actually want.</p>
      </div>
      <div className="pulse-row">
        <select value={district} onChange={(e) => setDistrict(e.target.value)} aria-label="Your district (optional)">
          <option value="">District (optional)</option>
          {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
        </select>
        <button type="button" className="btn btn--sm" onClick={send} disabled={state?.sending}>{state?.sending ? 'Sending…' : 'Add my voice'}</button>
      </div>
      {state?.err && <p className="help-err" role="alert">{state.err}</p>}
    </div>
  )
}

/* ═════════════════════════════════════════════════════════════
   1. What does my ward need?  Issues → questions to ask candidates
   ═════════════════════════════════════════════════════════════ */
export const ISSUES = [
  { id: 'water', label: 'Drinking water', t: 'builder', q: ['Which toles will get a regular water supply first, and by when?', 'How much of next year’s budget will go to water, and where will you publish it?'] },
  { id: 'roads', label: 'Local roads', t: 'builder', q: ['Which road will you finish first, and how will we know it was built properly?', 'Will you publish every road contract and its cost?'] },
  { id: 'jobs', label: 'Jobs and income', t: 'analyst', q: ['What will you do in your first year to create local jobs?', 'How will you help people who want to earn here instead of going abroad?'] },
  { id: 'health', label: 'Health post', t: 'fixer', q: ['Will our health post have staff and medicine every working day?', 'What will you do for pregnant women and elderly people in our ward?'] },
  { id: 'schools', label: 'Schools', t: 'analyst', q: ['How will you improve learning in our community schools?', 'Will you publish each school’s budget and number of teachers?'] },
  { id: 'honesty', label: 'Honesty and transparency', t: 'reformer', q: ['Will you publish your assets and every ward decision online?', 'If someone reports misuse of funds, what exactly will you do?'] },
  { id: 'youth', label: 'Youth and migration', t: 'reformer', q: ['What would make young people in this ward want to stay?', 'Will young people get a seat in your planning meetings?'] },
  { id: 'inclusion', label: 'Women and inclusion', t: 'fixer', q: ['How will women, Dalit and marginalised families be part of decisions?', 'What will you do to make our streets safer for women and girls?'] },
  { id: 'farming', label: 'Farming and markets', t: 'builder', q: ['How will you help farmers get seeds, fertiliser and fair prices on time?', 'Will you build or fix a local market or collection centre?'] },
  { id: 'waste', label: 'Waste and sanitation', t: 'fixer', q: ['When will waste collection reach every tole?', 'Where will the waste go, and who will check it?'] },
  { id: 'disaster', label: 'Floods and landslides', t: 'analyst', q: ['Does our ward have a disaster plan, and will you share it with us?', 'How fast will relief reach families after a disaster?'] },
  { id: 'service', label: 'Ward office service', t: 'fixer', q: ['How many days should a recommendation letter from the ward office take?', 'Will you hold a public hearing at least twice a year?'] }
]
const TRAITS = [
  { id: 'honest', label: 'Honest, even when it costs them', t: 'reformer' },
  { id: 'delivers', label: 'Gets things built', t: 'builder' },
  { id: 'reachable', label: 'Easy to reach when I need them', t: 'fixer' },
  { id: 'voice', label: 'Speaks up for people like me', t: 'voice' },
  { id: 'smart', label: 'Plans carefully with facts', t: 'analyst' }
]

function needsResult(ids, trait) {
  const score = { builder: 0, voice: 0, fixer: 0, reformer: 0, analyst: 0 }
  ids.forEach((id) => { const i = ISSUES.find((x) => x.id === id); if (i) score[i.t] += 1 })
  const tr = TRAITS.find((x) => x.id === trait); if (tr) score[tr.t] += 2
  return Object.entries(score).sort((a, b) => b[1] - a[1])[0][0]
}

export function WardNeeds({ compact }) {
  const [params, setParams] = useSearchParams()
  const nav = useNavigate()
  const fromUrl = (params.get('i') || '').split(',').filter((id) => ISSUES.some((x) => x.id === id)).slice(0, 3)
  const traitUrl = TRAITS.some((t) => t.id === params.get('t')) ? params.get('t') : ''
  const [picked, setPicked] = useState(fromUrl)
  const [step, setStep] = useState(fromUrl.length ? 2 : 1)
  const [err, setErr] = useState('')
  const showResult = !compact && fromUrl.length > 0 && traitUrl

  const toggle = (id) => {
    setErr('')
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= 3 ? p : [...p, id]))
  }
  const next = () => {
    if (!picked.length) return setErr('Pick at least one issue.')
    if (compact) return nav(`/lab/ward-needs/?i=${picked.join(',')}`)
    setStep(2)
  }
  const chooseTrait = (t) => setParams({ i: picked.join(','), t }, { replace: true })

  if (showResult) return <NeedsResult ids={fromUrl} trait={traitUrl} onRestart={() => { setPicked([]); setStep(1); setParams({}, { replace: true }) }} />

  return (
    <div className={`ctype civic ${compact ? 'ctype--compact' : ''}`}>
      <div className="ctype-top">
        <span className="ctype-kicker">My ward, my questions</span>
        <span className="ctype-count">{step}<small>/2</small></span>
      </div>
      <div className="ctype-dots" aria-hidden="true"><i className={step > 1 ? 'done' : 'now'} /><i className={step === 2 ? 'now' : ''} /></div>
      {step === 1 ? (
        <>
          <h3 className="ctype-q">What should your ward fix first? <span className="muted">Pick up to 3.</span></h3>
          <div className="issue-grid">
            {ISSUES.map((i, k) => (
              <button key={i.id} type="button" className="issue" aria-pressed={picked.includes(i.id)} onClick={() => toggle(i.id)} style={{ '--d': `${k * 25}ms` }}>
                {picked.includes(i.id) && <span className="issue-n">{picked.indexOf(i.id) + 1}</span>}{i.label}
              </button>
            ))}
          </div>
          {err && <p className="planner-err" role="alert">{err}</p>}
          <div className="ctype-foot ctype-foot--btn">
            <span>{picked.length}/3 chosen · free · anonymous</span>
            <button type="button" className="btn btn--sm" onClick={next}>Continue <Arrow /></button>
          </div>
        </>
      ) : (
        <>
          <h3 className="ctype-q">What matters most in a leader?</h3>
          <div className="ctype-opts">
            {TRAITS.map((t, k) => (
              <button key={t.id} type="button" className="ctype-opt" onClick={() => chooseTrait(t.id)} style={{ '--d': `${k * 40}ms` }}>
                <span className="ctype-key" aria-hidden="true">{'ABCDE'[k]}</span>{t.label}
              </button>
            ))}
          </div>
          <div className="ctype-foot"><button type="button" className="link-btn" onClick={() => setStep(1)}>← Back</button><span>One tap to see your questions</span></div>
        </>
      )}
    </div>
  )
}

function NeedsResult({ ids, trait, onRestart }) {
  const issues = ids.map((id) => ISSUES.find((x) => x.id === id))
  const key = needsResult(ids, trait)
  const type = TYPES[key]
  const who = { builder: 'someone who gets things built', voice: 'someone who speaks up for people like you', fixer: 'someone you can reach when you need them', reformer: 'someone ready to change how things work', analyst: 'someone who plans carefully with facts' }[key]
  const questions = issues.flatMap((i) => i.q)
  const text = `Questions I will ask every candidate in my ward:\n${questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}`
  return (
    <div className="tres">
      <div className="tres-hero" style={{ '--tc': '#182638' }}>
        <div>
          <span className="tres-kicker">Your ward’s priorities</span>
          <h2 className="needs-h">Your {questions.length} questions are ready.</h2>
          <p className="tres-line">Your ward needs <b>{type.name}</b>: {who}. Ask every candidate these questions and judge them on the answers.</p>
          <div className="btn-row">
            <button type="button" className="btn btn--light" onClick={() => copyText(text, 'Questions copied')}>Copy my questions</button>
            <a className="btn btn--ghost-light" href={`https://wa.me/?text=${encodeURIComponent(`${text}\n\nMake your own: ${window.location.href}`)}`} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
          </div>
        </div>
        <ol className="needs-mini">{issues.map((i, k) => <li key={i.id}><span>{k + 1}</span>{i.label}</li>)}</ol>
      </div>

      <h3 className="tres-sub">{questions.length} questions to ask every candidate</h3>
      <ol className="qlist">
        {questions.map((q, i) => <li key={q}><span className="qn">{String(i + 1).padStart(2, '0')}</span><p>{q}</p></li>)}
      </ol>
      <p className="small muted">Ask them at the door, at a town hall or in the comments. A good candidate answers with a place, a number and a date.</p>

      <PulseButton data={{ kind: 'Ward priorities', issues: issues.map((i) => i.label), trait: TRAITS.find((t) => t.id === trait)?.label || '' }} />

      <div className="tres-grid">
        <Link className="next-card" to="/lab/report-card/"><b>Rate your local government</b><span>Give your ward office a report card →</span></Link>
        <Link className="next-card" to="/?tool=find#tools"><b>Who represents you now?</b><span>See your mayor or chair and MPs →</span></Link>
      </div>
      <div className="tres-cta"><p className="small muted">Want to know what local governments are responsible for? <Link to="/local-government-nepal/">Read our guide</Link>.</p><button type="button" className="btn btn--ghost btn--sm" onClick={onRestart}>Start again</button></div>
    </div>
  )
}

/* ═════════════════════════════════════════════════════════════
   2. Did your vote count?  How close was your area in 2022
   ═════════════════════════════════════════════════════════════ */
export function VoteCount() {
  const [data, load] = usePlaceData()
  useEffect(() => { load() }, [])
  const [sel, setSel] = useState(null)
  const fed = sel && data ? data.fed2026.rows.filter((r) => r.d === sel.d) : []
  const isRural = sel?.k.includes('Rural')
  const pct = sel ? (sel.c.m / sel.c.t) * 100 : 0
  const oneIn = sel && sel.c.m ? Math.max(1, Math.round(sel.c.t / sel.c.m)) : 0
  const closest = fed.length ? fed.reduce((a, b) => ((a.m / a.t) < (b.m / b.t) ? a : b)) : null
  return (
    <div className="vc">
      <div className="lab-in vc-in"><PlaceSearch label="Where do you vote?" onChoose={setSel} /></div>
      {sel ? (
        <div className="vc-out" key={sel.l + sel.d} aria-live="polite">
          <div className="vc-hero">
            <span className="tres-kicker">{sel.l} {sel.k}, 2022</span>
            <p className="vc-lead">Your {isRural ? 'chair' : 'mayor'} won by</p>
            <b className="vc-big">{fmt(sel.c.m)}</b>
            <p className="vc-lead">votes, out of {fmt(sel.c.t)} cast.</p>
            <p className="vc-punch">{oneIn > 1 ? <>About <b>1 vote in {fmt(oneIn)}</b> decided who runs your {isRural ? 'rural municipality' : 'city'}.</> : 'Almost every vote counted.'}</p>
            <div className="btn-row">
              <button type="button" className="btn btn--light" onClick={() => shareText(`In 2022, ${sel.l}'s ${isRural ? 'chair' : 'mayor'} won by just ${fmt(sel.c.m)} votes. Every vote counts. Check your area:`)}>Share this</button>
              <button type="button" className="btn btn--ghost-light" onClick={() => downloadCard({ kicker: `${sel.l}, 2022`, big: fmt(sel.c.m), title: `votes decided who leads ${sel.l}.`, line: `Out of ${fmt(sel.c.t)} cast. Every vote counts.`, file: `nitilab-${sel.l.toLowerCase().replace(/\s+/g, '-')}.png` })}>Download card</button>
            </div>
          </div>
          <div className="vc-grid">
            <div className="tres-box">
              <h3>Who won</h3>
              <p><b>{sel.c.n}</b> <PartyChip code={sel.c.p} label={party(sel.c.p).short} /><br /><span className="small muted">{isRural ? 'Chair' : 'Mayor'} · {pct.toFixed(1)}% margin</span></p>
              <p><b>{sel.x.n}</b> <PartyChip code={sel.x.p} label={party(sel.x.p).short} /><br /><span className="small muted">{isRural ? 'Vice-chair' : 'Deputy mayor'} · won by {fmt(sel.x.m)}</span></p>
            </div>
            <div className="tres-box">
              <h3>House 2026 in {sel.d}</h3>
              {closest && <p className="small">Closest seat: <b>{closest.c}</b>, won by <b>{fmt(closest.m)}</b> votes.</p>}
              <ul className="brief-fed">{fed.map((r) => <li key={r.c}><span>{r.c}</span><PartyChip code={r.p} label={party(r.p).short} /><span className="small muted">by {fmt(r.m)}</span></li>)}</ul>
            </div>
          </div>
          <VoteReady />
        </div>
      ) : (
        <div className="vc-empty"><b>753</b><span>local governments. Pick yours to see how close the last election was.</span></div>
      )}
    </div>
  )
}

function VoteReady() {
  return (
    <div className="voteready">
      <h3>Make sure your vote counts next time</h3>
      <ol>
        <li><b>Check your name is on the voter roll.</b> Search on the <a href="https://election.gov.np/" target="_blank" rel="noopener noreferrer">Election Commission website</a>. It also shows your polling station.</li>
        <li><b>Not registered, or moved?</b> Register or update your details at <a href="https://applyvr.election.gov.np/" target="_blank" rel="noopener noreferrer">applyvr.election.gov.np</a>, then finish at your election office.</li>
        <li><b>Know what to ask.</b> <Link to="/lab/ward-needs/">Make your list of questions for candidates</Link>.</li>
      </ol>
    </div>
  )
}

/* ═════════════════════════════════════════════════════════════
   3. Report card for your local government
   ═════════════════════════════════════════════════════════════ */
const AREAS = ['Drinking water', 'Roads', 'Health post', 'Schools', 'Ward office service', 'Honesty and openness']
const LABELS = ['', 'Very poor', 'Poor', 'Okay', 'Good', 'Very good']
const grade = (avg) => (avg >= 4.5 ? 'A' : avg >= 3.5 ? 'B' : avg >= 2.5 ? 'C' : avg >= 1.5 ? 'D' : 'E')

export function ReportCard() {
  const [place, setPlace] = useState(null)
  const [r, setR] = useState({})
  const done = AREAS.filter((a) => r[a]).length
  const avg = done ? AREAS.reduce((s, a) => s + (r[a] || 0), 0) / done : 0
  const g = grade(avg)
  const where = place ? `${place.l} ${place.k}` : 'My local government'
  const worst = done ? AREAS.filter((a) => r[a]).sort((a, b) => r[a] - r[b])[0] : null
  return (
    <div className="lab-tool rc">
      <div className="lab-in">
        <PlaceSearch label="Your municipality or rural municipality (optional)" onChoose={setPlace} />
        <span className="lab-label">Rate what you have seen in the last year</span>
        <div className="rc-list">
          {AREAS.map((a) => (
            <div className="rc-row" key={a}>
              <span>{a}</span>
              <div className="rc-stars" role="radiogroup" aria-label={a}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={r[a] === n} aria-label={`${n}: ${LABELS[n]}`} className={r[a] >= n ? 'on' : ''} onClick={() => setR((s) => ({ ...s, [a]: n }))}>{n}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="lab-out rc-out" aria-live="polite">
        <span className="tres-kicker">{where}</span>
        <div className="rc-grade">
          <b className={`g-${g}`}>{done ? g : '—'}</b>
          <div><p className="rc-avg">{done ? `${avg.toFixed(1)} out of 5` : 'Rate at least one area'}</p><p className="small muted">{done}/{AREAS.length} areas rated</p></div>
        </div>
        <ul className="rc-bars">
          {AREAS.map((a) => <li key={a}><span>{a}</span><i><b style={{ width: `${((r[a] || 0) / 5) * 100}%` }} className={r[a] >= 4 ? 'hi' : r[a] >= 3 ? 'mid' : 'lo'} /></i><em>{r[a] ? LABELS[r[a]] : '–'}</em></li>)}
        </ul>
        {done > 0 && (
          <>
            <div className="btn-row">
              <button type="button" className="btn" onClick={() => downloadCard({ kicker: 'Report card', big: g, title: where, line: `${avg.toFixed(1)} out of 5 from a citizen. How does yours score?`, bars: AREAS.filter((a) => r[a]).map((a) => ({ label: a, value: r[a] / 5 })), file: 'nitilab-report-card.png' })}>Download my card</button>
              <button type="button" className="btn btn--ghost" onClick={() => shareText(`I gave ${where} a ${g} (${avg.toFixed(1)}/5). Rate yours:`)}>Share</button>
            </div>
            {worst && r[worst] <= 2 && (
              <div className="lab-upsell"><b>Not happy with {worst.toLowerCase()}?</b> Raise it at your ward office and ask when the next public hearing is. You can also call Hello Sarkar on 1111. Then <Link to={`/lab/ward-needs/`}>turn it into questions for candidates</Link>.</div>
            )}
            <PulseButton label="Add this report card to the NiTi citizen pulse" data={{ kind: 'Report card', place: place ? `${place.l} ${place.k}, ${place.d}` : '', ratings: AREAS.filter((a) => r[a]).map((a) => `${a}: ${r[a]}`).join('; ') }} />
          </>
        )}
      </div>
    </div>
  )
}

/* Citizen-side tool list (shown before the tools for people who want to lead) */
export const CIVIC_TOOLS = [
  { slug: 'ward-needs', to: '/lab/ward-needs/', kicker: 'Citizens', title: 'What does your ward need?', blurb: 'Pick your top issues. Get the questions to ask every candidate, ready to share.', meta: '1 min', tone: 'blue', art: 'type' },
  { slug: 'vote-count', to: '/lab/vote-count/', kicker: 'Citizens', title: 'Did your vote count?', blurb: 'See how close your area’s last election was. Some were decided by a handful of votes.', meta: '753 places', tone: 'red', art: 'bars' },
  { slug: 'report-card', to: '/lab/report-card/', kicker: 'Citizens', title: 'Rate your local government', blurb: 'Give your ward office a report card on water, roads, health and honesty.', meta: '1 min', tone: 'ink', art: 'quiz' },
  { slug: 'find', to: '/?tool=find#tools', kicker: 'Citizens', title: 'Who represents you?', blurb: 'Your mayor or chair, deputy and members of parliament in seconds.', meta: 'Search', tone: 'white', art: 'find' }
]
