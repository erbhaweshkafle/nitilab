import { Fragment, useEffect, useRef, useState } from 'react'
import { photoBg } from './Landmarks'

/* What "Niti" means, and the roles NiTi_LAB takes on in the policy cycle.
   Edit the wording here; Nepali first, English below it. */
export const ROLES = [
  ['नीति बुझाउनु', 'Explaining policy in plain language'],
  ['नीति निर्माणमा सहयोग गर्नु', 'Helping to make better policy'],
  ['नीतिको पुनर्मूल्याङ्कन गर्नु', 'Re-evaluating policy with evidence'],
  ['नीति कार्यान्वयनको अनुगमन गर्नु', 'Watching how policy is carried out'],
  ['नागरिकको आवाज नीतिसम्म पुर्‍याउनु', "Carrying citizens' voices to policymakers"],
  ['असल नेतृत्वलाई सघाउनु', 'Supporting good leadership']
]

const HOLD = 3800

/* Types नीति one letter at a time, with a blinking cursor */
function Typewriter({ text, start = 350, speed = 280 }) {
  const chars = Array.from(text)
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const [n, setN] = useState(reduce ? chars.length : 0)
  useEffect(() => {
    if (n >= chars.length) return
    const t = setTimeout(() => setN((x) => x + 1), n === 0 ? start : speed)
    return () => clearTimeout(t)
  }, [n])
  return (
    <span className={`niti-type ${n >= chars.length ? 'is-done' : ''}`} aria-hidden="true">
      <span lang="ne">{chars.slice(0, n).join('')}</span><span className="niti-caret" />
    </span>
  )
}

export function NitiDefinition({ headingId }) {
  return (
    <div className="niti-def">
      <h1 className="niti-word" id={headingId}><Typewriter text="नीति" /><span className="visually-hidden">नीति (Niti): Policy, explained for every Nepali</span></h1>
      <div className="niti-mean">
        <p className="niti-head"><b>Niti</b><span>noun</span><b className="niti-eq">= Policy</b></p>
        <p>The plan a government follows to decide, spend and serve.</p>
        <p lang="ne">राज्यले निर्णय गर्न, खर्च गर्न र सेवा दिन अपनाउने मार्गदर्शक योजना।</p>
      </div>
    </div>
  )
}

const NE_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९']

/* The policy cycle: six duties around a ring. The active one lights up, and a red arc
   travels to the next while its text is on screen. Decorative; the dots below are the controls. */
function CycleRing({ i, playing }) {
  const R = 46
  const node = (n) => {
    const a = ((n * 60 - 90) * Math.PI) / 180
    return [60 + R * Math.cos(a), 60 + R * Math.sin(a)]
  }
  return (
    <div className="niti-ring" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <circle className="ring-track" cx="60" cy="60" r={R} />
        <circle className="ring-done" cx="60" cy="60" r={R} pathLength="360" style={{ strokeDasharray: `${i * 60} 360` }} transform="rotate(-90 60 60)" />
        {playing && <circle key={`arc${i}`} className="ring-arc" cx="60" cy="60" r={R} pathLength="360" style={{ animationDuration: `${HOLD}ms` }} transform={`rotate(${i * 60 - 90} 60 60)`} />}
        {ROLES.map((_, n) => {
          const [x, y] = node(n)
          return (
            <g key={n} className={`ring-node ${n === i ? 'is-on' : n < i ? 'is-done' : ''}`}>
              {n === i && <circle className="ring-pulse" cx={x} cy={y} r="7" />}
              <circle cx={x} cy={y} r={n === i ? 7 : 5} />
            </g>
          )
        })}
      </svg>
      <span className="ring-num"><b>{NE_DIGITS[i + 1]}</b><small>/{NE_DIGITS[ROLES.length]}</small></span>
    </div>
  )
}

export function NitiDuty() {
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(!reduce)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!playing) return
    const out = setTimeout(() => setLeaving(true), HOLD)
    const next = setTimeout(() => { setLeaving(false); setI((n) => (n + 1) % ROLES.length) }, HOLD + 380)
    return () => { clearTimeout(out); clearTimeout(next) }
  }, [i, playing])

  const go = (n) => { setLeaving(false); setI(n) }
  const [ne, en] = ROLES[i]
  return (
    <div className={`niti-duty ${playing ? 'is-playing' : ''}`}>
      <CycleRing i={i} playing={playing} />
      <div className="niti-duty-main">
        <span className="niti-duty-label"><b lang="ne">हाम्रो कर्तव्य</b><span>Our duty</span></span>
        <div className="niti-rot" aria-hidden="true">
          <p key={i} className={`niti-rot-item ${leaving ? 'is-leaving' : ''}`}>
            <b lang="ne">{ne.split(' ').map((w, k) => <span key={k}><span style={{ animationDelay: `${k * 110}ms` }}>{w}</span>{' '}</span>)}</b>
            <span className="niti-rot-en" style={{ animationDelay: `${ne.split(' ').length * 110 + 120}ms` }}>{en}</span>
          </p>
        </div>
        <p className="visually-hidden">Our duty: {ROLES.map(([n, e]) => `${e} (${n})`).join('; ')}.</p>
        <div className="niti-ctrl">
          {ROLES.map(([, e], n) => (
            <button key={n} type="button" className={n === i ? 'is-on' : ''} aria-label={`Show: ${e}`} aria-pressed={n === i} onClick={() => go(n)} />
          ))}
          <button type="button" className="niti-pause" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause the rotating text' : 'Play the rotating text'}>
            {playing
              ? <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10" rx="1" /><rect x="9.5" y="3" width="3" height="10" rx="1" /></svg>
              : <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.8v10.4L13 8z" /></svg>}
          </button>
        </div>
      </div>
    </div>
  )
}

/* "Policy, explained. For every Nepali." revealed word by word when it scrolls into view */
export function StatementBand() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { setInView(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect() } }, { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const words = (t, start) => t.split(' ').map((w, k) => <Fragment key={k}><span className="sw"><span style={{ transitionDelay: `${(start + k) * 90}ms` }}>{w}</span></span>{' '}</Fragment>)
  return (
    <section ref={ref} className={`statement-band statement-band--photo ${inView ? 'is-in' : ''}`} style={photoBg('patan', 1920, 900)} aria-labelledby="statement-title">
      <div className="container statement-inner">
        <h2 id="statement-title">{words('Policy, explained.', 0)}<span className="statement-accent">{words('For every Nepali.', 2)}</span></h2>
        <p>Understand the decisions, budgets, laws and leaders shaping your everyday life. Independent explanations, sourced information and public data, free for everyone.</p>
      </div>
    </section>
  )
}
