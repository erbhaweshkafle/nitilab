import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHero, SectionHead, Tabs, CTA, PartyChip } from '../components/UI'
import { Quiz, ShareBar } from '../components/Interactive'
import { Arrow } from '../components/Icons'
import { party } from '../lib/parties'
import fed from '../data/fed2026-summary.json'

/* ───────── How your local government works ───────── */
const BODIES = {
  ward: { label: 'Ward committee', who: 'Ward chairperson + 4 ward members (5 people, all directly elected)', does: ['First point of contact for residents', 'Recommendations and certificates (residence, relationship, business, etc.)', 'Ward-level planning: residents propose projects for the annual plan', 'Monitoring small works and services in the ward'] },
  exec: { label: 'Executive', who: 'Mayor or chairperson, deputy, all ward chairs, plus women and Dalit or minority members elected by the assembly', does: ['Runs day-to-day government and implements laws and the budget', 'Delivers services: basic and secondary education, basic health, local roads, water supply', 'Prepares the annual budget and plan for the assembly', 'Manages staff and the municipal office'] },
  assembly: { label: 'Assembly (local legislature)', who: 'All elected representatives of the municipality or rural municipality', does: ['Makes local laws within the Constitution', 'Approves the annual budget and policies', 'Sets local taxes and fees', 'Holds the executive to account'] },
  judicial: { label: 'Judicial committee', who: 'Three members, coordinated by the deputy mayor or vice-chairperson', does: ['Settles specified local disputes, such as boundaries, water use and wages', 'Encourages mediation and reconciliation', 'Decisions can be appealed to the District Court'] }
}
const POWERS = ['Basic and secondary education', 'Basic health and sanitation', 'Local roads, rural roads and irrigation', 'Water supply and small hydropower', 'Local markets, environment and parks', 'Local taxes, fees and service charges', 'Disaster management', 'Agriculture and livestock services', 'Registration of births, deaths and marriages', 'Land and house records', 'Care for senior citizens and persons with disabilities', 'Local language, culture and statistics']

export function LocalGovernment() {
  const [b, setB] = useState('ward')
  const cur = BODIES[b]
  return (
    <>
      <PageHero eyebrow="Explainer · Civic education" crumbs="Insights / Explainer" photo="patan"
        title="How your local government works"
        lede="Since the Constitution of 2015, Nepal has three levels of government. The local level is the closest to you, and it decides many of the services you use every day.">
        <div className="hero-meta"><span className="chip">Published 12 December 2026</span><span className="chip">6 min read</span><span className="chip">Nonpartisan</span></div>
        <ShareBar title="How your local government works · NiTi_LAB" />
      </PageHero>
      <section className="section" aria-labelledby="lg-levels">
        <div className="container">
          <SectionHead eyebrow="The big picture" title="Three levels, one country" id="lg-levels">Each level has its own elected leaders, its own powers and its own budget. Some powers are shared.</SectionHead>
          <div className="grid g3">
            {[['Federal', '1 government', 'Federal Parliament: 275-member House of Representatives and 59-member National Assembly. Defence, foreign affairs, currency, national policy.'], ['Provincial', '7 governments', '550 provincial assembly members across Koshi, Madhesh, Bagmati, Gandaki, Lumbini, Karnali and Sudurpashchim.'], ['Local', '753 governments', '6 metropolitan cities, 11 sub-metropolitan cities, 276 municipalities and 460 rural municipalities, divided into 6,743 wards.']].map(([t, n, d], k) => (
              <div className="card" key={t} data-reveal style={{ '--d': `${k * 0.07}s`, borderTop: `4px solid ${['#0a192c', '#1d4ed8', '#c8102e'][k]}` }}>
                <p className="card-num">{n}</p><h3 style={{ fontSize: '1.6rem' }}>{t}</h3><p style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--surface" aria-labelledby="lg-bodies">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Inside a municipality" title="Who does what" id="lg-bodies">Choose a body to see who sits on it and what it is responsible for.</SectionHead>
            <Tabs label="Local bodies" value={b} onChange={setB} tabs={Object.entries(BODIES).map(([id, x]) => ({ id, label: x.label }))} />
          </div>
          <div className="c-panel" key={b} id={`panel-${b}`} role="tabpanel">
            <div><span className="eyebrow">{cur.label}</span><h3 style={{ fontSize: '1.5rem' }}>Who sits on it</h3><p className="muted">{cur.who}</p></div>
            <ul>{cur.does.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="lg-powers">
        <div className="container split" style={{ alignItems: 'start' }}>
          <SectionHead eyebrow="Powers" title="What your local government is responsible for" id="lg-powers">
            <p>Schedule 8 of the Constitution lists the exclusive powers of local governments. Schedule 9 lists powers shared by all three levels. Highlights include:</p>
            <p className="small muted">Source: Constitution of Nepal (2015), Part 17 and Schedules 8–9.</p>
          </SectionHead>
          <ul className="pill-list" data-reveal style={{ gap: '.6rem' }}>{POWERS.map((p) => <li key={p} style={{ background: 'var(--surface)' }}>{p}</li>)}</ul>
        </div>
      </section>
      <section className="section section--dark" aria-labelledby="lg-part">
        <div className="container">
          <SectionHead eyebrow="Take part" title="Five ways residents can shape local decisions" id="lg-part" />
          <ol className="principles" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', display: 'grid' }}>
            {[['Join ward-level planning', 'Wards collect project proposals from residents before the annual plan and budget.'], ['Attend public hearings', 'Local governments hold public hearings and social audits on spending and services.'], ['Use the grievance system', 'Raise complaints with the ward or municipal office and ask for a written response.'], ['Read the budget', 'Annual budgets and plans are approved by the assembly and are public documents.'], ['Vote, and follow up', 'Know who represents your ward and track what they promised.']].map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>
      <section className="section" aria-labelledby="lg-quiz">
        <div className="container narrow">
          <SectionHead eyebrow="Check what you learned" title="Civic quiz: six questions" id="lg-quiz" />
          <Quiz />
        </div>
      </section>
      <CTA title="Want a workshop on local government for your community?" primary={{ to: '/contact/?topic=civic', label: 'Ask about a workshop' }} secondary={{ to: '/nepal-local-election-2027/', label: '2027 local election guide' }} />
    </>
  )
}

/* ───────── Mixed electoral system ───────── */
export function ElectoralSystem() {
  const rows = fed.filter((d) => d.p !== 'ind')
  return (
    <>
      <PageHero eyebrow="Explainer · Elections" crumbs="Insights / Explainer" photo="valley"
        title="Nepal's mixed electoral system, explained"
        lede="When you vote for the House of Representatives or a provincial assembly, you get two ballots. One elects a local representative; the other decides how many seats each party gets nationally.">
        <div className="hero-meta"><span className="chip">Published 12 December 2026</span><span className="chip">7 min read</span><span className="chip">Nonpartisan</span></div>
        <ShareBar title="Nepal's mixed electoral system, explained · NiTi_LAB" />
      </PageHero>
      <section className="section" aria-labelledby="es-two">
        <div className="container">
          <SectionHead eyebrow="Two ballots" title="First-past-the-post + proportional representation" id="es-two" />
          <div className="tracks">
            <div className="track track--paid" data-reveal>
              <span className="tag tag--paid">Ballot 1 · FPTP</span>
              <h3 style={{ marginTop: '1rem', fontSize: '1.6rem' }}>Vote for a candidate</h3>
              <p className="muted">The candidate with the most votes in your constituency wins, even without a majority.</p>
              <dl><div><dt>House of Representatives</dt><dd><b>165</b> seats (60%), one per constituency</dd></div><div><dt>Provincial assemblies</dt><dd><b>330</b> seats; each federal constituency is split into two provincial ones, (A) and (B)</dd></div></dl>
            </div>
            <div className="track track--public" data-reveal style={{ '--d': '.1s' }}>
              <span className="tag tag--public">Ballot 2 · PR</span>
              <h3 style={{ marginTop: '1rem', fontSize: '1.6rem' }}>Vote for a party</h3>
              <p className="muted">Seats are shared out in proportion to each party's national vote, from closed lists that must include women and under-represented groups.</p>
              <dl><div><dt>House of Representatives</dt><dd><b>110</b> seats (40%), the whole country as one constituency</dd></div><div><dt>Threshold</dt><dd>A party needs at least <b>3%</b> of valid PR votes to win PR seats</dd></div></dl>
            </div>
          </div>
          <div className="grid g3" style={{ marginTop: '1.25rem' }}>
            {[['275', 'House of Representatives', '165 FPTP + 110 PR, five-year term'], ['550', 'Provincial assemblies', '330 FPTP + 220 PR across 7 provinces'], ['59', 'National Assembly', '56 elected by electoral colleges (8 per province) + 3 nominated; six-year terms']].map(([n, t, d], k) => (
              <div className="card" key={t} data-reveal style={{ '--d': `${k * 0.07}s` }}><p className="big-num">{n}</p><h3>{t}</h3><p style={{ margin: 0 }}>{d}</p></div>
            ))}
          </div>
          <div className="note note--blue">The Constitution requires that at least one-third of each party's members in the Federal Parliament and provincial assemblies are women. Local elections use first-past-the-post only, with reserved ward seats for women and Dalit women.</div>
        </div>
      </section>
      <section className="section section--surface" aria-labelledby="es-2026">
        <div className="container">
          <SectionHead eyebrow="Worked example · 2026" title="Vote share vs seat share in the 2026 House election" id="es-2026">
            FPTP tends to reward the leading party with more seats than its vote share; PR seats narrow the gap. Bars compare each party's share of PR votes with its share of all 275 seats.
          </SectionHead>
          <div className="panel" data-reveal>
            {rows.map((d) => {
              const vs = d.prShare
              const ss = (d.total / 275) * 100
              return (
                <div key={d.p} style={{ display: 'grid', gridTemplateColumns: 'minmax(140px,220px) 1fr', gap: '1rem', alignItems: 'center', padding: '.7rem 0', borderBottom: '1px solid var(--line)' }}>
                  <PartyChip code={d.p} label={party(d.p).short} sub={`${d.total} seats`} />
                  <div style={{ display: 'grid', gap: '.35rem' }}>
                    <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center' }}><div className="hbar" style={{ flex: 1 }}><span style={{ width: `${vs}%`, background: party(d.p).color, opacity: 0.45 }} /></div><span className="mono small" style={{ width: 120 }}>{vs.toFixed(1)}% votes</span></div>
                    <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center' }}><div className="hbar" style={{ flex: 1 }}><span style={{ width: `${ss}%`, background: party(d.p).color }} /></div><span className="mono small" style={{ width: 120 }}>{ss.toFixed(1)}% seats</span></div>
                  </div>
                </div>
              )
            })}
            <p className="small muted" style={{ marginTop: '1rem', marginBottom: 0 }}>Vote share is each party's official share of the national PR vote; seat share counts FPTP and PR seats together. Parties below the 3% threshold won no PR seats. Source: Election Commission of Nepal. <Link to="/elections/?tab=fed">Full 2026 results</Link>.</p>
          </div>
        </div>
      </section>
      <CTA title="Explore every result, constituency by constituency." primary={{ to: '/elections/', label: 'Open the election explorer' }} secondary={{ to: '/local-government-nepal/', label: 'How local government works' }} />
    </>
  )
}
