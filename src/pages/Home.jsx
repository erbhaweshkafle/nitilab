import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bg, Credit, Photo, SectionHead, Counter, Tabs, CTA } from '../components/UI'
import { Hemicycle } from '../components/Charts'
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

export default function Home() {
  const [step, setStep] = useState('citizens')
  const cur = CONTINUUM.find((c) => c.id === step)
  const [track, setTrack] = useState('public')
  const days = daysUntil(DATES.localTermsEnd)
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <Bg name="kathmanduAerial" eager />
        <Credit name="kathmanduAerial" />
        <div className="container">
          <span className="eyebrow">Independent · Nonpartisan · Research-led</span>
          <h1 id="hero-title" data-reveal>Casting a vote is necessary. <span className="accent">It is not sufficient.</span></h1>
          <p className="lede" data-reveal style={{ '--d': '.08s' }}>NiTi_LAB is a research, strategy and capacity-building organisation for democratic participation and effective governance in Nepal, working across the whole continuum: informed citizens, prepared candidates and capable representatives.</p>
          <div className="btn-row" data-reveal style={{ '--d': '.16s' }}>
            <Link className="btn btn--crimson" to="/services/">Explore our work <Arrow /></Link>
            <Link className="btn btn--ghost-light" to="/elections/">Election data</Link>
          </div>
          <dl className="hero-facts" data-reveal style={{ '--d': '.24s' }}>
            <div><dt>Local governments</dt><dd>753</dd></div>
            <div><dt>Wards</dt><dd>6,743</dd></div>
            <div><dt>Days until local terms end</dt><dd>{days}</dd></div>
            <div><dt>Next local election</dt><dd>2027</dd></div>
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="continuum-title">
        <div className="container">
          <SectionHead eyebrow="The problem we work on" title="Democracy doesn't end at the ballot box" id="continuum-title">
            A healthy democracy needs three things at once. Most work in Nepal serves one of them. We connect all three, with policy research underneath.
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

      <section className="section section--surface" aria-labelledby="pillars-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="What we do" title="Four service pillars, one evidence base" id="pillars-title">
              Each pillar serves a different stage of democratic life. All four draw on the same independent research, under one published ethical code.
            </SectionHead>
            <Link className="btn btn--ghost" to="/services/">All services <Arrow /></Link>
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

      <section className="section section--dark photo-section" aria-labelledby="scale-title">
        <Bg name="himalaya" />
        <Credit name="himalaya" />
        <div className="container">
          <SectionHead eyebrow="Why it matters" title="Democracy in Nepal is delivered locally, at scale" id="scale-title">
            Federalism brought government closer to people and created tens of thousands of elected roles with steep learning curves. We start where that need is greatest: local elections and local governance.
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
              Party-by-party results for the 2022 local and provincial elections and the March 2026 House of Representatives election. Search any of 753 local levels or 165 constituencies, compare provinces and find the closest races.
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
            Two separate tracks, with separate staffing, funding and editorial decisions. Knowing which is which helps you judge everything we publish and offer.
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
              We exist to strengthen democratic quality. The way we work matters as much as what we deliver.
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

      <section className="section" aria-labelledby="road-title">
        <div className="container">
          <SectionHead eyebrow="Roadmap" title="How we plan to grow" id="road-title">
            Start with local elections and civic content, then expand into structured candidate training and long-term support for elected offices.
          </SectionHead>
          <div className="timeline">
            {[
              ['Phase 1 · Year 1', 'Foundation', ['Regular civic content: explainers, videos, data visualisations and podcasts', 'Professional campaign services for the 2027 local elections', 'A first pilot candidate cohort']],
              ['Phase 2 · Years 2–3', 'Expansion', ['Multi-month cohorts on policy, communication, campaigns, ethics and constituency work', 'Post-election support packages for newly elected representatives', 'A steady stream of independent policy research']],
              ['Phase 3', 'Institutionalisation', ['Long-term relationships with elected offices', 'A knowledge partner for democratic institutions, media and civil society']]
            ].map(([w, t, items], k) => (
              <div className="phase" key={t} data-reveal style={{ '--d': `${k * 0.08}s` }}>
                <span className="when">{w}</span>
                <h3>{t}</h3>
                <ul className="checklist">{items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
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
