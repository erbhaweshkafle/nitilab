import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHero, SectionHead, Seg } from '../components/UI'
import { Arrow, I } from '../components/Icons'
import { CONTACT } from '../lib/site'
import { submitForm, FORM_ENDPOINT } from '../lib/submit'
import { HaveYourSay } from '../components/Interactive'

const POSTS = [
  { type: 'Explainer', area: 'Civic Education · Elections', title: "Nepal's 2027 local elections: what candidates and voters should know", d: 'Where the election date stands, what is elected across 753 local governments and 6,743 wards, and how candidates and voters can prepare.', to: '/nepal-local-election-2027/', status: 'Published 12 December 2026', g: '2027', bg: 'linear-gradient(135deg,#0a192c,#1d4ed8)' },
  { type: 'Explainer', area: 'नेपाली', title: 'स्थानीय तह निर्वाचन २०८४: उम्मेदवार र मतदाताले जान्नुपर्ने कुरा', d: 'हाम्रो २०२७ स्थानीय निर्वाचन जानकारीको नेपाली संस्करण।', to: '/nepal-local-election-2027-ne/', status: '१२ डिसेम्बर २०२६ मा प्रकाशित', g: '२०८४', bg: 'linear-gradient(135deg,#7a0f20,#c8102e)', ne: true },
  { type: 'Explainer', area: 'Civic Education', title: 'How your local government works', d: 'What wards, municipalities and rural municipalities do, who is responsible for what, and how residents can take part.', to: '/local-government-nepal/', status: 'Published 12 December 2026', g: '753', bg: 'linear-gradient(135deg,#0f3d2e,#0f7a4d)' },
  { type: 'Explainer', area: 'Civic Education', title: "Nepal's mixed electoral system, explained", d: 'How first-past-the-post and proportional representation work together, and what that means for your vote.', to: '/electoral-system-nepal/', status: 'Published 12 December 2026', g: '60:40', bg: 'linear-gradient(135deg,#3b2a7a,#6d4cd6)' },
  { type: 'Data story', area: 'Elections · Data', title: 'Nepal election results explorer', d: 'Interactive, sourced results for the 2022 local and provincial elections and the 2026 House of Representatives election.', to: '/elections/', status: 'Live · updated 13 December 2026', g: '275', bg: 'linear-gradient(135deg,#10233e,#1e9bd7)' },
  { type: 'Data story', area: 'Civic Education · Research', title: 'Who stands for local office?', d: 'A look at candidate participation in local-level elections, built from public election data.', status: 'Forthcoming', g: '?', bg: 'linear-gradient(135deg,#5a6474,#8b95a5)' },
  { type: 'Policy brief', area: 'Post-Election Support · Research', title: 'The first hundred days in office', d: 'Practical priorities for newly elected local representatives and their teams.', status: 'Forthcoming', g: '100', bg: 'linear-gradient(135deg,#8a5a00,#d4a017)' },
  { type: 'Policy brief', area: 'Research', title: 'Constituent grievances: from complaint to resolution', d: "How elected offices can log, track and respond to residents' concerns fairly and transparently.", status: 'Forthcoming', g: '↻', bg: 'linear-gradient(135deg,#4a1d2a,#a3142e)' },
  { type: 'Video', area: 'Civic Education', title: 'Civic sense in three minutes', d: 'Short videos answering common questions about democratic processes and public services.', status: 'Forthcoming', g: '3:00', bg: 'linear-gradient(135deg,#0b1626,#3a4b66)' }
]
const STANDARDS = [
  ['Sources shown', 'Every publication lists its data sources and methods so readers can check our work.'],
  ['Funding disclosed', 'Each publication states who funded it. Commissioned work is labelled as commissioned.'],
  ['Independent findings', 'Funders and clients do not approve or alter the findings of our public-interest research.'],
  ['Balanced and nonpartisan', 'We explain issues fairly and do not frame content for or against any party or candidate.'],
  ['Reviewed before release', 'Content is checked for accuracy by someone other than its author before publication.'],
  ['Corrections made openly', 'When we get something wrong, we correct it and note the correction.']
]

export default function Insights() {
  const [f, setF] = useState('All')
  const [email, setEmail] = useState('')
  const [nl, setNl] = useState(null) // null | 'sending' | {ok, text}
  const nlStarted = useRef(Date.now())
  const list = useMemo(() => POSTS.filter((p) => f === 'All' || (f === 'Published' ? !!p.to : p.type === f)), [f])
  const subscribe = async (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) { setNl({ ok: false, text: 'Please enter a valid email address.' }); return }
    if (!FORM_ENDPOINT) {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Newsletter subscription')}&body=${encodeURIComponent(`Please add ${email} to the NiTi_LAB newsletter.`)}`
      setNl({ ok: true, text: 'Your email app should open to confirm the subscription.' }); return
    }
    setNl('sending')
    const r = await submitForm('newsletter', { email: email.trim() }, { startedAt: nlStarted.current })
    if (r.ok) { setNl({ ok: true, text: r.ref === 'already-subscribed' ? 'You are already on the list. Thank you.' : 'You are subscribed. Look out for the first briefing.' }); setEmail('') }
    else setNl({ ok: false, text: r.message })
  }
  return (
    <>
      <PageHero eyebrow="Insights" title="Research, data stories and explainers" photo="library"
        lede="Independent analysis on democracy, elections and governance, written to be useful to citizens, candidates, representatives and decision-makers alike." />
      <section className="section" aria-labelledby="pubs-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Library" title="Publications" id="pubs-title">Free to read, with sources and funding disclosed.</SectionHead>
            <Seg label="Filter publications" value={f} onChange={setF} options={['All', 'Published', 'Explainer', 'Data story', 'Policy brief', 'Video']} />
          </div>
          <p className="small muted" aria-live="polite">{list.length} item{list.length === 1 ? '' : 's'}</p>
          <div className="grid g3">
            {list.map((p, k) => (
              <article className="card post" key={p.title} data-reveal style={{ '--d': `${(k % 3) * 0.06}s` }}>
                <span className="post-type">{p.type} · {p.area}</span>
                <h3 lang={p.ne ? 'ne' : undefined}>{p.to ? <Link to={p.to} className="stretched">{p.title}</Link> : p.title}</h3>
                <p lang={p.ne ? 'ne' : undefined}>{p.d}</p>
                <div className="meta"><span className={`status-dot ${p.to ? '' : 'soon'}`} lang={p.ne ? 'ne' : undefined}>{p.status}</span>{p.to && <span className="text-link">Read <Arrow /></span>}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--surface" id="have-your-say" aria-labelledby="say-title">
        <div className="container split" style={{ alignItems: 'start' }}>
          <SectionHead eyebrow="Have your say" title="What should we research next?" id="say-title">
            <p>Vote on our next explainer, suggest a topic or ask a question. Every submission is read by our research team.</p>
          </SectionHead>
          <HaveYourSay />
        </div>
      </section>
      <section className="section section--dark" id="newsletter" aria-labelledby="news-title">
        <div className="container split">
          <SectionHead eyebrow="Newsletter" title="Civic sense, in your inbox" id="news-title">
            A periodic, nonpartisan briefing on new explainers, data stories and research. No campaign messaging, ever. Unsubscribe at any time.
          </SectionHead>
          <form className="newsletter" onSubmit={subscribe} data-reveal>
            <label htmlFor="nl-email">Email address</label>
            <div className="newsletter-row">
              <input id="nl-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              <button className="btn btn--light" type="submit" disabled={nl === 'sending'}>{nl === 'sending' ? 'Subscribing…' : 'Subscribe'}</button>
            </div>
            <p className="small" aria-live="polite">{nl && nl !== 'sending' ? <b style={{ color: '#fff' }}>{nl.text}</b> : 'By subscribing you agree to receive the NiTi_LAB newsletter and can unsubscribe at any time.'}</p>
          </form>
        </div>
      </section>
      <section className="section" id="standards" aria-labelledby="std-title">
        <div className="container">
          <SectionHead eyebrow="Research standards" title="How we make our research trustworthy" id="std-title" />
          <div className="grid g3">
            {STANDARDS.map(([t, d], k) => (
              <div className="card" key={t} data-reveal style={{ '--d': `${(k % 3) * 0.06}s` }}>
                <span className="card-num">{String(k + 1).padStart(2, '0')}</span>
                <h3>{t}</h3><p style={{ margin: 0 }}>{d}{k === 5 && <> <Link to="/contact/?topic=correction">Report an error</Link>.</>}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
