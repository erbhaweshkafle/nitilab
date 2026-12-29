import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SectionHead, Tabs, CTA } from '../components/UI'
import { FindRep, Quiz, Readiness } from '../components/Interactive'
import { ElectionTicker, ElectionCalendar, WorkShowcase, MarginFinder } from '../components/Campaign'
import { CandidateType, ToolTiles, TOOLS } from '../components/Lab'
import { WardNeeds, CIVIC_TOOLS } from '../components/Civic'
import { Arrow } from '../components/Icons'
import { daysUntil } from '../lib/hooks'
import { DATES } from '../lib/site'
import { SETTINGS } from '../lib/content'

const PILLARS = [
  { k: 'Niti', ne: 'नीति', title: 'Policy you can picture', text: 'We explain what governments decide and turn vague promises into specific questions citizens can ask.', stat: '01', to: '/lab/ward-needs/', cta: 'Build your questions' },
  { k: 'Data', ne: 'तथ्यांक', title: 'Numbers anyone can check', text: 'Every result, margin and seat from 2022 and 2026, free and searchable, with sources.', stat: '02', to: '/elections/', cta: 'Explore the results' },
  { k: 'Algorithm', ne: 'एल्गोरिदम', title: 'How opinion spreads online', text: 'What social media rewards, and how leaders, activists and citizens can be heard without fakes or falsehoods.', stat: '03', to: '/lab/post-check/', cta: 'Check a post' }
]

const LOCAL = [
  ['Drinking water', 'Whether the tap runs, and which tole gets it first'],
  ['Local roads', 'Which road is built, and who checks the contractor'],
  ['Schools', 'Basic and secondary education in your area'],
  ['Health posts', 'Basic health services close to home'],
  ['Farming and markets', 'Support for farmers and local markets'],
  ['Disasters', 'Preparing for floods and landslides, and the relief after']
]

const READS = [
  ['Guide', 'How your local government works', 'Wards, municipalities and rural municipalities: who is responsible for what, and how to take part.', '/local-government-nepal/'],
  ['Guide', "Nepal's 2027 local elections: what to know", 'Where the election date stands, what is elected across 753 local governments, and how to prepare.', '/nepal-local-election-2027/'],
  ['Guide', 'How your vote becomes a seat', 'How first-past-the-post and proportional representation work together, with 2026 as a worked example.', '/electoral-system-nepal/']
]

function HeroTools() {
  const [who, setWho] = useState('voter')
  return (
    <div className="hero-test">
      <div className="who-toggle" role="tablist" aria-label="Who are you?">
        <button type="button" role="tab" aria-selected={who === 'voter'} onClick={() => setWho('voter')}>I am a citizen</button>
        <button type="button" role="tab" aria-selected={who === 'lead'} onClick={() => setWho('lead')}>I want to lead</button>
      </div>
      <div key={who}>{who === 'voter' ? <WardNeeds compact /> : <CandidateType compact />}</div>
    </div>
  )
}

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
              <span className="eyebrow">NiTi_LAB · नीति ल्याब · for every Nepali</span>
              <h1 id="hero-title"><span className="line">Better leaders</span> <span className="line">start with</span> <span className="accent line">better questions.</span></h1>
              <p className="lede">Know who represents you, decide what your ward needs and ask every candidate the right questions. Free tools and plain-language guides on policy, data and how opinion spreads online.</p>
              <div className="btn-row">
                <Link className="btn btn--crimson" to="/lab/ward-needs/">What does my ward need? <Arrow /></Link>
                <Link className="btn btn--ghost" to="/?tool=find#tools">Who represents me?</Link>
              </div>
              <div className="hero-chips">
                <Link to="/lab/vote-count/">Did my vote count?</Link><Link to="/lab/report-card/">Rate my local government</Link><Link to="/?tool=quiz#tools">Civic quiz</Link><Link to="/elections/">Results</Link>
              </div>
            </div>
            <HeroTools />
          </div>
        </div>
      </section>

      <div className="countbar" role="note">
        <div className="container">
          <span className="countbar-live" aria-hidden="true" />
          <b>{days} days</b> until local terms end (19 May 2027) · <b>753</b> local governments · <b>6,743</b> wards · <b>18.9M</b> voters
          <Link to="/nepal-local-election-2027/">What to know about 2084 <Arrow /></Link>
        </div>
      </div>

      <section className="section" aria-labelledby="why-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Why leaders matter" title="Your ward decides more than you think" id="why-title" />
            <p className="statement">Niti means policy. Policy decides whether the tap runs on Saturday, whether the health post has medicine and whether the road survives the monsoon. And policy is made by the people we elect.</p>
            <p className="muted">Every ward elects five people. In 2022 Nepal filled 35,097 local posts. Choosing them well, and holding them to account, is the most practical thing a citizen can do.</p>
            <div className="btn-row"><Link className="btn" to="/local-government-nepal/">Who decides what <Arrow /></Link></div>
          </div>
          <div className="local-grid">
            {LOCAL.map(([t, d], i) => (
              <div className="local-item" key={t} style={{ '--d': `${i * 50}ms` }}><span>{String(i + 1).padStart(2, '0')}</span><b>{t}</b><p>{d}</p></div>
            ))}
            <p className="small muted local-note">Some of the responsibilities the Constitution gives to local governments.</p>
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="civic-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="For every citizen" title="Know your leaders. Ask better." id="civic-title">
              Free, anonymous, in your browser. Share the results with your family and your tole.
            </SectionHead>
            <Link className="btn btn--ghost" to="/lab/">All tools <Arrow /></Link>
          </div>
          <ToolTiles items={CIVIC_TOOLS} />
        </div>
      </section>

      <section className="section" aria-labelledby="data-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Every vote counts" title="Some seats were won by five votes" id="data-title">
              Every seat from the last elections, sorted by winning margin.
            </SectionHead>
            <Link className="btn btn--ghost" to="/lab/vote-count/">How close was my area? <Arrow /></Link>
          </div>
          <MarginFinder limit={6} />
        </div>
      </section>

      <div className="bigword" aria-hidden="true"><div><span>NITI</span><i /><span>DATA</span><i /><span>ALGORITHM</span><i /><span>NITI</span><i /><span>DATA</span><i /><span>ALGORITHM</span><i /></div></div>

      <section className="section section--dark" aria-labelledby="pillars-title">
        <div className="container">
          <SectionHead eyebrow="What NiTi_LAB is about" title="Policy, data and the algorithm, made public" id="pillars-title">
            Three forces shape who leads Nepal. We explain all three, openly, so citizens are not left guessing.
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

      <VoterTools />

      <section className="section section--surface" aria-labelledby="lead-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Thinking of leading?" title="Good leaders prepare. Start here." id="lead-title">
              Free tools for anyone who wants to serve: in a ward, a party, a union or a campus.
            </SectionHead>
            <Link className="btn btn--ghost" to="/lab/">All tools <Arrow /></Link>
          </div>
          <ToolTiles items={TOOLS.slice(0, 4)} />
        </div>
      </section>

      <section className="section" aria-labelledby="reads-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Read" title="Plain-language guides" id="reads-title">Free to read and share, with sources.</SectionHead>
            <Link className="btn btn--ghost" to="/insights/">All insights <Arrow /></Link>
          </div>
          <div className="grid g3">
            {READS.map(([tag, t, d, to]) => (
              <article className="card post" key={to}>
                <span className="post-type">{tag}</span>
                <h3><Link to={to} className="stretched">{t}</Link></h3>
                <p>{d}</p>
                <div className="foot"><span className="text-link">Read <Arrow /></span></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="cal-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Election calendar" title="What is coming next" id="cal-title">
              <p>From local elections to campus unions and professional bodies.</p>
            </SectionHead>
            <div className="btn-row"><Link className="btn" to="/campaigns/">All elections <Arrow /></Link></div>
          </div>
          <ElectionCalendar />
        </div>
      </section>

      <ElectionTicker />
      <WorkShowcase />

      <section className="section work-band" id="work-with-us" aria-labelledby="ppm-title">
        <div className="container split">
          <div>
            <SectionHead eyebrow="For candidates and organisations" title="We prepare, present and manage leaders" id="ppm-title">
              <p>Our tools are free. Our professional work pays for them: strategy, data, media, social and training for candidates, parties and organisation panels, any lawful party, one client per race.</p>
            </SectionHead>
            <div className="btn-row"><Link className="btn" to="/services/">How we work <Arrow /></Link><Link className="btn btn--ghost" to="/contact/?topic=proposal">Get a proposal</Link></div>
          </div>
          <div className="ppm-mini">
            {PPM.map((p, i) => <div key={p.k}><span>0{i + 1}</span><b>{p.k}</b><p>{p.items.slice(0, 2).join(' · ')}</p></div>)}
          </div>
        </div>
        <p className="container small muted" style={{ marginTop: '1.5rem' }}>{SETTINGS.proposalPromise} · <Link to="/ethics/">Our rules for clean campaigns</Link></p>
      </section>

      <CTA title="Ask better. Vote better." text="Make your ward’s list of questions in one minute and share it with your tole."
        primary={{ to: '/lab/ward-needs/', label: 'What does my ward need?' }} secondary={{ to: '/lab/', label: 'All free tools' }} />
    </>
  )
}
