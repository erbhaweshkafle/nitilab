import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Photo, SectionHead, Counter, Tabs, CTA } from '../components/UI'
import { Hemicycle } from '../components/Charts'
import { FindRep, HaveYourSay, Quiz, Readiness, HeroFind } from '../components/Interactive'
import { Arrow } from '../components/Icons'
import { daysUntil } from '../lib/hooks'
import { DATES } from '../lib/site'
import fed from '../data/fed2026-summary.json'

const CONTINUUM = [
  { id: 'citizens', n: '01', title: 'Informed citizens', short: 'Clear, research-backed explanations of how democracy and government work, open to everyone.',
    gets: ['Plain-language explainers on elections, federalism and local government', 'Data stories built from public data, with sources', 'Short videos, podcasts and a newsletter', 'Workshops for schools, colleges and community groups'],
    link: { to: '/services/#civic-education', label: 'Civic education' } },
  { id: 'candidates', n: '02', title: 'Prepared candidates', short: 'Structured preparation and professional, lawful campaign support for people who choose to stand.',
    gets: ["Cohorts on Nepal's electoral system, policy, communication and ethics", 'Campaign strategy grounded in constituency research', 'Compliance guidance on election law and the Code of Conduct', 'One client per race, open on equal terms to any lawful candidate'],
    link: { to: '/services/#cohorts', label: 'Cohorts and campaign strategy' } },
  { id: 'reps', n: '03', title: 'Capable representatives', short: 'Systems, research and communications support that help elected offices turn mandates into delivery.',
    gets: ['Office management systems and staff orientation', 'Constituent-engagement and grievance-handling protocols', 'Research briefings on policy, budgets and legislation', 'Speech, statement and communications support'],
    link: { to: '/services/#post-election', label: 'Post-election support' } }
]

const PILLARS = [
  ['01', 'Public interest', 'Civic Education & Public Engagement', 'Research-backed explainers, data stories, short videos and newsletters that build civic literacy. Free to read and share.', '/services/#civic-education'],
  ['02', 'Professional service', 'Election Campaign Strategy & Execution', 'Messaging, digital outreach, ground coordination and compliance guidance for lawful, ethical campaigns.', '/services/#campaigns'],
  ['03', 'Professional service', 'Candidate-Preparation Cohorts', 'Structured training in policy, communication, campaign planning, ethics and constituency mapping.', '/services/#cohorts'],
  ['04', 'Professional service', 'Post-Election Support', 'Office systems, constituent-engagement protocols, research briefings and speech support for elected offices.', '/services/#post-election']
]

function CivicTools() {
  const [tool, setTool] = useState('quiz')
  const best = (() => { try { return localStorage.getItem('nl_quiz_best') } catch { return null } })()
  const INFO = {
    quiz: { kicker: 'Civic quiz', title: 'How well do you know your local government?', meta: ['6 questions', 'About 2 minutes', 'No sign-up'],
      learn: ['How many people your ward elects', 'Who must be represented on ward committees', 'How the House of Representatives is elected', 'When the next local terms end'] },
    ready: { kicker: 'Self-check', title: 'Am I ready to stand for office?', meta: ['8 statements', 'About 1 minute', 'Private to you'],
      learn: ['Where you are strong already', 'The three gaps to close first', 'Which support fits your stage', 'Answers never leave your device'] }
  }[tool]
  return (
    <section className="section" id="tools" aria-labelledby="tools-title">
      <div className="container">
        <div className="head-row">
          <SectionHead eyebrow="Civic tools" title="Learn by doing" id="tools-title">Interactive, nonpartisan and free. Nothing to sign up for.</SectionHead>
          <Tabs label="Choose a tool" value={tool} onChange={setTool} tabs={[{ id: 'quiz', label: 'Civic quiz' }, { id: 'ready', label: 'Am I ready to stand?' }]} />
        </div>
        <div className="tool-layout" key={tool}>
          <aside className="tool-info tab-panel">
            <span className="tool-kicker">{INFO.kicker}</span>
            <h3>{INFO.title}</h3>
            <ul className="tool-meta">{INFO.meta.map((m) => <li key={m}>{m}</li>)}</ul>
            <p className="tool-learn-title">{tool === 'quiz' ? 'You will learn' : 'You will see'}</p>
            <ul className="checklist">{INFO.learn.map((l) => <li key={l}>{l}</li>)}</ul>
            {tool === 'quiz' && best && <p className="tool-best">Your best score: <b>{best}/6</b></p>}
          </aside>
          <div className="tool-main tab-panel" role="tabpanel" id={`panel-${tool}`} aria-labelledby={`tab-${tool}`}>
            {tool === 'quiz' ? <Quiz /> : <Readiness />}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const [step, setStep] = useState('citizens')
  const cur = CONTINUUM.find((c) => c.id === step)
  const [track, setTrack] = useState('public')
  const days = daysUntil(DATES.localTermsEnd)
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container">
          <div className="hero-grid">
          <div className="hero-copy">
          <span className="eyebrow">Independent · Nonpartisan · Research-led</span>
          <h1 id="hero-title"><span className="line">Casting a vote</span> <span className="line">is necessary.</span> <span className="accent line">It is not sufficient.</span></h1>
          <p className="lede">An independent, nonpartisan institution helping citizens, candidates and elected representatives make Nepal's democracy work better.</p>
          <div className="btn-row">
            <Link className="btn" to="/elections/">See election results <Arrow /></Link>
            <Link className="btn btn--ghost" to="/insights/">Read our explainers</Link>
          </div>
          </div>
          <HeroFind />
          </div>
          <div className="fact-cards">
            <div className="fact"><span className="fact-k">Local governments</span><b>753</b><span>elect new leaders in 2027</span></div>
            <div className="fact"><span className="fact-k">Wards</span><b>6,743</b><span>each with five elected seats</span></div>
            <div className="fact fact--red"><span className="fact-k">Local terms end</span><b>{days}<small> days</small></b><span>on 19 May 2027</span></div>
          </div>
        </div>
      </section>

      <div className="container hero-band">
        <Photo name="kathmanduAerial" className="photo band" eager sizes="(min-width: 1240px) 1200px, 100vw" position="center 60%" />
      </div>

      <section className="section" id="find" aria-labelledby="find-title">
        <div className="container">
          <SectionHead eyebrow="For citizens" title="Who represents you?" id="find-title">
            Type your municipality or rural municipality to see your mayor or chair, your deputy, and the members elected from your district.
          </SectionHead>
          <FindRep />
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="continuum-title">
        <div className="container">
          <SectionHead eyebrow="The problem we work on" title="Democracy doesn't end at the ballot box" id="continuum-title">
            A healthy democracy needs all three. We work across the whole continuum.
          </SectionHead>
          <div className="continuum" role="tablist" aria-label="The democratic continuum">
            {CONTINUUM.map((c) => (
              <button key={c.id} className="c-step" role="tab" aria-selected={step === c.id} aria-controls="continuum-panel" onClick={() => setStep(c.id)} type="button">
                <span className="node">{c.n}</span>
                <h3>{c.title}</h3>
                <p>{c.short}</p>
              </button>
            ))}
          </div>
          <div className="c-panel" id="continuum-panel" role="tabpanel" key={cur.id}>
            <div>
              <h3>What we provide for {cur.title.toLowerCase()}</h3>
              <Link className="text-link" to={cur.link.to}>{cur.link.label} <Arrow /></Link>
            </div>
            <ul className="checklist">{cur.gets.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
          <p className="research-rail"><strong>Policy research runs beneath every stage.</strong> Evidence shapes what citizens learn, what candidates propose and what representatives deliver. <Link to="/services/#research">How research connects our work</Link></p>
        </div>
      </section>

      <CivicTools />

      <section className="section section--surface" aria-labelledby="pillars-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="What we do" title="Four service pillars, one evidence base" id="pillars-title">
              One evidence base and one public ethics code behind every service.
            </SectionHead>
            <Link className="btn btn--ghost" to="/services/">How we help <Arrow /></Link>
          </div>
          <div className="pillar-grid">
            <Photo name="dialogue" className="photo pillar-photo" sizes="(min-width: 900px) 40vw, 100vw" />
            <div className="grid g2">
              {PILLARS.map(([n, tag, t, d, to], k) => (
                <article className="card" key={n} data-reveal style={{ '--d': `${k * 0.06}s` }}>
                  <div className="card-top"><span className="card-num">{n}</span><span className={`tag ${k === 0 ? 'tag--public' : 'tag--paid'}`}>{tag}</span></div>
                  <h3><Link className="stretched" to={to}>{t}</Link></h3>
                  <p>{d}</p>
                  <div className="foot"><span className="text-link">Learn more <Arrow /></span></div>
                </article>
              ))}
            </div>
          </div>
          <p className="research-rail"><strong>Policy research is not a fifth silo.</strong> Our researchers brief every pillar: civic explainers, cohort curricula, campaign messages tested against evidence, and briefings for elected offices. <Link to="/services/#research">See how</Link></p>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="scale-title">
        <div className="container">
          <SectionHead eyebrow="Why it matters" title="Democracy in Nepal is delivered locally, at scale" id="scale-title">
            Federalism created tens of thousands of elected roles. We start where the need is greatest: local government.
          </SectionHead>
          <dl className="stats" data-reveal>
            <div className="stat"><dt>Local governments</dt><dd><Counter to={753} /></dd></div>
            <div className="stat"><dt>Wards across the country</dt><dd><Counter to={6743} /></dd></div>
            <div className="stat"><dt>Local posts filled in 2022</dt><dd><Counter to={35097} /></dd></div>
            <div className="stat"><dt>Members of the House</dt><dd><Counter to={275} /></dd></div>
          </dl>
          <p className="source">Sources: Constitution of Nepal (2015); Election Commission of Nepal, 2022 local election results.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="snap-title">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Election data" title="A sourced, nonpartisan view of every result" id="snap-title">
              Every result from 2022 and 2026, searchable by local level, constituency and province.
            </SectionHead>
            <div className="btn-row"><Link className="btn" to="/elections/">Open the explorer <Arrow /></Link><Link className="btn btn--ghost" to="/election-map/">Explore by place</Link></div>
          </div>
          <div className="panel" data-reveal>
            <h3>House of Representatives, 5 March 2026</h3>
            <p className="sub">275 seats: 165 first-past-the-post and 110 proportional</p>
            <Hemicycle data={fed} total={275} label="House of Representatives 2026" />
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="tracks-title">
        <div className="container">
          <SectionHead eyebrow="How we keep our work honest" title="Public-interest work and paid services are kept apart" id="tracks-title">
            Separate staffing, funding and editorial decisions.
          </SectionHead>
          <Tabs label="Choose a track" value={track} onChange={setTrack} tabs={[{ id: 'public', label: 'Public interest' }, { id: 'paid', label: 'Paid services' }, { id: 'both', label: 'Compare' }]} />
          <div className="tracks" key={track}>
            {(track === 'public' || track === 'both') && (
              <div className="track track--public tab-panel">
                <span className="tag tag--public">Track 1</span>
                <h3>Public-interest work</h3>
                <p className="muted">Civic education and independent policy research, published openly for everyone.</p>
                <dl>
                  <div><dt>Includes</dt><dd>Explainers, data stories, videos, newsletters, independent research and policy briefs.</dd></div>
                  <div><dt>Funded by</dt><dd>Grants, disclosed sponsorships and partnerships. Never by campaign clients.</dd></div>
                  <div><dt>Safeguard</dt><dd>Funders have no editorial control. Sponsors are named on the work they support.</dd></div>
                </dl>
              </div>
            )}
            {(track === 'paid' || track === 'both') && (
              <div className="track track--paid tab-panel">
                <span className="tag tag--paid">Track 2</span>
                <h3>Professional services</h3>
                <p className="muted">Campaign, cohort, office-support and commissioned-research services for paying clients.</p>
                <dl>
                  <div><dt>Includes</dt><dd>Campaign strategy, candidate cohorts, post-election office support and commissioned studies.</dd></div>
                  <div><dt>Funded by</dt><dd>Project fees, programme fees and retainers, on written terms.</dd></div>
                  <div><dt>Safeguard</dt><dd>Clients cannot commission or influence our public-interest content. Engagements are disclosed in public reports.</dd></div>
                </dl>
              </div>
            )}
            {track !== 'both' && (
              <div className="track track--rule tab-panel">
                <span className="tag">The line we hold</span>
                <h3>What never crosses between tracks</h3>
                <ul className="xlist">
                  <li>Campaign clients funding civic content</li>
                  <li>Paying clients editing research findings</li>
                  <li>Campaign messaging on NiTi_LAB's own channels</li>
                  <li>Undisclosed funders or clients</li>
                </ul>
                <Link className="text-link" to="/ethics/#separation">Read the separation rules <Arrow /></Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="ethics-title">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Ethics & compliance" title="Our commitments are public, so you can hold us to them" id="ethics-title">
              How we work matters as much as what we deliver.
            </SectionHead>
            <div className="btn-row"><Link className="btn btn--light" to="/ethics/">Read the ethics code <Arrow /></Link><Link className="btn btn--ghost-light" to="/transparency/">Public reporting</Link></div>
          </div>
          <ol className="principles" data-reveal>
            <li><h3>Nonpartisan</h3><p>We do not endorse or campaign for any party or candidate.</p></li>
            <li><h3>Within the law</h3><p>All work complies with Nepal's election laws and the Election Commission's Code of Conduct.</p></li>
            <li><h3>No promised outcomes</h3><p>We improve preparation and professionalism. Voters decide elections.</p></li>
            <li><h3>Truthful</h3><p>No disinformation, deepfakes, fabricated content or personal smears.</p></li>
          </ol>
        </div>
      </section>

      <section className="section" id="have-your-say" aria-labelledby="say-title">
        <div className="container split" style={{ alignItems: 'start' }}>
          <SectionHead eyebrow="Have your say" title="Tell us what Nepal needs explained" id="say-title">
            <p>Vote on our next explainer, suggest a research topic or ask a question. Every submission is read by our research team.</p>
          </SectionHead>
          <HaveYourSay />
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="insights-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Insights" title="Research and explainers" id="insights-title">Free to read, with sources and funding disclosed.</SectionHead>
            <Link className="btn btn--ghost" to="/insights/">All insights <Arrow /></Link>
          </div>
          <div className="grid g3">
            {[
              ['Explainer', "Nepal's 2027 local elections: what candidates and voters should know", 'Where the election date stands, what is elected across 753 local governments, and how to prepare.', '/nepal-local-election-2027/'],
              ['Explainer', 'How your local government works', 'Wards, municipalities and rural municipalities: who is responsible for what, and how to take part.', '/local-government-nepal/'],
              ['Explainer', "Nepal's mixed electoral system, explained", 'How first-past-the-post and proportional representation work together, with 2026 as a worked example.', '/electoral-system-nepal/']
            ].map(([tag, t, d, to], k) => (
              <article className="card post" key={to} data-reveal style={{ '--d': `${k * 0.06}s` }}>
                <span className="post-type">{tag} · December 2026</span>
                <h3><Link to={to} className="stretched">{t}</Link></h3>
                <p>{d}</p>
                <div className="foot"><span className="text-link">Read <Arrow /></span></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
