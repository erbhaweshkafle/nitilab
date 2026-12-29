import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { PlaceSearch } from './Interactive'
import { PartyChip, Seg } from './UI'
import { Arrow } from './Icons'
import { party } from '../lib/parties'
import { fmt, daysUntil } from '../lib/hooks'
import { copyText, toast } from '../lib/toast'

/* ═════════════════════════════════════════════════════════════
   1. What kind of leader are you?  (8 questions → 5 types)
   ═════════════════════════════════════════════════════════════ */
export const TYPES = {
  builder: {
    name: 'The Builder', ne: 'निर्माता', color: '#1d4ed8',
    line: 'You win trust with things people can touch.',
    strengths: ['A delivery record people can see', 'Practical, believable promises', 'Credibility with older voters'],
    blind: ['Assuming the work speaks for itself', 'Too little story and social media'],
    need: { prepare: 'A costed, ward-by-ward project plan', present: 'Before-and-after stories and short project videos', manage: 'A public delivery tracker voters can follow' },
    service: 'content'
  },
  voice: {
    name: 'The Voice', ne: 'आवाज', color: '#dc2626',
    line: 'People feel heard when you speak.',
    strengths: ['Stage presence and energy', 'Natural pull on social media', 'Moves undecided voters'],
    blind: ['Thin on numbers under pressure', 'Promises can run ahead of the plan'],
    need: { prepare: 'Policy briefings and debate drills on budgets', present: 'One signature message, repeated everywhere', manage: 'A team that turns attention into votes on the ground' },
    service: 'training'
  },
  fixer: {
    name: 'The Fixer', ne: 'समाधानकर्ता', color: '#0f7a4d',
    line: 'You are the one people call.',
    strengths: ['Deep relationships in every tole', 'Door-to-door stamina', 'Fierce loyalty'],
    blind: ['Invisible online', 'Younger voters do not know you yet'],
    need: { prepare: 'A contact map of every household you have helped', present: 'Social pages that show the help you already give', manage: 'A volunteer system so you are not doing everything yourself' },
    service: 'social'
  },
  reformer: {
    name: 'The Reformer', ne: 'सुधारक', color: '#7c3aed',
    line: 'You want to change how things work.',
    strengths: ['A clear reason to run', 'Youth and first-time-voter appeal', 'Energy that spreads online'],
    blind: ['Weak ground organisation', 'Easy to paint as inexperienced'],
    need: { prepare: 'A specific, credible reform plan', present: 'Proof you can deliver, not only criticism', manage: 'Structure: booth agents, volunteers and a daily rhythm' },
    service: 'field'
  },
  analyst: {
    name: 'The Strategist', ne: 'रणनीतिकार', color: '#182638',
    line: 'You decide with data.',
    strengths: ['Policy depth', 'Planning and discipline', 'Credibility with professionals'],
    blind: ['Can sound cold on stage', 'Struggles to simplify'],
    need: { prepare: 'Three human stories behind your plan', present: 'Speech coaching for warmth and simplicity', manage: 'Data-led targeting, booth by booth' },
    service: 'data'
  }
}
const ORDER = ['builder', 'voice', 'fixer', 'reformer', 'analyst']

const QS = [
  { q: 'A neighbour stops you on the street with a complaint. You…', a: [
    ['Fix it this week and send them a photo when it is done', 'builder'], ['Call the ward office right there and walk them through it', 'fixer'],
    ['Check how many other households have the same problem', 'analyst'], ['Listen, then tell their story so others feel heard', 'voice'],
    ['Ask why the system keeps failing people like them', 'reformer']] },
  { q: 'Your campaign poster should say…', a: [
    ['“Time for something new.”', 'reformer'], ['“Roads, water, jobs. Delivered.”', 'builder'], ['“Your voice, in the room.”', 'voice'],
    ['“A plan, with numbers.”', 'analyst'], ['“Always one call away.”', 'fixer']] },
  { q: 'On social media you are most likely to post…', a: [
    ['A passionate video, straight to camera', 'voice'], ['A chart that explains the budget', 'analyst'], ['A thank-you to someone you helped', 'fixer'],
    ['Progress photos from a project site', 'builder'], ['A thread calling out a problem', 'reformer']] },
  { q: 'In a debate, the question you dread is…', a: [
    ['“What exactly will that cost?”', 'voice'], ['“Why should anyone trust a newcomer?”', 'reformer'], ['“Can you say that more simply?”', 'analyst'],
    ['“Why have we never seen you online?”', 'fixer'], ['“Projects are nice, but what is your vision?”', 'builder']] },
  { q: 'Your core team is mostly…', a: [
    ['Family, neighbours and old friends', 'fixer'], ['Young volunteers and content creators', 'voice'], ['Professionals and subject experts', 'analyst'],
    ['Activists and first-time voters', 'reformer'], ['People who get things built', 'builder']] },
  { q: 'A free Saturday before the vote. You spend it…', a: [
    ['Studying booth results and planning routes', 'analyst'], ['Visiting a project site with the press', 'builder'], ['At a youth town hall', 'reformer'],
    ['Knocking on doors from 7 am', 'fixer'], ['Going live to thousands', 'voice']] },
  { q: 'The number you check every morning is…', a: [
    ['Views and new followers', 'voice'], ['Households met so far', 'fixer'], ['Projects finished on time', 'builder'],
    ['New voters signed up', 'reformer'], ['Our margin in each booth', 'analyst']] },
  { q: 'In five years you want people to say…', a: [
    ['“They changed how things work here.”', 'reformer'], ['“They made smart decisions.”', 'analyst'], ['“They built it.”', 'builder'],
    ['“They were always there for us.”', 'fixer'], ['“They spoke for us.”', 'voice']] }
]

const scoreOf = (answers) => ORDER.map((t) => answers.filter((a) => a === t).length)
const topOf = (scores) => ORDER[scores.indexOf(Math.max(...scores))]

function drawCard(typeKey, scores) {
  const t = TYPES[typeKey]
  const W = 1080, H = 1350
  const c = document.createElement('canvas'); c.width = W; c.height = H
  const x = c.getContext('2d')
  x.fillStyle = '#182638'; x.fillRect(0, 0, W, H)
  // grid paper
  x.strokeStyle = 'rgba(255,255,255,.05)'; x.lineWidth = 2
  for (let i = 0; i < W; i += 54) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke() }
  for (let j = 0; j < H; j += 54) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke() }
  const rr = (px, py, w, h, r, col) => { x.fillStyle = col; x.beginPath(); x.roundRect(px, py, w, h, r); x.fill() }
  rr(90, 90, 46, 118, 8, '#1d4ed8'); rr(150, 90, 46, 52, 8, '#dc2626'); rr(150, 156, 46, 52, 8, '#ffffff')
  x.fillStyle = '#fff'; x.font = '800 40px Inter, sans-serif'; x.fillText('NITILAB', 222, 166)
  x.fillStyle = '#fca5a5'; x.font = '750 34px Inter, sans-serif'; x.fillText('WHAT KIND OF LEADER AM I?', 90, 330)
  x.fillStyle = '#fff'; x.font = '800 128px Inter, sans-serif'
  t.name.split(' ').forEach((w, i) => x.fillText(w, 84, 470 + i * 130))
  x.fillStyle = '#c9d5fb'; x.font = '500 42px Inter, sans-serif'; x.fillText(t.line, 90, 780)
  const total = scores.reduce((a, b) => a + b, 0) || 1
  ORDER.forEach((k, i) => {
    const y = 850 + i * 72
    x.fillStyle = k === typeKey ? '#fff' : '#94a3b8'; x.font = `${k === typeKey ? 800 : 600} 32px Inter, sans-serif`; x.fillText(TYPES[k].name, 90, y + 30)
    rr(420, y + 6, 560, 30, 15, 'rgba(255,255,255,.1)')
    rr(420, y + 6, Math.max(30, 560 * scores[i] / total), 30, 15, k === typeKey ? '#dc2626' : '#3b5bdb')
  })
  const site = `${window.location.host}${import.meta.env.BASE_URL}lab`.replace(/\/$/, '')
  x.fillStyle = '#fff'; x.font = '700 34px Inter, sans-serif'; x.fillText(`Find your type → ${site}`, 90, 1285)
  return c
}

export function CandidateType({ compact }) {
  const [params, setParams] = useSearchParams()
  const nav = useNavigate()
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState([])
  const [picked, setPicked] = useState(null)
  const shared = params.get('r')
  const sharedScores = (params.get('s') || '').split('-').map(Number)
  const result = !compact && TYPES[shared] && sharedScores.length === 5 && sharedScores.every((n) => !Number.isNaN(n)) ? { top: shared, scores: sharedScores } : null

  const pick = (t, k) => {
    if (picked !== null) return
    setPicked(k)
    setTimeout(() => {
      const next = [...answers, t]
      setPicked(null)
      if (next.length < QS.length) { setAnswers(next); setI(i + 1); return }
      const scores = scoreOf(next), top = topOf(scores)
      try { localStorage.setItem('nl_type', top) } catch { /* private mode */ }
      const qs = `?r=${top}&s=${scores.join('-')}`
      if (compact) nav(`/lab/candidate-type/${qs}`)
      else { setParams({ r: top, s: scores.join('-') }, { replace: true }); setAnswers([]); setI(0); window.scrollTo({ top: 0, behavior: 'smooth' }) }
    }, 260)
  }
  const restart = () => { setAnswers([]); setI(0); setParams({}, { replace: true }) }

  if (result) return <TypeResult {...result} onRestart={restart} />
  const q = QS[i]
  return (
    <div className={`ctype ${compact ? 'ctype--compact' : ''}`}>
      <div className="ctype-top">
        <span className="ctype-kicker">Leader type test</span>
        <span className="ctype-count">{i + 1}<small>/{QS.length}</small></span>
      </div>
      <div className="ctype-dots" aria-hidden="true">{QS.map((_, k) => <i key={k} className={k < i ? 'done' : k === i ? 'now' : ''} />)}</div>
      <h3 className="ctype-q" key={`q${i}`}>{q.q}</h3>
      <div className="ctype-opts" key={`o${i}`}>
        {q.a.map(([label, t], k) => (
          <button key={label} type="button" className={`ctype-opt ${picked === k ? 'on' : ''}`} onClick={() => pick(t, k)} style={{ '--d': `${k * 40}ms` }}>
            <span className="ctype-key" aria-hidden="true">{'ABCDE'[k]}</span>{label}
          </button>
        ))}
      </div>
      <div className="ctype-foot">
        {i > 0 ? <button type="button" className="link-btn" onClick={() => { setI(i - 1); setAnswers(answers.slice(0, -1)) }}>← Back</button> : <span>2 minutes · free · no sign-up</span>}
        <span>No right answers</span>
      </div>
    </div>
  )
}

function TypeResult({ top, scores, onRestart }) {
  const t = TYPES[top]
  const total = scores.reduce((a, b) => a + b, 0) || 1
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const download = async () => {
    try { await document.fonts.ready } catch { /* older browsers */ }
    drawCard(top, scores).toBlob((b) => {
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `nitilab-${top}.png`; a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 2000)
      toast('Card downloaded. Share it on your story!')
    })
  }
  const share = async () => {
    const text = `I am ${t.name}: ${t.line} What kind of leader are you?`
    if (navigator.share) { try { await navigator.share({ title: 'NiTi_LAB leader type', text, url }) } catch { /* cancelled */ } }
    else copyText(`${text} ${url}`, 'Link copied')
  }
  return (
    <div className="tres" style={{ '--tc': t.color }}>
      <div className="tres-hero">
        <div>
          <span className="tres-kicker">Your leader type</span>
          <h2>{t.name}</h2>
          <p className="tres-ne" lang="ne">{t.ne}</p>
          <p className="tres-line">{t.line}</p>
          <div className="btn-row">
            <button type="button" className="btn btn--light" onClick={download}>Download my card</button>
            <button type="button" className="btn btn--ghost-light" onClick={share}>Share</button>
          </div>
        </div>
        <ul className="tres-bars" aria-label="Your mix">
          {ORDER.map((k, i) => (
            <li key={k} className={k === top ? 'top' : ''}><span>{TYPES[k].name}</span><i><b style={{ width: `${(scores[i] / total) * 100}%` }} /></i><em>{Math.round((scores[i] / total) * 100)}%</em></li>
          ))}
        </ul>
      </div>
      <div className="tres-grid">
        <div className="tres-box"><h3>Your strengths</h3><ul className="checklist">{t.strengths.map((s) => <li key={s}>{s}</li>)}</ul></div>
        <div className="tres-box tres-box--warn"><h3>Watch out for</h3><ul className="xlist">{t.blind.map((s) => <li key={s}>{s}</li>)}</ul></div>
      </div>
      <h3 className="tres-sub">What a {t.name.replace('The ', '')} needs from a campaign</h3>
      <div className="ppm">
        {[['Prepare', t.need.prepare], ['Present', t.need.present], ['Manage', t.need.manage]].map(([k, v], i) => (
          <div className="ppm-item" key={k}><span className="ppm-n">0{i + 1}</span><b>{k}</b><p>{v}</p></div>
        ))}
      </div>
      <div className="tres-cta">
        <p><b>Want this built for you?</b> We prepare, present and manage candidates like you.</p>
        <div className="btn-row">
          <Link className="btn btn--crimson" to={`/contact/?topic=proposal&role=The%20candidate&services=${t.service},strategy&message=${encodeURIComponent(`My leader type: ${t.name}.`)}`}>Talk to us <Arrow /></Link>
          <button type="button" className="btn btn--ghost" onClick={onRestart}>Take it again</button>
        </div>
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════════════════════
   2. Algorithm check for a social post
   ═════════════════════════════════════════════════════════════ */
const PLAT = {
  facebook: { label: 'Facebook', len: [40, 250], tags: [0, 2], cut: 140, linkHurts: true },
  instagram: { label: 'Instagram', len: [50, 300], tags: [3, 5], cut: 125, linkHurts: true },
  tiktok: { label: 'TikTok', len: [20, 150], tags: [3, 5], cut: 80, video: true },
  youtube: { label: 'YouTube Shorts', len: [20, 100], tags: [1, 3], cut: 70, video: true },
  x: { label: 'X', len: [30, 250], max: 280, tags: [0, 2], cut: 280, linkHurts: true }
}
const FORMATS = [{ id: 'text', label: 'Text only' }, { id: 'photo', label: 'Photo' }, { id: 'video', label: 'Video' }, { id: 'link', label: 'Link' }]
const CTA_RE = /(comment|share|tell us|tell me|what do you think|which|join|vote|sign up|watch|कमेन्ट|सेयर|भन्नुहोस्|लेख्नुहोस्|जोडिनुहोस्|हेर्नुहोस्)/i
const HOOK_RE = /(\?|!|\d|[०-९]|^you\b|^your\b|^why\b|^how\b|^what\b|तपाईं|किन|कसरी|के )/i

export function analysePost(text, platKey, format, face, subs) {
  const p = PLAT[platKey]
  const t = text.trim()
  const first = t.split('\n')[0] || ''
  const words = t.split(/\s+/).filter(Boolean)
  const sentences = t.split(/[.!?।\n]+/).map((s) => s.trim()).filter(Boolean)
  const avg = sentences.length ? words.length / sentences.length : 0
  const tags = (t.match(/#[\p{L}\p{N}_]+/gu) || []).length
  const hasLink = /https?:\/\/|www\./i.test(t)
  const latin = t.match(/\b[A-Za-z]{3,}\b/g) || []
  const caps = latin.filter((w) => w === w.toUpperCase()).length
  const emoji = (t.match(/\p{Extended_Pictographic}/gu) || []).length
  const isVideo = format === 'video'
  const C = []
  const add = (id, label, w, status, tip) => C.push({ id, label, w, status, tip })

  add('hook', 'Hook in the first line', 20,
    !first ? 'bad' : first.length > p.cut ? 'bad' : HOOK_RE.test(first) ? 'good' : 'warn',
    !first ? 'Start with one strong line.' : first.length > p.cut ? `Your first line is ${first.length} characters; ${p.label} cuts it at about ${p.cut}. Put the point first.` : HOOK_RE.test(first) ? 'Good: the first line gives people a reason to stop scrolling.' : 'Open with a question, a number or a direct “you” line.')
  const L = t.length
  add('length', 'Length for ' + p.label, 15,
    p.max && L > p.max ? 'bad' : L >= p.len[0] && L <= p.len[1] ? 'good' : L < p.len[0] / 2 || L > p.len[1] * 2 ? 'bad' : 'warn',
    p.max && L > p.max ? `Over the ${p.max}-character limit.` : `${L} characters. A good range here is ${p.len[0]}–${p.len[1]}.`)
  add('talk', 'Invites a reply', 15, /\?/.test(t) || CTA_RE.test(t) ? 'good' : 'warn',
    /\?/.test(t) || CTA_RE.test(t) ? 'Good: comments and shares are strong reach signals.' : 'End with a question or ask people to comment or share.')
  const fmtOk = p.video ? (isVideo ? 'good' : 'bad') : platKey === 'x' ? 'good' : isVideo || format === 'photo' ? 'good' : 'warn'
  add('format', 'Format fits the platform', 15, fmtOk,
    p.video && !isVideo ? `${p.label} is a video platform. Post a short vertical video.` : fmtOk === 'good' ? 'Good: native video and photos usually travel further than plain text or links.' : 'Add a photo or a short native video.')
  add('tags', 'Hashtags', 10, tags >= p.tags[0] && tags <= p.tags[1] ? 'good' : tags > p.tags[1] + 3 ? 'bad' : 'warn',
    `${tags} found. Aim for ${p.tags[0] === p.tags[1] ? p.tags[0] : `${p.tags[0]}–${p.tags[1]}`} specific ones (your place, your issue).`)
  add('link', 'Links', 10, hasLink && (p.linkHurts || format === 'link') ? 'warn' : 'good',
    hasLink ? 'Links that take people off the platform often reach fewer people. Put the link in the first comment.' : 'Good: no outbound link in the post.')
  add('read', 'Easy to read', 10, !words.length ? 'bad' : avg <= 18 ? 'good' : avg <= 28 ? 'warn' : 'bad',
    words.length ? `About ${Math.round(avg)} words per sentence. Under 18 reads easily on a phone.` : 'Write something first.')
  add('tone', 'Tone', 5, latin.length > 4 && caps / latin.length > 0.3 ? 'bad' : emoji > 6 ? 'warn' : 'good',
    latin.length > 4 && caps / latin.length > 0.3 ? 'Too much ALL CAPS reads as shouting.' : emoji > 6 ? 'Lots of emoji. Two or three is plenty.' : 'Good: calm, human tone.')
  if (isVideo) {
    add('face', 'Face in the first second', 10, face ? 'good' : 'warn', face ? 'Good: faces stop the scroll.' : 'Show a face in the first second.')
    add('subs', 'Subtitles on screen', 10, subs ? 'good' : 'warn', subs ? 'Good: many people watch on mute.' : 'Add subtitles; many people watch on mute.')
  }
  const tw = C.reduce((a, c) => a + c.w, 0)
  const got = C.reduce((a, c) => a + c.w * (c.status === 'good' ? 1 : c.status === 'warn' ? 0.5 : 0), 0)
  const nepali = /[\u0900-\u097F]/.test(t)
  return { score: t ? Math.round((got / tw) * 100) : 0, checks: C, first, cut: p.cut, nepali }
}

function Ring({ value, label }) {
  const r = 52, c = 2 * Math.PI * r
  const col = value >= 75 ? 'var(--green)' : value >= 50 ? 'var(--amber)' : 'var(--red)'
  return (
    <div className="ring" role="img" aria-label={`${label}: ${value} out of 100`}>
      <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r={r} className="ring-bg" /><circle cx="60" cy="60" r={r} className="ring-fg" style={{ stroke: col, strokeDasharray: c, strokeDashoffset: c * (1 - value / 100) }} /></svg>
      <div><b>{value}</b><span>{label}</span></div>
    </div>
  )
}

const SAMPLE_POST = 'Why does Ward 4 still have no water on Saturdays?\n\nWe walked every tole this week and counted 212 households affected. Here is our 3-step plan to fix it before monsoon.\n\nWhat should we fix first? Tell us in the comments. #Ward4 #Kathmandu'

export function PostCheck() {
  const [text, setText] = useState('')
  const [plat, setPlat] = useState('facebook')
  const [format, setFormat] = useState('photo')
  const [face, setFace] = useState(false)
  const [subs, setSubs] = useState(false)
  const r = useMemo(() => analysePost(text, plat, format, face, subs), [text, plat, format, face, subs])
  const shown = r.first.length > r.cut ? r.first.slice(0, r.cut) : (text.trim().slice(0, r.cut))
  return (
    <div className="lab-tool post">
      <div className="lab-in">
        <label className="lab-label" htmlFor="post-text">Paste your post or caption</label>
        <textarea id="post-text" rows={8} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write or paste a post in Nepali or English…" />
        <div className="lab-row">
          <button type="button" className="link-btn" onClick={() => setText(SAMPLE_POST)}>Try an example</button>
          <span className="small muted">{text.length} characters · stays on your device</span>
        </div>
        <span className="lab-label">Platform</span>
        <Seg label="Platform" value={plat} onChange={setPlat} options={Object.entries(PLAT).map(([id, p]) => ({ id, label: p.label }))} />
        <span className="lab-label">Format</span>
        <Seg label="Format" value={format} onChange={setFormat} options={FORMATS} />
        {format === 'video' && (
          <div className="lab-checks">
            <label><input type="checkbox" checked={face} onChange={(e) => setFace(e.target.checked)} /> A face appears in the first second</label>
            <label><input type="checkbox" checked={subs} onChange={(e) => setSubs(e.target.checked)} /> It has subtitles</label>
          </div>
        )}
      </div>
      <div className="lab-out" aria-live="polite">
        <div className="post-head">
          <Ring value={r.score} label="Reach score" />
          <div className="post-mock">
            <div className="post-mock-top"><i /><div><b>Your page</b><span>Just now · {PLAT[plat].label}</span></div></div>
            <p>{text.trim() ? <>{shown}{text.trim().length > r.cut && <span className="post-more">… See more</span>}</> : <span className="muted">Your post preview appears here.</span>}</p>
          </div>
        </div>
        <ul className="checks">
          {r.checks.map((c) => <li key={c.id} className={`ck ck--${c.status}`}><span className="ck-dot" aria-hidden="true" /><div><b>{c.label}</b><p>{c.tip}</p></div></li>)}
        </ul>
        <p className="lab-note">{r.nepali ? 'Nepali detected. Writing in the language your voters use is one of the strongest signals you control. ' : ''}A starting point for posting times in Nepal: early morning, lunchtime and 7–10 pm. Check your own page insights after two weeks. Scores are based on widely published platform guidance, not a guarantee of reach. During elections, the Code of Conduct bans false or divisive content and requires online ad spending to be reported.</p>
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════════════════════
   3. Speech lab + teleprompter
   ═════════════════════════════════════════════════════════════ */
const STOP = new Set('the and that this with for are was you your our have has will from they their them been were what when which who into about there would could should then than also just very more most other some such only over many much these those पनि र को का की मा ले लाई छ छन् हो हुन् गर्न गर्ने भएको गरेको यो त्यो यस उनी हामी तपाईं थियो छौं हुने लागि साथै तर वा नै'.split(' '))
const WE_RE = /\b(we|us|our|you|your)\b|हामी|हाम्रो|तपाईं|तपाईंहरू|हाम्रा/gi
const I_RE = /\b(i|me|my|mine)\b|(^|\s)(म|मेरो|मैले|मलाई)(?=\s|$)/gi
const SAMPLE_SPEECH = 'Friends, I grew up on this street. I know what it means to wait three hours for water.\n\nFor five years we were promised a new pipeline. Today, 212 households in our ward still carry water on Saturdays. That is not a plan. That is a habit.\n\nHere is what we will do in the first 100 days. We will publish every water project and its budget online. We will fix the Saturday supply before the monsoon. And every month, we will come back to this square and tell you what we did.\n\nYou do not need another promise. You need someone who will show up. Will you walk with us?'

function Teleprompter({ text, wpm, onClose }) {
  const box = useRef(null)
  const pos = useRef(0)
  const [count, setCount] = useState(3)
  const [play, setPlay] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [mirror, setMirror] = useState(false)
  // 3-2-1 countdown, then it scrolls by itself
  useEffect(() => {
    if (count <= 0) { setPlay(true); return }
    const t = setTimeout(() => setCount((c) => c - 1), 800)
    return () => clearTimeout(t)
  }, [count])
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setCount(0); setPlay((p) => !p) }
      if (e.key === 'ArrowUp') setSpeed((s) => Math.min(2.5, +(s + 0.1).toFixed(1)))
      if (e.key === 'ArrowDown') setSpeed((s) => Math.max(0.3, +(s - 0.1).toFixed(1)))
    }
    window.addEventListener('keydown', onKey)
    document.documentElement.classList.add('menu-open')
    return () => { window.removeEventListener('keydown', onKey); document.documentElement.classList.remove('menu-open') }
  }, [onClose])
  useEffect(() => {
    let raf, last = performance.now()
    const el = box.current
    if (el) pos.current = el.scrollTop
    const words = text.split(/\s+/).filter(Boolean).length || 1
    const tick = (t) => {
      const dt = Math.min(0.1, (t - last) / 1000); last = t
      if (play && el) {
        const total = el.scrollHeight - el.clientHeight
        const pxPerSec = Math.max(25, total / ((words / wpm) * 60))
        // Keep a fractional position ourselves: browsers round scrollTop, so tiny steps would never move
        if (Math.abs(el.scrollTop - pos.current) > 2) pos.current = el.scrollTop
        pos.current = Math.min(total, pos.current + pxPerSec * dt * speed)
        el.scrollTop = Math.round(pos.current)
        if (pos.current >= total) setPlay(false)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [play, speed, wpm, text])
  const restart = () => { if (box.current) box.current.scrollTop = 0; pos.current = 0; setPlay(false); setCount(3) }
  return (
    <div className="prompter" role="dialog" aria-modal="true" aria-label="Teleprompter">
      <div className="prompter-bar">
        <button type="button" className="prompter-play" onClick={() => { setCount(0); setPlay(!play) }}>{play ? 'Pause' : 'Play'}</button>
        <button type="button" onClick={() => setSpeed((s) => Math.max(0.3, +(s - 0.1).toFixed(1)))} aria-label="Slower">−</button>
        <span>{speed.toFixed(1)}×</span>
        <button type="button" onClick={() => setSpeed((s) => Math.min(2.5, +(s + 0.1).toFixed(1)))} aria-label="Faster">+</button>
        <button type="button" onClick={() => setMirror(!mirror)} aria-pressed={mirror}>Mirror</button>
        <button type="button" onClick={restart}>Restart</button>
        <button type="button" className="prompter-x" onClick={onClose}>Close ✕</button>
      </div>
      <div className="prompter-text" ref={box} onClick={() => { setCount(0); setPlay((p) => !p) }} style={mirror ? { transform: 'scaleX(-1)' } : undefined}>
        <div className="prompter-pad" />{text.split('\n').filter((p) => p.trim()).map((p, i) => <p key={i}>{p}</p>)}<div className="prompter-pad" />
      </div>
      <div className="prompter-line" aria-hidden="true" />
      {count > 0 && <div className="prompter-count" aria-live="assertive">{count}</div>}
      {!play && count === 0 && <div className="prompter-hint">Paused · tap the text or press Space to continue</div>}
    </div>
  )
}

export function SpeechLab() {
  const [text, setText] = useState('')
  const [wpm, setWpm] = useState(130)
  const [target, setTarget] = useState(2)
  const [prompt, setPrompt] = useState(false)
  const a = useMemo(() => {
    const words = text.split(/\s+/).filter(Boolean)
    const sentences = text.split(/[.!?।]+/).map((s) => s.trim()).filter((s) => s.split(/\s+/).length > 1)
    const lens = sentences.map((s) => s.split(/\s+/).length)
    const avg = lens.length ? words.length / lens.length : 0
    const longest = sentences[lens.indexOf(Math.max(...lens, 0))] || ''
    const we = (text.match(WE_RE) || []).length, me = (text.match(I_RE) || []).length
    const nums = (text.match(/\d+|[०-९]+/g) || []).length
    const questions = (text.match(/\?/g) || []).length
    const punchy = lens.filter((n) => n <= 8).length
    const freq = {}
    words.map((w) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')).filter((w) => w.length > 3 && !STOP.has(w)).forEach((w) => { freq[w] = (freq[w] || 0) + 1 })
    const repeats = Object.entries(freq).filter(([, n]) => n >= 3).sort((x, y) => y[1] - x[1]).slice(0, 5)
    const mins = words.length / wpm
    const clarity = !words.length ? 0 : avg <= 15 ? 100 : avg >= 35 ? 20 : Math.round(100 - (avg - 15) * 4)
    const connection = !words.length ? 0 : Math.round(Math.min(100, ((we + 1) / (we + me + 2)) * 100 + Math.min(20, questions * 5)))
    const proof = !words.length ? 0 : Math.min(100, Math.round((nums / Math.max(1, words.length / 100)) * 35))
    return { words: words.length, sentences: lens.length, avg, longest, we, me, nums, questions, punchy, repeats, mins, clarity, connection, proof }
  }, [text, wpm])
  const fmtTime = (m) => { const s = Math.round(m * 60); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }
  const diff = a.mins - target
  return (
    <div className="lab-tool speech">
      <div className="lab-in">
        <label className="lab-label" htmlFor="speech-text">Paste your speech</label>
        <textarea id="speech-text" rows={12} value={text} onChange={(e) => setText(e.target.value)} placeholder="Nepali or English. Nothing leaves your device." />
        <div className="lab-row">
          <button type="button" className="link-btn" onClick={() => setText(SAMPLE_SPEECH)}>Try an example</button>
          <span className="small muted">{fmt(a.words)} words</span>
        </div>
        <span className="lab-label">Your pace</span>
        <Seg label="Pace" value={wpm} onChange={setWpm} options={[{ id: 110, label: 'Calm' }, { id: 130, label: 'Normal' }, { id: 150, label: 'Fast' }]} />
        <span className="lab-label">Time you have</span>
        <Seg label="Target length" value={target} onChange={setTarget} options={[1, 2, 3, 5, 10].map((m) => ({ id: m, label: `${m} min` }))} />
        <button type="button" className="btn btn--crimson prompter-open" disabled={!a.words} onClick={() => setPrompt(true)}>Open teleprompter <Arrow /></button>
      </div>
      <div className="lab-out" aria-live="polite">
        <div className="speech-time">
          <div><span>Speaking time</span><b>{fmtTime(a.mins)}</b></div>
          <p className={a.words ? (Math.abs(diff) <= target * 0.1 ? 'ok' : diff > 0 ? 'over' : 'under') : ''}>
            {!a.words ? 'Paste a speech to start.' : Math.abs(diff) <= target * 0.1 ? `Right on your ${target}-minute slot.` : diff > 0 ? `About ${fmtTime(diff)} too long. Cut ${fmt(Math.round(diff * wpm))} words.` : `${fmtTime(-diff)} to spare. Room for one more story.`}
          </p>
        </div>
        <div className="speech-rings">
          <Ring value={a.clarity} label="Clarity" />
          <Ring value={a.connection} label="Connection" />
          <Ring value={a.proof} label="Proof" />
        </div>
        <ul className="checks">
          <li className={`ck ck--${!a.words ? 'warn' : a.avg <= 18 ? 'good' : a.avg <= 26 ? 'warn' : 'bad'}`}><span className="ck-dot" /><div><b>Sentence length: {a.words ? Math.round(a.avg) : 0} words on average</b><p>{a.longest ? <>Longest: “{a.longest.slice(0, 140)}{a.longest.length > 140 ? '…' : ''}”. Spoken sentences work best under 18 words.</> : 'Short sentences are easier to say and to remember.'}</p></div></li>
          <li className={`ck ck--${a.we >= a.me ? 'good' : 'warn'}`}><span className="ck-dot" /><div><b>“We” and “you”: {a.we} · “I”: {a.me}</b><p>Crowds connect when the speech is about them. Aim for more “we” and “you” than “I”.</p></div></li>
          <li className={`ck ck--${a.nums >= 2 ? 'good' : 'warn'}`}><span className="ck-dot" /><div><b>Numbers and proof: {a.nums}</b><p>One specific number makes a promise believable. “212 households” beats “many families”.</p></div></li>
          <li className={`ck ck--${a.punchy >= 2 ? 'good' : 'warn'}`}><span className="ck-dot" /><div><b>Punch lines: {a.punchy}</b><p>Short lines of 8 words or fewer are where applause and clips come from.</p></div></li>
          <li className={`ck ck--${a.questions >= 1 ? 'good' : 'warn'}`}><span className="ck-dot" /><div><b>Questions to the crowd: {a.questions}</b><p>A question pulls the audience in. End with one they can answer.</p></div></li>
          {a.repeats.length > 0 && <li className="ck ck--info"><span className="ck-dot" /><div><b>Words you repeat most</b><p>{a.repeats.map(([w, n]) => `${w} (${n})`).join(' · ')}. Repetition is powerful when it is on purpose.</p></div></li>}
        </ul>
        <div className="lab-upsell"><b>Want a coach?</b> Our speech training films you, plays it back and fixes it. <Link to="/training/">See training <Arrow /></Link></div>
      </div>
      {prompt && <Teleprompter text={text} wpm={wpm} onClose={() => setPrompt(false)} />}
    </div>
  )
}

/* ═════════════════════════════════════════════════════════════
   4. Win number calculator
   ═════════════════════════════════════════════════════════════ */
const FIELD = [{ id: 2, label: '2 serious candidates', share: 0.5 }, { id: 3, label: '3', share: 0.4 }, { id: 4, label: '4 or more', share: 0.34 }]
const num = (v, min, max) => { const n = Number(String(v).replace(/[^\d.]/g, '')); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min }

export function WinNumber() {
  const [mode, setMode] = useState('place')
  const [place, setPlace] = useState(null)
  const [voters, setVoters] = useState('12000')
  const [turnout, setTurnout] = useState('65')
  const [field, setField] = useState(3)
  const [safety, setSafety] = useState('5')
  const [convert, setConvert] = useState('30')
  const [perVol, setPerVol] = useState('40')
  const [date, setDate] = useState('2027-04-28')
  const cast = mode === 'place' && place ? place.c.t : Math.round(num(voters, 0, 5e6) * num(turnout, 1, 100) / 100)
  const share = FIELD.find((f) => f.id === field).share
  const win = cast ? Math.ceil(cast * share * (1 + num(safety, 0, 50) / 100)) + 1 : 0
  const contacts = Math.ceil(win / (num(convert, 1, 100) / 100))
  const days = Math.max(1, daysUntil(`${date}T07:00:00+05:45`))
  const perDay = Math.ceil(contacts / days)
  const vols = Math.ceil(perDay / num(perVol, 1, 500))
  const filled = cast ? Math.round((win / cast) * 100) : 0
  return (
    <div className="lab-tool win">
      <div className="lab-in">
        <Seg label="Start from" value={mode} onChange={setMode} options={[{ id: 'place', label: 'A 2022 local result' }, { id: 'own', label: 'My own numbers' }]} />
        {mode === 'place' ? (
          <div className="win-place">
            <PlaceSearch label="Your municipality or rural municipality" onChoose={setPlace} />
            {place && (
              <p className="small" style={{ margin: '.8rem 0 0' }}>In 2022, <b>{fmt(place.c.t)}</b> votes were cast for {place.k.includes('Rural') ? 'chair' : 'mayor'}. The winner, {place.c.n} (<PartyChip code={place.c.p} label={party(place.c.p).short} />), got <b>{fmt(place.c.v)}</b> and won by <b>{fmt(place.c.m)}</b>.</p>
            )}
          </div>
        ) : (
          <div className="win-grid">
            <label>Registered voters<input inputMode="numeric" value={voters} onChange={(e) => setVoters(e.target.value)} /></label>
            <label>Expected turnout %<input inputMode="numeric" value={turnout} onChange={(e) => setTurnout(e.target.value)} /></label>
          </div>
        )}
        <span className="lab-label">How many serious candidates?</span>
        <Seg label="Candidates" value={field} onChange={setField} options={FIELD.map((f) => ({ id: f.id, label: f.label }))} />
        <details className="win-more">
          <summary>Adjust the assumptions</summary>
          <div className="win-grid">
            <label>Safety margin %<input inputMode="numeric" value={safety} onChange={(e) => setSafety(e.target.value)} /></label>
            <label>Of people you meet, % who back you<input inputMode="numeric" value={convert} onChange={(e) => setConvert(e.target.value)} /></label>
            <label>Contacts per volunteer per day<input inputMode="numeric" value={perVol} onChange={(e) => setPerVol(e.target.value)} /></label>
            <label>Polling day<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
          </div>
          <p className="small muted">28 April 2027 is the date reported to be under consideration for the local elections; it has not been confirmed.</p>
        </details>
      </div>
      <div className="lab-out win-out" aria-live="polite">
        <span className="tres-kicker">Your win number</span>
        <b className="win-big">{cast ? fmt(win) : '—'}</b>
        <p className="win-sub">{cast ? `votes, out of about ${fmt(cast)} cast (${filled}%)` : 'Pick a place or enter your numbers.'}</p>
        <div className="win-dots" aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <i key={i} className={i < filled ? 'on' : ''} />)}</div>
        <dl className="win-kpis">
          <div><dt>People to meet</dt><dd>{cast ? fmt(contacts) : '—'}</dd></div>
          <div><dt>Days left</dt><dd>{fmt(days)}</dd></div>
          <div><dt>Contacts a day</dt><dd>{cast ? fmt(perDay) : '—'}</dd></div>
          <div><dt>Volunteers needed</dt><dd>{cast ? fmt(vols) : '—'}</dd></div>
        </dl>
        <div className="lab-upsell"><b>Know your number. Now plan the route.</b> Our ward and booth briefs show exactly where those votes are. <Link to={place ? `/contact/?topic=databrief&level=${encodeURIComponent('Municipality or rural municipality')}&area=${encodeURIComponent(`${place.l} ${place.k}, ${place.d}`)}` : '/contact/?topic=databrief'}>Get a data brief <Arrow /></Link></div>
      </div>
    </div>
  )
}

/* ═════════════════════════════════════════════════════════════
   Tool catalogue (Lab hub, home page, menus)
   ═════════════════════════════════════════════════════════════ */
export const TOOLS = [
  { slug: 'candidate-type', to: '/lab/candidate-type/', kicker: 'Leaders', title: 'What kind of leader are you?', blurb: '8 questions. Your type, your blind spots and what you need to grow.', meta: '2 min', tone: 'blue', art: 'type' },
  { slug: 'post-check', to: '/lab/post-check/', kicker: 'Algorithm', title: 'Will the algorithm like your post?', blurb: 'Paste a post. Get a reach score and fixes for Facebook, Instagram, TikTok, YouTube and X.', meta: 'Instant', tone: 'red', art: 'post' },
  { slug: 'speech', to: '/lab/speech/', kicker: 'Speaking', title: 'Speech lab and teleprompter', blurb: 'Time it, test it for clarity and connection, then read it from a free teleprompter.', meta: 'Free', tone: 'ink', art: 'speech' },
  { slug: 'win-number', to: '/lab/win-number/', kicker: 'Data', title: 'What is your win number?', blurb: 'How many votes you need, how many people to meet, and how many volunteers.', meta: '1 min', tone: 'white', art: 'win' },
  { slug: 'close-races', to: '/data/#margins', kicker: 'Data', title: 'Where are the close races?', blurb: 'Every seat sorted by winning margin. Some were decided by five votes.', meta: 'Live data', tone: 'surface', art: 'bars' },
  { slug: 'quiz', to: '/?tool=quiz#tools', kicker: 'Learn', title: 'Civic quiz', blurb: 'Six questions on how your local government works.', meta: '2 min', tone: 'surface', art: 'quiz' },
  { slug: 'local-gov', to: '/local-government-nepal/', kicker: 'Learn', title: 'Who decides what?', blurb: 'What your ward, municipality and province are each responsible for.', meta: '6 min read', tone: 'surface', art: 'map' },
  { slug: 'system', to: '/electoral-system-nepal/', kicker: 'Learn', title: 'How your vote becomes a seat', blurb: 'Nepal’s mixed electoral system, explained simply.', meta: '7 min read', tone: 'surface', art: 'find' }
]

export function ToolArt({ kind }) {
  switch (kind) {
    case 'type': return <svg viewBox="0 0 120 80" aria-hidden="true"><rect x="8" y="10" width="22" height="60" rx="4" fill="#fff" /><rect x="36" y="30" width="22" height="40" rx="4" fill="#fff" opacity=".55" /><rect x="64" y="20" width="22" height="50" rx="4" fill="#fca5a5" /><rect x="92" y="44" width="22" height="26" rx="4" fill="#fff" opacity=".35" /></svg>
    case 'post': return <svg viewBox="0 0 120 80" aria-hidden="true"><circle cx="40" cy="40" r="30" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="9" /><circle cx="40" cy="40" r="30" fill="none" stroke="#fff" strokeWidth="9" strokeDasharray="188" strokeDashoffset="38" strokeLinecap="round" transform="rotate(-90 40 40)" /><text x="40" y="47" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800">82</text><rect x="82" y="18" width="32" height="8" rx="4" fill="#fff" /><rect x="82" y="36" width="24" height="8" rx="4" fill="#fff" opacity=".6" /><rect x="82" y="54" width="28" height="8" rx="4" fill="#fff" opacity=".4" /></svg>
    case 'speech': return <svg viewBox="0 0 120 80" aria-hidden="true">{[14, 30, 46, 24, 58, 36, 20, 50, 28, 40, 16, 34].map((h, i) => <rect key={i} x={6 + i * 9.5} y={40 - h / 2} width="5" height={h} rx="2.5" fill={i === 4 ? '#dc2626' : '#fff'} opacity={i === 4 ? 1 : 0.85} />)}</svg>
    case 'win': return <svg viewBox="0 0 120 80" aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={10 + (i % 10) * 11} cy={14 + Math.floor(i / 10) * 17} r="4" fill={i < 17 ? '#dc2626' : '#cfd4dc'} />)}</svg>
    case 'bars': return <svg viewBox="0 0 120 80" aria-hidden="true">{[96, 80, 70, 58, 44].map((w, i) => <rect key={i} x="10" y={8 + i * 14} width={w} height="8" rx="4" fill={i === 0 ? '#dc2626' : '#1d4ed8'} opacity={1 - i * 0.12} />)}</svg>
    case 'map': return <svg viewBox="0 0 120 80" aria-hidden="true"><path d="M8 40 L26 22 L48 28 L66 14 L92 24 L112 20 L104 46 L84 60 L58 54 L34 64 L14 56 Z" fill="#dbe5ff" stroke="#1d4ed8" strokeWidth="2" /><circle cx="62" cy="38" r="6" fill="#dc2626" /></svg>
    case 'find': return <svg viewBox="0 0 120 80" aria-hidden="true"><circle cx="34" cy="32" r="12" fill="#1d4ed8" /><rect x="18" y="48" width="32" height="20" rx="10" fill="#1d4ed8" /><circle cx="76" cy="32" r="12" fill="#cfd4dc" /><rect x="60" y="48" width="32" height="20" rx="10" fill="#cfd4dc" /></svg>
    default: return <svg viewBox="0 0 120 80" aria-hidden="true"><rect x="10" y="12" width="100" height="14" rx="7" fill="#1d4ed8" /><rect x="10" y="32" width="100" height="14" rx="7" fill="#cfd4dc" /><rect x="10" y="52" width="100" height="14" rx="7" fill="#cfd4dc" /></svg>
  }
}

export function ToolTiles({ only, items, small }) {
  const base = items || TOOLS
  const list = only ? base.filter((t) => only.includes(t.slug)) : base
  return (
    <div className="tiles">
      {list.map((t, i) => (
        <Link key={t.slug} to={t.to} className={`tile tile--${t.tone} ${i < 4 && !small ? 'tile--big' : ''}`}>
          <div className="tile-top"><span className="tile-kicker">{t.kicker}</span><span className="sticker">{t.meta}</span></div>
          <div className="tile-art"><ToolArt kind={t.art} /></div>
          <h3>{t.title}</h3>
          <p>{t.blurb}</p>
          <span className="tile-go" aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  )
}
