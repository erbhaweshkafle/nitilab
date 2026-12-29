import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PageHero, SectionHead, CTA, Seg } from '../components/UI'
import { ElectionCards, ElectionCalendar, ServiceGrid } from '../components/Campaign'
import FormBuilder from '../components/FormBuilder'
import { Arrow } from '../components/Icons'
import { ELECTIONS, ELECTIONS_AS_OF, electionBySlug, campaignPath, proposalLink } from '../lib/content'

export function CampaignsHub() {
  const cats = useMemo(() => ['All', ...Array.from(new Set(ELECTIONS.map((e) => e.category)))], [])
  const [cat, setCat] = useState('All')
  const list = ELECTIONS.filter((e) => cat === 'All' || e.category === cat)
  return (
    <>
      <PageHero eyebrow="Elections we cover" title="If it has a ballot, we can help you win it"
        lede="From ward seats and the House to NRNA, ICAN, Nepal Bar, FNCCI, trade unions and campus unions. Every electorate is different, so every plan is too." />
      <section className="section" aria-labelledby="types-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow={`${ELECTIONS.length} election types`} title="Choose your election" id="types-title" />
            <Seg label="Filter by type" value={cat} onChange={setCat} options={cats} />
          </div>
          <ElectionCards items={list} />
        </div>
      </section>
      <section className="section section--surface" aria-labelledby="cal-title">
        <div className="container split split--top">
          <SectionHead eyebrow="Calendar" title="What is due next" id="cal-title">
            <p>Dates as of {ELECTIONS_AS_OF}. Estimated dates are worked out from term lengths and updated when announced.</p>
          </SectionHead>
          <ElectionCalendar />
        </div>
      </section>
      <CTA title="Not on the list? We probably cover it." text="Cooperatives, sports federations, school management committees, user groups: if your organisation holds an election, talk to us."
        primary={{ to: '/contact/?topic=proposal', label: 'Tell us about it' }} secondary={{ to: '/services/', label: 'Our services' }} />
    </>
  )
}

export function CampaignType() {
  const { slug } = useParams()
  const e = electionBySlug(slug)
  if (!e) {
    return (
      <section className="page-hero not-found"><div className="container narrow">
        <span className="eyebrow">Not found</span><h1>We could not find that election.</h1>
        <div className="btn-row" style={{ justifyContent: 'center' }}><Link className="btn" to="/campaigns/">All elections</Link></div>
      </div></section>
    )
  }
  const others = ELECTIONS.filter((x) => x.slug !== e.slug && x.category === e.category).concat(ELECTIONS.filter((x) => x.slug !== e.slug && x.category !== e.category)).slice(0, 3)
  return (
    <>
      <section className="hero etype-hero" aria-labelledby="etype-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">{e.category} · <Link to="/campaigns/">Elections we cover</Link></span>
            <h1 id="etype-title">{e.name}</h1>
            {e.ne && <p className="hero-ne" lang="ne">{e.ne}</p>}
            <p className="lede">{e.intro}</p>
            <div className="btn-row">
              <Link className="btn btn--crimson" to={proposalLink({ election: e.slug, services: e.help })}>Get a proposal for this election <Arrow /></Link>
              <a className="btn btn--ghost" href="#plan">See the plan</a>
            </div>
          </div>
          <aside className="etype-card" aria-label="Key facts">
            <div className="etype-next"><span className={`status-pill s-${e.status.toLowerCase().replace(/\s+/g, '-')}`}>{e.status}</span><b>{e.next}</b></div>
            <dl className="etype-dl">
              <div><dt>Electorate</dt><dd>{e.voters}</dd></div>
              <div><dt>What is elected</dt><dd>{e.seats}</dd></div>
            </dl>
            {e.facts.length > 0 && (
              <dl className="etype-kpis">
                {e.facts.map((f) => <div key={f.k}><dd>{f.v}</dd><dt>{f.k}</dt></div>)}
              </dl>
            )}
            <p className="etype-note">{e.dateNote}</p>
          </aside>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="stakes-title">
        <div className="container split split--top">
          <SectionHead eyebrow="What decides it" title="What it takes to win" id="stakes-title" />
          <ol className="principles principles--light">
            {e.stakes.map((s, i) => <li key={i}><p>{s}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section" id="plan" aria-labelledby="plan-title">
        <div className="container">
          <SectionHead eyebrow="The plan" title={`How we run your ${e.chip} campaign`} id="plan-title" />
          <ol className="timeline-h">
            {e.phases.map((p) => <li key={p.when}><span className="when">{p.when}</span><p>{p.what}</p></li>)}
          </ol>
          <h3 className="sub-h">Services for this election</h3>
          <ServiceGrid ids={e.help} />
        </div>
      </section>

      <section className="section section--surface" id="proposal" aria-labelledby="prop-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Get started" title="Request a proposal" id="prop-title">
              <p>Tell us about your race. We reply with a scope and fee, usually within two working days. Everything you share stays confidential.</p>
            </SectionHead>
            {e.sources.length > 0 && (
              <div className="sources">
                <h3>Sources</h3>
                <ul>{e.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
              </div>
            )}
          </div>
          <div className="form-card">
            <FormBuilder id="proposal" initial={{ election: e.name }} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="more-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Also covered" title="Other elections" id="more-title" />
            <Link className="btn btn--ghost" to="/campaigns/">All elections <Arrow /></Link>
          </div>
          <ElectionCards items={others} />
        </div>
      </section>
    </>
  )
}
