import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bg, Credit, Photo, SectionHead, Counter, Tabs, CTA } from '../components/UI'
import { Hemicycle } from '../components/Charts'
import { Arrow, I } from '../components/Icons'
import { useCountdown } from '../lib/hooks'
import { DATES } from '../lib/site'
import fed from '../data/fed2026-summary.json'

const CONTINUUM = [
  { id: 'citizens', n: '1', title: 'Informed citizens', short: 'Clear, research-backed explanations of how democracy and government work, open to everyone.',
    gets: ['Plain-language explainers on elections, federalism and local government', 'Data stories built from public data, with sources', 'Short videos, podcasts and a newsletter', 'Workshops for schools, colleges and community groups'],
    link: { to: '/services/#civic-education', label: 'Civic Education & Public Engagement' } },
  { id: 'candidates', n: '2', title: 'Prepared candidates', short: 'Structured preparation and professional, lawful campaign support for people who choose to stand.',
    gets: ["Cohorts on Nepal's electoral system, policy, communication and ethics", 'Campaign strategy grounded in constituency research', 'Compliance guidance on election law and the Code of Conduct', 'One client per race, open on equal terms to any lawful candidate'],
    link: { to: '/services/#cohorts', label: 'Cohorts & campaign strategy' } },
  { id: 'reps', n: '3', title: 'Capable representatives', short: 'Systems, research and communications support that help elected offices turn mandates into delivery.',
    gets: ['Office management systems and staff orientation', 'Constituent-engagement and grievance-handling protocols', 'Research briefings on policy, budgets and legislation', 'Speech, statement and communications support'],
    link: { to: '/services/#post-election', label: 'Post-Election Support' } }
]

function HeroWidget() {
  const c = useCountdown(DATES.localTermsEnd)
  return (
    <aside className="glass widget" data-reveal style={{ '--d': '.25s' }} aria-label="Local election countdown">
      <div className="widget-title"><span>Local terms end · 19 May 2027</span><span className="live">Live</span></div>
      <div className="countdown" role="timer" aria-live="off">
        <div><b>{c.days}</b><span>Days</span></div>
        <div><b>{String(c.hours).padStart(2, '0')}</b><span>Hrs</span></div>
        <div><b>{String(c.minutes).padStart(2, '0')}</b><span>Min</span></div>
        <div><b>{String(c.seconds).padStart(2, '0')}</b><span>Sec</span></div>
      </div>
      <hr />
      <div className="mini-stats">
        <div><b>753</b><span>local governments to elect</span></div>
        <div><b>6,743</b><span>wards, each with 5 seats</span></div>
      </div>
      <Link className="btn btn--light btn--sm" style={{ marginTop: '1.2rem', width: '100%', justifyContent: 'center' }} to="/nepal-local-election-2027/">2027 local election guide <Arrow /></Link>
    </aside>
  )
}

export default function Home() {
  const [step, setStep] = useState('citizens')
  const cur = CONTINUUM.find((c) => c.id === step)
  const [track, setTrack] = useState('public')
  return (
    <>
      {/* 1 ── Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <Bg name="kathmanduAerial" eager />
        <Credit name="kathmanduAerial" />
        <div className="container hero-grid">
          <div>
            <span className="hero-kicker"><span className="dot" aria-hidden="true" />Independent · Nonpartisan · Research-led</span>
            <h1 id="hero-title" data-reveal>Casting a vote is necessary. <em>It is not sufficient.</em></h1>
            <p className="lede" data-reveal style={{ '--d': '.1s' }}>NiTi_LAB is a research, strategy and capacity-building organisation for democratic participation and effective governance in Nepal. We work across the whole continuum: informed citizens, prepared candidates and capable representatives.</p>
            <div className="btn-row" data-reveal style={{ '--d': '.2s' }}>
              <Link className="btn btn--crimson" to="/services/">Explore our work <Arrow /></Link>
              <Link className="btn btn--ghost-light" to="/elections/">Election data explorer</Link>
            </div>
          </div>
          <HeroWidget />
        </div>
      </section>

      <div className="trust" aria-hidden="true">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div key={k} style={{ display: 'flex', gap: '3rem' }}>
              <span>Nonpartisan by policy</span><span>Published code of conduct</span><span>Funding disclosed</span><span>One client per race</span><span>No promised outcomes</span><span>Sources shown</span><span>Corrections made openly</span><span>Kamalpokhari, Kathmandu</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2 ── Continuum */}
      <section className="section" aria-labelledby="continuum-title">
        <div className="container">
          <SectionHead eyebrow="The problem we work on" title="Democracy doesn't end at the ballot box" id="continuum-title">
            A healthy democracy needs three things at once. Most work in Nepal serves one of them. We connect all three, with policy research running underneath.
          </SectionHead>
          <div className="continuum" role="tablist" aria-label="The democratic continuum">
            {CONTINUUM.map((c) => (
              <button key={c.id} className="c-step" role="tab" aria-selected={step === c.id} aria-controls="continuum-panel" onClick={() => setStep(c.id)} type="button" data-reveal>
                <span className="node">{c.n}</span>
                <h3>{c.title}</h3>
                <p>{c.short}</p>
              </button>
            ))}
          </div>
          <div className="c-panel" id="continuum-panel" role="tabpanel" key={cur.id}>
            <div>
              <span className="eyebrow">Stage {cur.n} · {cur.title}</span>
              <h3 style={{ fontSize: '1.6rem' }}>What we provide at this stage</h3>
              <p className="muted">{cur.short}</p>
              <Link className="text-link" to={cur.link.to}>{cur.link.label} <Arrow /></Link>
            </div>
            <ul>{cur.gets.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
          <div className="research-rail" data-reveal>
            <span style={{ width: 22, height: 22, display: 'inline-flex', color: '#8a5a00', flex: 'none' }}>{I.chart}</span>
            <span><strong>Policy research runs beneath every stage.</strong> Evidence shapes what citizens learn, what candidates propose and what representatives deliver. <Link to="/services/#research">How research connects our work</Link></span>
          </div>
        </div>
      </section>

      {/* 3 ── Pillars bento */}
      <section className="section section--surface" aria-labelledby="pillars-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="What we do" title="Four service pillars, one evidence base" id="pillars-title">
              Each pillar serves a different stage of democratic life. All four draw on the same independent research, under one published ethical code.
            </SectionHead>
            <Link className="btn btn--ghost" to="/services/">All services <Arrow /></Link>
          </div>
          <div className="bento">
            <article className="card feature" data-reveal>
              <Photo name="dialogue" className="media" sizes="(min-width: 900px) 50vw, 100vw" />
              <div className="body">
                <div className="tag-row"><span className="tag tag--public">Public interest</span></div>
                <p className="card-num" style={{ color: '#ff8a9b' }}>01</p>
                <h3>Civic Education &amp; Public Engagement</h3>
                <p>Research-backed explainers, data stories, short videos and newsletters that build civic literacy, free to read and share.</p>
                <div className="foot"><Link className="btn btn--light btn--sm stretched" to="/services/#civic-education">Civic education <Arrow /></Link></div>
              </div>
            </article>
            {[
              ['02', 'Election Campaign Strategy & Execution', 'Messaging, digital outreach, ground coordination and compliance guidance for lawful, ethical campaigns.', '/services/#campaigns', I.megaphone],
              ['03', 'Candidate-Preparation Cohorts', 'Structured training in policy, communication, campaign planning, ethics and constituency mapping.', '/services/#cohorts', I.users],
              ['04', 'Post-Election Support', 'Office systems, constituent-engagement protocols, research briefings and speech support for elected offices.', '/services/#post-election', I.building]
            ].map(([n, t, d, to, ic], k) => (
              <article className="card" key={n} data-reveal style={{ '--d': `${k * 0.08}s` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><div className="card-icon">{ic}</div><span className="tag tag--paid" style={{ alignSelf: 'start' }}>Professional service</span></div>
                <p className="card-num">{n}</p>
                <h3>{t}</h3>
                <p>{d}</p>
                <div className="foot"><Link className="text-link stretched" to={to}>Learn more <Arrow /></Link></div>
              </article>
            ))}
            <article className="card research" data-reveal>
              <div className="card-icon" style={{ background: '#fff0c8', color: '#8a5a00' }}>{I.chart}</div>
              <p className="card-num">Cross-cutting</p>
              <h3>Policy research is not a fifth silo</h3>
              <p>Our researchers brief every pillar: civic explainers, cohort curricula, campaign messages tested against evidence, and briefings for elected offices.</p>
              <div className="foot"><Link className="text-link stretched" to="/services/#research">How research runs through our work <Arrow /></Link></div>
            </article>
          </div>
        </div>
      </section>

      {/* 4 ── Scale */}
      <section className="section section--dark photo-section" aria-labelledby="scale-title">
        <Bg name="himalaya" />
        <Credit name="himalaya" />
        <div className="container">
          <SectionHead eyebrow="Why it matters" title="Democracy in Nepal is delivered locally, at scale" id="scale-title">
            Federalism brought government closer to people, and created tens of thousands of elected roles with steep learning curves. We start where that need is greatest: local elections and local governance.
          </SectionHead>
          <dl className="stats" data-reveal>
            <div className="stat"><dt className="visually-hidden">Local governments</dt><dd style={{ margin: 0 }}><b><Counter to={753} /></b><span className="lbl">local governments</span></dd></div>
            <div className="stat"><dt className="visually-hidden">Wards</dt><dd style={{ margin: 0 }}><b><Counter to={6743} /></b><span className="lbl">wards across the country</span></dd></div>
            <div className="stat"><dt className="visually-hidden">Local posts</dt><dd style={{ margin: 0 }}><b><Counter to={35097} /></b><span className="lbl">local posts filled in 2022</span></dd></div>
            <div className="stat"><dt className="visually-hidden">House seats</dt><dd style={{ margin: 0 }}><b><Counter to={275} /></b><span className="lbl">members of the House of Representatives</span></dd></div>
          </dl>
          <p className="small" style={{ marginTop: '2rem' }}>Sources: Constitution of Nepal (2015); Election Commission of Nepal, 2022 local election results.</p>
        </div>
      </section>

      {/* 5 ── Election snapshot */}
      <section className="section" aria-labelledby="snap-title">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Election data · New" title="A sourced, nonpartisan view of every result" id="snap-title">
              Explore party-by-party results for the 2022 local and provincial elections and the March 2026 House of Representatives election. Search any of 753 local levels or 165 constituencies, compare provinces and find the closest races.
            </SectionHead>
            <ul className="checklist" data-reveal>
              <li>Interactive hemicycles and party tables</li>
              <li>Province filters, search, sorting and closest-race finder</li>
              <li>Drill down by province, district and local level</li>
              <li>Every figure sourced to the Election Commission of Nepal</li>
            </ul>
            <div className="btn-row"><Link className="btn" to="/elections/">Open the explorer <Arrow /></Link><Link className="btn btn--ghost" to="/election-map/">Explore by place</Link></div>
          </div>
          <div className="panel" data-reveal style={{ '--d': '.15s' }}>
            <h3>House of Representatives, 5 March 2026</h3>
            <p className="sub">275 seats · 165 first-past-the-post + 110 proportional</p>
            <Hemicycle data={fed} total={275} label="House of Representatives 2026" />
          </div>
        </div>
      </section>

      {/* 6 ── Two tracks */}
      <section className="section section--surface" aria-labelledby="tracks-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="How we keep our work honest" title="Public-interest work and paid services are kept apart" id="tracks-title">
              Two clearly separated tracks. Knowing which is which helps you judge everything we publish and everything we offer.
            </SectionHead>
            <Tabs label="Choose a track" value={track} onChange={setTrack} tabs={[{ id: 'public', label: 'Track 1 · Public interest' }, { id: 'paid', label: 'Track 2 · Professional' }, { id: 'both', label: 'Compare' }]} />
          </div>
          <div className="tracks" key={track}>
            {(track === 'public' || track === 'both') && (
              <div className="track track--public tab-panel">
                <span className="tag tag--public">Track 1</span>
                <h3 style={{ marginTop: '1rem', fontSize: '1.6rem' }}>Public-interest work</h3>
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
                <h3 style={{ marginTop: '1rem', fontSize: '1.6rem' }}>Professional services</h3>
                <p className="muted">Campaign, cohort, office-support and commissioned-research services for paying clients.</p>
                <dl>
                  <div><dt>Includes</dt><dd>Campaign strategy, candidate cohorts, post-election office support and commissioned studies.</dd></div>
                  <div><dt>Funded by</dt><dd>Project fees, programme fees and retainers, on written terms.</dd></div>
                  <div><dt>Safeguard</dt><dd>Clients cannot commission or influence our public-interest content. Engagements are disclosed in public reports.</dd></div>
                </dl>
              </div>
            )}
            {track !== 'both' && (
              <div className="track tab-panel" style={{ background: 'var(--paper)' }}>
                <span className="tag">The firewall</span>
                <h3 style={{ marginTop: '1rem', fontSize: '1.6rem' }}>What never crosses the line</h3>
                <ul className="xlist" style={{ marginTop: '1.2rem' }}>
                  <li>Campaign clients funding civic content</li>
                  <li>Paying clients editing research findings</li>
                  <li>Campaign messaging on NiTi_LAB's own channels</li>
                  <li>Undisclosed funders or clients</li>
                </ul>
                <Link className="text-link" style={{ marginTop: '1.4rem' }} to="/ethics/#separation">Read the separation rules <Arrow /></Link>
              </div>
            )}
          </div>
          <p className="firewall">Separate staffing · separate funding · separate editorial decisions</p>
        </div>
      </section>

      {/* 7 ── Ethics */}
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

      {/* 8 ── Roadmap */}
      <section className="section" aria-labelledby="road-title">
        <div className="container">
          <SectionHead eyebrow="Roadmap" title="How we plan to grow" id="road-title">
            Start with local elections and civic content, then expand into structured candidate training and long-term support for elected offices.
          </SectionHead>
          <div className="timeline">
            {[
              ['Phase 1 · Year 1', 'Foundation', 0.9, ['Regular civic content: explainers, videos, data visualisations and podcasts', 'Professional campaign services for the 2027 local elections', 'A first pilot candidate cohort']],
              ['Phase 2 · Years 2–3', 'Expansion', 0.55, ['Multi-month cohorts on policy, communication, campaigns, ethics and constituency work', 'Post-election support packages for newly elected representatives', 'A steady stream of independent policy research']],
              ['Phase 3', 'Institutionalisation', 0.25, ['Long-term relationships with elected offices', 'A knowledge partner for democratic institutions, media and civil society']]
            ].map(([w, t, p, items], k) => (
              <div className="phase" key={t} data-reveal style={{ '--d': `${k * 0.1}s` }}>
                <span className="when">{w}</span>
                <h3>{t}</h3>
                <div className="bar"><span style={{ '--w': p }} /></div>
                <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9 ── Insights */}
      <section className="section section--surface" aria-labelledby="insights-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Insights" title="Research and explainers" id="insights-title">Free to read, with sources and funding disclosed.</SectionHead>
            <Link className="btn btn--ghost" to="/insights/">All insights <Arrow /></Link>
          </div>
          <div className="grid g3">
            {[
              ['Explainer', "Nepal's 2027 local elections: what candidates and voters should know", '/nepal-local-election-2027/', '2027', 'linear-gradient(135deg,#0a192c,#1d4ed8)'],
              ['Explainer', 'How your local government works', '/local-government-nepal/', '753', 'linear-gradient(135deg,#7a0f20,#c8102e)'],
              ['Explainer', "Nepal's mixed electoral system, explained", '/electoral-system-nepal/', '165+110', 'linear-gradient(135deg,#0f3d2e,#0f7a4d)']
            ].map(([tag, t, to, g, bg], k) => (
              <article className="card post" key={to} data-reveal style={{ '--d': `${k * 0.08}s` }}>
                <div className="thumb" style={{ background: bg }}><span className="glyph">{g}</span></div>
                <div className="body">
                  <div className="tag-row"><span className="tag">{tag}</span></div>
                  <h3><Link to={to} className="stretched" style={{ color: 'inherit', textDecoration: 'none' }}>{t}</Link></h3>
                  <div className="meta"><span className="status-dot">Published</span><span>Dec 2026</span></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
