import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { PageHero, SectionHead, Photo, CTA } from '../components/UI'
import { Arrow, I } from '../components/Icons'

export const PILLARS = [
  { id: 'civic-education', n: '01', title: 'Civic Education & Public Engagement', track: 'public', photo: 'dialogue',
    intro: 'Content that helps people understand how democracy and government work, and how to take part.',
    provide: ['Research-backed explainers', 'Data stories and visualisations', 'Short videos and podcasts', 'Newsletters', 'Public-awareness campaigns', 'Workshops for schools, colleges and community groups'],
    who: 'Citizens, students, community organisations, and media partners who want accurate, accessible civic content.',
    funded: 'Grants, disclosed sponsorships and partnerships, plus fees for commissioned workshops. Published content is free to read and share.',
    research: 'Every explainer is built from a research brief, cites its sources and is reviewed for accuracy and balance before publication.',
    ctas: [{ to: '/insights/', label: 'Read our insights' }, { to: '/partner/#enquire', label: 'Sponsor or partner' }] },
  { id: 'campaigns', n: '02', title: 'Election Campaign Strategy & Execution', track: 'paid', photo: 'patan',
    intro: 'Full or modular campaign support for candidates who want to compete professionally and within the law. We start with local elections and also serve provincial and federal contests.',
    provide: ['Campaign strategy and planning', 'Messaging grounded in constituency research', 'Digital outreach strategy', 'Ground coordination and volunteer systems', 'Compliance guidance on election law and the Code of Conduct', 'Performance tracking and reporting'],
    who: 'Candidates contesting local, provincial or federal elections, including independents, who accept our ethics code.',
    funded: 'Project-based fees or retainers, agreed in writing before work starts.',
    research: 'Our research team supplies constituency profiles and policy evidence so campaigns argue on substance, not slogans.',
    ctas: [{ to: '/contact/?topic=campaign', label: 'Enquire about campaign support' }, { to: '/ethics/#nonpartisan', label: 'Who we will work with' }] },
  { id: 'cohorts', n: '03', title: 'Candidate-Preparation Cohorts', track: 'paid', photo: 'workshop',
    intro: 'Structured, multi-week programmes for people seriously considering standing for office, starting with a pilot cohort.',
    provide: ["Nepal's electoral system", 'Policy fundamentals', 'Public communication', 'Campaign planning and management', 'Ethics and integrity in public life', 'Constituency mapping'],
    who: 'Aspiring candidates, especially first-time and local-level contenders, from any party or none.',
    funded: 'Programme fees. We aim to offer need-based bursaries, funded by grants, so cost is not a barrier.',
    research: 'Cohort curricula are written from our policy research and updated after every election cycle.',
    ctas: [{ to: '/contact/?topic=cohort', label: 'Register interest in the next cohort' }] },
  { id: 'post-election', n: '04', title: 'Post-Election Support', track: 'paid', photo: 'valley',
    intro: 'Practical support that shortens the learning curve for newly elected representatives and strengthens established offices.',
    provide: ['Office management systems', 'Constituent-engagement and grievance-handling protocols', 'Research briefings on policy and legislation', 'Speech and statement support', 'Social media and communications strategy', 'Staff orientation'],
    who: 'Newly elected and sitting representatives at local, provincial and federal level, and their office teams.',
    funded: 'Monthly retainers or fixed packages.',
    research: 'Briefings draw on our independent research base, with sources shared so offices can verify them.',
    ctas: [{ to: '/contact/?topic=office', label: 'Discuss support for your office' }] }
]

const FUNDING = [
  ['Civic Education & Public Engagement', 'Public interest', 'Sponsorships, grants, partnerships, paid workshops'],
  ['Election Campaign Strategy & Execution', 'Professional service', 'Project-based fees or retainers'],
  ['Candidate-Preparation Cohorts', 'Professional service', 'Programme fees'],
  ['Post-Election Support', 'Professional service', 'Monthly retainers or packages'],
  ['Policy Research', 'Public interest (independent) or professional (commissioned)', 'Grants, commissioned studies']
]

export default function Services() {
  const { hash } = useLocation()
  const [active, setActive] = useState(() => PILLARS.find((p) => `#${p.id}` === hash)?.id || PILLARS[0].id)
  useEffect(() => { const p = PILLARS.find((x) => `#${x.id}` === hash); if (p) setActive(p.id) }, [hash])
  const cur = PILLARS.find((p) => p.id === active)
  return (
    <>
      <PageHero eyebrow="Services" title="Four pillars across the democratic continuum" photo="workshop"
        lede="From the first explainer a citizen reads to the first briefing a new representative receives, our services connect. Policy research runs through all of them.">
        <div className="hero-meta">
          {PILLARS.map((p) => <a className="chip" key={p.id} href={`#${p.id}`} onClick={() => setActive(p.id)}>{p.n} · {p.title.split(' ')[0]} {p.title.split(' ')[1]}</a>)}
          <a className="chip" href="#research">Policy research</a>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="pillars-title">
        {PILLARS.map((p) => <span key={p.id} id={p.id} style={{ position: 'relative', top: -40 }} />)}
        <div className="container">
          <SectionHead eyebrow="Service pillars" title="Choose a pillar to see the detail" id="pillars-title" />
          <div className="pillar-tabs">
            <div className="pillar-list" role="tablist" aria-label="Service pillars" aria-orientation="vertical">
              {PILLARS.map((p) => (
                <button key={p.id} role="tab" type="button" aria-selected={active === p.id} aria-controls="pillar-panel" onClick={() => { setActive(p.id); history.replaceState(null, '', `#${p.id}`) }}>
                  <span className="n">{p.n}</span><b>{p.title}</b>
                </button>
              ))}
            </div>
            <article className="pillar-body tab-panel" id="pillar-panel" role="tabpanel" key={cur.id} aria-label={cur.title}>
              <Photo name={cur.photo} className="media" sizes="(min-width: 980px) 900px, 100vw" />
              <div className="inner">
                <div className="tag-row"><span className={`tag ${cur.track === 'public' ? 'tag--public' : 'tag--paid'}`}>{cur.track === 'public' ? 'Public interest' : 'Professional service'}</span><span className="tag">Pillar {cur.n}</span></div>
                <h2 style={{ fontSize: 'clamp(1.7rem,3vw,2.4rem)' }}>{cur.title}</h2>
                <p className="lede">{cur.intro}</p>
                <div className="pillar-cols">
                  <div>
                    <h3>What we provide</h3>
                    <ul className="checklist">{cur.provide.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                  <dl className="kv">
                    <div><dt>Who it is for</dt><dd>{cur.who}</dd></div>
                    <div><dt>How it is funded</dt><dd>{cur.funded}</dd></div>
                  </dl>
                </div>
                <div className="note"><strong>Research link:</strong> {cur.research}</div>
                <div className="btn-row">{cur.ctas.map((c, i) => <Link key={c.to} className={`btn ${i ? 'btn--ghost' : ''}`} to={c.to}>{c.label} {!i && <Arrow />}</Link>)}</div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--dark" id="research" aria-labelledby="research-title">
        <div className="container">
          <SectionHead eyebrow="Cross-cutting" title="Policy research: the thread through every pillar" id="research-title">
            Independent and commissioned research, policy briefs, data analysis and knowledge products. Research is how we stay rigorous, and it connects informed citizens, prepared candidates and capable representatives.
          </SectionHead>
          <div className="grid g4">
            {[['01', 'For citizens', 'Evidence becomes explainers and data stories anyone can use.'], ['02', 'For campaigns', 'Constituency profiles and policy evidence inform messaging.'], ['03', 'For cohorts', 'Research becomes curricula on policy, systems and constituencies.'], ['04', 'For elected offices', 'Briefings and analysis support legislative and local decisions.']].map(([n, t, d], k) => (
              <div className="card card--dark" key={n} data-reveal style={{ '--d': `${k * 0.07}s` }}>
                <p className="card-num" style={{ color: '#ff8a9b' }}>→ {n}</p><h3>{t}</h3><p style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
          <div className="btn-row"><Link className="btn btn--light" to="/partner/#enquire">Commission research <Arrow /></Link><Link className="btn btn--ghost-light" to="/insights/#standards">Our research standards</Link></div>
        </div>
      </section>

      <section className="section section--surface" id="funding" aria-labelledby="funding-title">
        <div className="container">
          <SectionHead eyebrow="Transparency" title="How each part of our work is funded" id="funding-title">
            We publish our revenue model so you can see where money comes from and what it can and cannot buy.
          </SectionHead>
          <div className="table-wrap" style={{ maxHeight: 'none' }} data-reveal>
            <table className="data">
              <thead><tr><th scope="col">Pillar</th><th scope="col">Track</th><th scope="col">Revenue model</th></tr></thead>
              <tbody>{FUNDING.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td><span className={`tag ${b.startsWith('Public') ? 'tag--public' : 'tag--paid'}`}>{b}</span></td><td>{c}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: '1rem' }}>Fees are quoted per engagement. Funding sources are disclosed in our <Link to="/transparency/">public reports</Link>.</p>
        </div>
      </section>

      <section className="section" id="limits" aria-labelledby="limits-title">
        <div className="container split" style={{ alignItems: 'start' }}>
          <SectionHead eyebrow="Clear limits" title="What we will not do" id="limits-title">
            These limits apply to every client and every engagement, without exception.
          </SectionHead>
          <ul className="xlist" data-reveal style={{ fontSize: '1.05rem' }}>
            <li>Promise or guarantee any electoral outcome.</li>
            <li>Create or spread disinformation, deepfakes or fabricated claims about anyone.</li>
            <li>Run personal smear campaigns or use hate speech of any kind.</li>
            <li>Help any client breach election law, spending limits or the Code of Conduct.</li>
            <li>Produce paid political content that is not clearly identified as such.</li>
            <li>Misuse personal or voter data, or collect it without a lawful basis.</li>
            <li>Let paying clients influence our public-interest content or research findings.</li>
          </ul>
        </div>
      </section>
      <CTA title="Not sure which service fits? Tell us what you are working on." primary={{ to: '/contact/', label: 'Contact us' }} secondary={{ to: '/who-we-serve/', label: 'Find your starting point' }} />
    </>
  )
}
