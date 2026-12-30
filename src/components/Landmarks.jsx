import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { imgUrl } from '../lib/editorial'
import { neNum } from '../lib/bsdate'

/* Photos (Pexels). Credits are listed on /credits/ from this list. */
export const PHOTOS_PX = {
  patan: { id: 33670129, by: 'Saugat Shrestha', url: 'https://www.pexels.com/photo/aerial-view-of-patan-durbar-square-at-twilight-33670129/', alt: 'Patan Durbar Square from above at twilight' },
  ktmAerial: { id: 35149060, by: 'Xian Saiful', url: 'https://www.pexels.com/photo/kathmandu-durbar-square-aerial-view-35149060/', alt: 'Kathmandu Durbar Square from above' },
  basantapur: { id: 36564703, by: 'Mr Dr3igeteilt', url: 'https://www.pexels.com/photo/basantapur-durbar-square-with-pigeons-36564703/', alt: 'People and pigeons in Basantapur Durbar Square, Kathmandu' },
  patanSquare: { id: 11638419, by: 'Mehmet Turgut Kirkgoz', url: 'https://www.pexels.com/photo/people-on-square-near-temple-11638419/', alt: 'People in Patan Durbar Square' },
  skyline: { id: 31520637, by: 'Roman Saienko', url: 'https://www.pexels.com/photo/scenic-view-of-kathmandu-cityscape-31520637/', alt: "Kathmandu's skyline" },
  townSquare: { id: 24205559, by: 'The Duluwa', url: 'https://www.pexels.com/photo/a-group-of-people-sitting-outdoors-24205559/', alt: 'Neighbours in a town square in Nepal' },
  village: { id: 20825921, by: 'Prabin Sunar', url: 'https://www.pexels.com/photo/aerial-view-of-the-village-on-top-of-the-mountain-20825921/', alt: 'A hill village in Nepal' }
}
export const pxSrc = (key, w = 1920, h = 960) => imgUrl(`https://images.pexels.com/photos/${PHOTOS_PX[key].id}/pexels-photo-${PHOTOS_PX[key].id}.jpeg`, w, h)
export const photoBg = (key, w = 1920, h = 960) => ({ '--img': `url("${pxSrc(key, w, h)}")` })

function useInView(threshold = 0.25) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { setInView(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect() } }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, inView]
}

/* ── Nepal's democracy in numbers (animated counters) ── */
const NUMBERS = [
  { n: 753, ne: 'स्थानीय तह', en: 'local governments' },
  { n: 6743, ne: 'वडा', en: 'wards' },
  { n: 7, ne: 'प्रदेश', en: 'provinces' },
  { n: 275, ne: 'प्रतिनिधि सभा सदस्य', en: 'House of Representatives seats (165 direct, 110 proportional)' },
  { n: 59, ne: 'राष्ट्रिय सभा सदस्य', en: 'National Assembly members' },
  { n: 550, ne: 'प्रदेश सभा सदस्य', en: 'provincial assembly members' }
]
function Counter({ to, run }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!run) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    let raf; const t0 = performance.now(), dur = 1400
    const tick = (t) => { const p = Math.min(1, (t - t0) / dur); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, to])
  return <>{v.toLocaleString('en-IN')}</>
}
export function NumbersBand() {
  const [ref, inView] = useInView(0.3)
  return (
    <section ref={ref} className="numbers-band" aria-labelledby="numbers-title">
      <div className="container">
        <div className="numbers-head">
          <span className="eyebrow eyebrow--light"><span lang="ne">लोकतन्त्र अंकमा</span> · In numbers</span>
          <h2 id="numbers-title">How Nepal is governed, in six numbers</h2>
        </div>
        <ul className="numbers-grid">
          {NUMBERS.map((x) => (
            <li key={x.en}>
              <b className="num"><span className="visually-hidden">{x.n.toLocaleString('en-IN')}</span><span aria-hidden="true"><Counter to={x.n} run={inView} /></span></b>
              <span className="num-ne" lang="ne">{x.ne}</span>
              <span className="num-en">{x.en}</span>
            </li>
          ))}
        </ul>
        <p className="numbers-src">Source: Constitution of Nepal (Articles 56, 84, 86 and 176) and the Ministry of Federal Affairs and General Administration. <Link to="/methodology/">How we check figures</Link></p>
      </div>
    </section>
  )
}

/* ── Nepal's democratic journey (interactive timeline) ── */
const JOURNEY = [
  { bs: 2007, ad: '1951', ne: 'प्रजातन्त्रको स्थापना', title: 'Democracy is declared', text: 'On 7 Falgun 2007 (18 February 1951), 104 years of Rana rule ended and King Tribhuvan proclaimed democracy.' },
  { bs: 2015, ad: '1959', ne: 'पहिलो आम निर्वाचन', title: "Nepal's first general election", text: 'Citizens voted for a parliament for the first time, under the constitution of 1959.' },
  { bs: 2017, ad: '1960', ne: 'पञ्चायत काल', title: 'Parliament dissolved', text: 'On 1 Poush 2017 (15 December 1960) King Mahendra dissolved the elected parliament. The party-less Panchayat system lasted three decades.' },
  { bs: 2046, ad: '1990', ne: 'बहुदलीय प्रजातन्त्र', title: 'Multiparty democracy restored', text: "The People's Movement of 2046 ended the Panchayat system. The constitution of 2047 (1990) brought back multiparty democracy." },
  { bs: 2063, ad: '2006', ne: 'जनआन्दोलन र शान्ति', title: "People's Movement II and peace", text: 'The movement of 2062/63 restored parliament in April 2006. The Comprehensive Peace Accord of November 2006 ended a decade of armed conflict.' },
  { bs: 2065, ad: '2008', ne: 'गणतन्त्र', title: 'A federal democratic republic', text: 'The Constituent Assembly, elected in April 2008, declared Nepal a federal democratic republic at its first meeting on 15 Jestha 2065 (28 May 2008).' },
  { bs: 2072, ad: '2015', ne: 'नेपालको संविधान', title: 'The Constitution of Nepal', text: 'Promulgated on 3 Asoj 2072 (20 September 2015), it created three levels of government: federal, provincial and local.' },
  { bs: 2074, ad: '2017', ne: 'संविधानअन्तर्गत पहिलो निर्वाचन', title: 'First elections under the new constitution', text: 'Local elections in three phases from May to September 2017, then federal and provincial elections in November and December 2017.' },
  { bs: 2079, ad: '2022', ne: 'दोस्रो निर्वाचन', title: 'The second round', text: 'Local elections on 13 May 2022, and federal and provincial elections on 20 November 2022.' },
  { bs: 2082, ad: '2025–26', ne: 'युवा आन्दोलन र निर्वाचन', title: 'Youth protests and a snap election', text: 'After youth-led protests, parliament was dissolved on 12 September 2025. A snap House of Representatives election was held on 21 Falgun 2082 (5 March 2026).' },
  { bs: 2084, ad: '2027', ne: 'आगामी स्थानीय निर्वाचन', title: 'Next: local elections', text: 'The terms of local representatives end on 5 Jestha 2084 (19 May 2027). The election date has not been fixed yet.', next: true }
]
export function JourneyTimeline() {
  const [i, setI] = useState(JOURNEY.length - 2)
  const listRef = useRef(null)
  const go = (n) => setI(Math.max(0, Math.min(JOURNEY.length - 1, n)))
  useEffect(() => {
    const btn = listRef.current?.querySelector(`[data-i="${i}"]`)
    btn?.scrollIntoView?.({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [i])
  const e = JOURNEY[i]
  const onKey = (ev) => {
    if (ev.key === 'ArrowRight') { ev.preventDefault(); go(i + 1) }
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); go(i - 1) }
  }
  return (
    <section className="journey" style={photoBg('ktmAerial', 1920, 1100)} aria-labelledby="journey-title">
      <div className="container">
        <span className="eyebrow eyebrow--light"><span lang="ne">लोकतान्त्रिक यात्रा</span> · Our democratic journey</span>
        <h2 id="journey-title">How Nepal got here</h2>
        <article className="journey-card" key={i} aria-live="polite">
          <span className="journey-year"><b lang="ne">{neNum(e.bs)}</b><span>{e.ad}{e.next ? ' · coming up' : ''}</span></span>
          <h3><span lang="ne">{e.ne}</span>{e.title}</h3>
          <p>{e.text}</p>
          <div className="journey-nav">
            <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Earlier event">←</button>
            <button type="button" onClick={() => go(i + 1)} disabled={i === JOURNEY.length - 1} aria-label="Later event">→</button>
          </div>
        </article>
        <div className="journey-track" ref={listRef} role="tablist" aria-label="Choose a year" onKeyDown={onKey}>
          <span className="journey-line" aria-hidden="true"><i style={{ width: `${(i / (JOURNEY.length - 1)) * 100}%` }} /></span>
          {JOURNEY.map((x, n) => (
            <button key={x.bs} data-i={n} type="button" role="tab" aria-selected={n === i} tabIndex={n === i ? 0 : -1}
              className={`journey-dot ${n === i ? 'is-on' : ''} ${n < i ? 'is-past' : ''} ${x.next ? 'is-next' : ''}`} onClick={() => setI(n)}>
              <b lang="ne">{neNum(x.bs)}</b><span>{x.ad}</span>
            </button>
          ))}
        </div>
        <p className="journey-src">Dates in Bikram Sambat with the Gregorian year below. Sources: Constitution of Nepal, Election Commission of Nepal, International IDEA. <Link to="/standards/">Our standards</Link></p>
      </div>
    </section>
  )
}

/* ── Key public documents (official sources) ── */
const DOCS = [
  { ne: 'नेपालको संविधान र ऐन', en: 'The Constitution and Acts', by: 'Nepal Law Commission', url: 'https://lawcommission.gov.np/' },
  { ne: 'बजेट र आर्थिक सर्वेक्षण', en: 'Budget and Economic Survey', by: 'Ministry of Finance', url: 'https://mof.gov.np/' },
  { ne: 'मतदाता नामावली र नतिजा', en: 'Voter roll and election results', by: 'Election Commission of Nepal', url: 'https://election.gov.np/' },
  { ne: 'संसदका काम र विधेयक', en: 'Parliament business and bills', by: 'Federal Parliament of Nepal', url: 'https://www.parliament.gov.np/' },
  { ne: 'स्थानीय तहको जानकारी', en: 'Local government information', by: 'Ministry of Federal Affairs and General Administration', url: 'https://mofaga.gov.np/' }
]
export function DocumentsBanner() {
  return (
    <section className="section docs-wrap" aria-labelledby="docs-title">
      <div className="container">
        <div className="docs-banner">
          <div className="docs-text">
            <span className="eyebrow eyebrow--light"><span lang="ne">सार्वजनिक दस्तावेज</span> · Public documents</span>
            <h2 id="docs-title">Read the documents that govern Nepal</h2>
            <p>Go straight to the official source. We link to it in every article too.</p>
            <ul className="docs-list">
              {DOCS.map((d) => (
                <li key={d.en}><a href={d.url} target="_blank" rel="noopener noreferrer"><b lang="ne">{d.ne}</b><span>{d.en} · {d.by}</span><i aria-hidden="true">↗</i></a></li>
              ))}
            </ul>
          </div>
          <svg className="docs-art" viewBox="0 0 220 240" aria-hidden="true">
            <rect x="46" y="30" width="140" height="190" rx="10" fill="#fff" opacity=".35" transform="rotate(8 116 125)" />
            <rect x="40" y="26" width="140" height="190" rx="10" fill="#fff" transform="rotate(-4 110 121)" />
            <g transform="rotate(-4 110 121)">
              <rect x="40" y="26" width="16" height="190" rx="6" fill="#1d4ed8" />
              {[56, 86, 116, 146, 176].map((y) => <circle key={y} cx="48" cy={y} r="5" fill="#fff" />)}
              <circle cx="118" cy="78" r="22" fill="#dc2626" />
              <path d="M118 64 l5 10 11 2 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -2z" fill="#fff" />
              <text x="118" y="128" textAnchor="middle" fontSize="20" fontWeight="800" fill="#14243a">संविधान</text>
              <text x="118" y="148" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5f6b7d">CONSTITUTION</text>
              <rect x="74" y="164" width="88" height="5" rx="2.5" fill="#e3e7ee" />
              <rect x="74" y="176" width="70" height="5" rx="2.5" fill="#e3e7ee" />
              <rect x="74" y="188" width="80" height="5" rx="2.5" fill="#e3e7ee" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  )
}

/* ── Take part (photo band with action cards) ── */
const ACTIONS = [
  { ne: 'विषय सुझाउनुहोस्', en: 'Suggest a topic', d: 'Tell us which decision, law or budget you want explained next.', to: '/insights/#have-your-say', cta: 'Suggest a topic' },
  { ne: 'त्रुटि जानकारी गराउनुहोस्', en: 'Report an error', d: 'Spotted a mistake? We correct it in public, with the date.', to: '/contact/?topic=correction', cta: 'Report an error' },
  { ne: 'स्वयंसेवक बन्नुहोस्', en: 'Volunteer with us', d: 'Help with ward reporting, translation, fact checking or design.', to: '/contact/?topic=volunteer', cta: 'Volunteer' },
  { ne: 'साप्ताहिक पत्र', en: 'Get the weekly letter', d: 'Three decisions that affect you, explained in five minutes.', to: '/insights/#newsletter', cta: 'Subscribe' }
]
export function TakePartBand() {
  return (
    <section className="takepart" style={photoBg('basantapur', 1920, 1000)} aria-labelledby="takepart-title">
      <div className="container">
        <span className="eyebrow eyebrow--light"><span lang="ne">सहभागी हुनुहोस्</span> · Take part</span>
        <h2 id="takepart-title">Democracy works better when citizens join in</h2>
        <p className="takepart-lede">Every question you ask makes our explainers better and your representatives more careful.</p>
        <div className="takepart-grid">
          {ACTIONS.map((a) => (
            <Link key={a.en} to={a.to} className="takepart-card">
              <b lang="ne">{a.ne}</b>
              <span className="takepart-en">{a.en}</span>
              <span className="takepart-d">{a.d}</span>
              <span className="takepart-cta">{a.cta} <span aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
