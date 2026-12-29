import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SectionHead, Tabs, CTA, Accordion } from '../components/UI'
import { FindRep, Quiz, Readiness } from '../components/Interactive'
import { ElectionTicker, ElectionCalendar, WorkShowcase, MarginFinder } from '../components/Campaign'
import { CandidateType, ToolTiles } from '../components/Lab'
import { Arrow } from '../components/Icons'
import { daysUntil } from '../lib/hooks'
import { DATES } from '../lib/site'
import { FAQS, SETTINGS } from '../lib/content'

const PILLARS = [
  { k: 'Niti', ne: 'नीति', title: 'Promises people believe', text: 'Specific, costed, ward-by-ward plans. We turn “development” into three things voters can picture.', stat: '01', to: '/lab/candidate-type/', cta: 'Find your leader type' },
  { k: 'Data', ne: 'तथ्यांक', title: 'Votes you can count', text: 'Results, margins and turnout down to ward and booth. You know your win number before you print a poster.', stat: '02', to: '/lab/win-number/', cta: 'Get your win number' },
  { k: 'Algorithm', ne: 'एल्गोरिदम', title: 'Posts that travel', text: 'Hooks, formats, timing and paid targeting inside your boundary. Content engineered for reach, within the Code of Conduct.', stat: '03', to: '/lab/post-check/', cta: 'Check a post' }
]

const PPM = [
  { k: 'Prepare', t: 'We prepare you', items: ['Leader-type and readiness review', 'Data brief for your ward, seat or electorate', 'Manifesto, policy briefings and debate drills', 'Opponent and issue research'] },
  { k: 'Present', t: 'We present you', items: ['Your story, look and signature message', 'Speech, TV and on-camera coaching', 'Reels, films, posters and photography', 'Media coverage and interviews'] },
  { k: 'Manage', t: 'We manage you', items: ['Social pages run daily, comments answered', 'Paid ads with expense-ready reports', 'War room, volunteers and field app', 'Polling-day agents and results desk'] }
]

function VoterTools() {
  const [params] = useSearchParams()
  const want = params.get('tool')
  const [tool, setTool] = useState(['find', 'quiz', 'ready'].includes(want) ? want : 'find')
  useEffect(() => { if (['find', 'quiz', 'ready'].includes(want)) setTool(want) }, [want])
  return (
    <section className="section" id="tools" aria-labelledby="tools-title">
      <div className="container">
        <div className="head-row">
          <SectionHead eyebrow="For every voter" title="Know who represents you" id="tools-title">Look up your representatives, test what you know, or check if you are ready to stand.</SectionHead>
          <Tabs label="Choose a tool" value={tool} onChange={setTool} tabs={[{ id: 'find', label: 'Who represents me?' }, { id: 'quiz', label: 'Civic quiz' }, { id: 'ready', label: 'Ready to stand?' }]} />
        </div>
        <div className="tab-panel" key={tool} id="find">
          {tool === 'find' && <FindRep />}
          {tool === 'quiz' && <div className="tool-solo"><Quiz /></div>}
          {tool === 'ready' && <div className="tool-solo"><Readiness /></div>}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const days = daysUntil(DATES.localTermsEnd)
  return (
    <>
      <section className="hero hero--lab" aria-labelledby="hero-title">
        <div className="blocks-deco" aria-hidden="true"><i className="b1" /><i className="b2" /><i className="b3" /></div>
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">NiTi Lab · policy, data and the algorithm</span>
              <h1 id="hero-title"><span className="line">Test yourself</span> <span className="line">before voters</span> <span className="accent line">do.</span></h1>
              <p className="lede">Free tools to find your leader type, check your posts against the algorithm, time your speech and work out your win number. When you are ready, we prepare you, present you and manage your campaign.</p>
              <div className="btn-row">
                <Link className="btn btn--crimson" to="/lab/">Open the Lab <Arrow /></Link>
                <Link className="btn btn--ghost" to="/services/">Work with us</Link>
              </div>
              <div className="hero-chips">
                <Link to="/lab/post-check/">Post check</Link><Link to="/lab/speech/">Teleprompter</Link><Link to="/lab/win-number/">Win number</Link><Link to="/data/#margins">Close races</Link>
              </div>
            </div>
            <div className="hero-test">
              <span className="hero-test-tag">Start here · 2 min</span>
              <CandidateType compact />
            </div>
          </div>
        </div>
      </section>

      <div className="countbar" role="note">
        <div className="container">
          <span className="countbar-live" aria-hidden="true" />
          <b>{days} days</b> until local terms end (19 May 2027) · <b>753</b> local governments · <b>18.9M</b> registered voters
          <Link to="/campaigns/local-election-2084/">Local elections 2084 <Arrow /></Link>
        </div>
      </div>

      <section className="section" aria-labelledby="lab-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="The Lab" title="Pick a tool. They are all free." id="lab-title">
              No sign-up. Nothing you type leaves your device.
            </SectionHead>
            <Link className="btn btn--ghost" to="/lab/">All tools <Arrow /></Link>
          </div>
          <ToolTiles />
        </div>
      </section>

      <div className="bigword" aria-hidden="true"><div><span>NITI</span><i /><span>DATA</span><i /><span>ALGORITHM</span><i /><span>NITI</span><i /><span>DATA</span><i /><span>ALGORITHM</span><i /></div></div>

      <section className="section section--dark" aria-labelledby="pillars-title">
        <div className="container">
          <SectionHead eyebrow="What we are about" title="Three things win elections now" id="pillars-title">
            A clear policy, the right numbers and content the algorithm wants to show. We do all three.
          </SectionHead>
          <div className="pillars3">
            {PILLARS.map((p) => (
              <Link to={p.to} className="pill3" key={p.k}>
                <span className="pill3-n">{p.stat}</span>
                <b className="pill3-k">{p.k}</b>
                <span className="pill3-ne" lang="ne">{p.ne}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="pill3-go">{p.cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="data-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="This week in data" title="Some seats were won by five votes" id="data-title">
              Every seat, sorted by winning margin. This is why every door, post and polling agent counts.
            </SectionHead>
            <Link className="btn btn--ghost" to="/data/">Open the data hub <Arrow /></Link>
          </div>
          <MarginFinder limit={6} />
        </div>
      </section>

      <section className="section section--surface" id="work-with-us" aria-labelledby="ppm-title">
        <div className="container">
          <SectionHead eyebrow="Work with us" title="We prepare you. We present you. We manage you." id="ppm-title" center>
            For candidates, parties and organisation panels, in every kind of election in Nepal.
          </SectionHead>
          <div className="ppm3">
            {PPM.map((p, i) => (
              <article className="ppm3-card" key={p.k}>
                <span className="ppm3-n">0{i + 1}</span>
                <span className="ppm3-k">{p.k}</span>
                <h3>{p.t}</h3>
                <ul className="checklist">{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="btn-row" style={{ justifyContent: 'center', marginTop: '2rem' }}>
            <Link className="btn btn--crimson" to="/contact/?topic=proposal">Get a proposal <Arrow /></Link>
            <Link className="btn btn--ghost" to="/services/#packages">Packages</Link>
            <Link className="btn btn--ghost" to="/training/">Speech training</Link>
          </div>
          <p className="small muted" style={{ textAlign: 'center', marginTop: '1rem' }}>{SETTINGS.proposalPromise} · Any lawful party or independent · One client per race</p>
        </div>
      </section>

      <WorkShowcase />

      <section className="section" aria-labelledby="cal-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Election calendar" title="What is coming, and when to start" id="cal-title">
              <p>From local elections to NRNA, the Bar, FNCCI and campus unions.</p>
            </SectionHead>
            <div className="btn-row"><Link className="btn" to="/campaigns/">Every election we cover <Arrow /></Link></div>
          </div>
          <ElectionCalendar />
        </div>
      </section>

      <ElectionTicker />

      <VoterTools />

      <section className="section section--surface" aria-labelledby="faq-title">
        <div className="container split split--top">
          <SectionHead eyebrow="Questions" title="What people ask us first" id="faq-title">
            <p>Can't find your answer? <Link to="/contact/">Ask us directly</Link>.</p>
          </SectionHead>
          <Accordion items={FAQS} />
        </div>
      </section>

      <CTA title="Ready for the real thing?" text="Tell us about your race. Free discovery call, proposal within two working days."
        primary={{ to: '/contact/?topic=proposal', label: 'Get a proposal' }} secondary={{ to: '/lab/', label: 'Back to the Lab' }} />
    </>
  )
}
