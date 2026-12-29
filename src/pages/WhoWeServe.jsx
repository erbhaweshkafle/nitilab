import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { PageHero, SectionHead, Photo, Tabs, CTA } from '../components/UI'
import { Arrow } from '../components/Icons'

const AUD = [
  { id: 'candidates', label: 'Candidates', photo: 'patan', eyebrow: 'For candidates of any party or none', title: 'From ticket to victory speech',
    intro: 'For anyone contesting a ward, municipality, province or House seat, or a by-election. First-timers and incumbents alike.',
    items: ['A data brief for your exact area, down to ward and booth', 'Strategy, brand, manifesto and a message voters remember', 'Social pages, paid ads and media coverage, run daily', 'Speech, debate and interview coaching', 'Field team, volunteers and polling-day agents'],
    terms: 'Fixed-scope proposal and fee. One client per race. Your plans stay confidential.',
    ctas: [{ to: '/contact/?topic=proposal&role=The%20candidate', label: 'Get a proposal' }, { to: '/campaigns/local-election-2084/', label: 'Local elections 2084' }] },
  { id: 'parties', label: 'Parties and panels', photo: 'kathmanduAerial', eyebrow: 'For parties, panels and slates', title: 'Run many races as one campaign',
    intro: 'For party headquarters, provincial and district committees, and panels contesting organisation elections together.',
    items: ['Seat-by-seat targeting from results and margins', 'Central message with local adaptations', 'Content studio and paid media across many seats', 'Training for the whole slate and their teams', 'A war room with daily tracking and a crisis desk'],
    terms: 'Retainer or campaign fee, agreed in writing. A dedicated team for the whole slate.',
    ctas: [{ to: '/contact/?topic=proposal&role=A%20party%20or%20panel', label: 'Talk to us' }, { to: '/campaigns/party-conventions/', label: 'Party conventions' }] },
  { id: 'organisations', label: 'Organisation elections', photo: 'library', eyebrow: 'For candidates in member organisations', title: 'Win the vote that decides your sector',
    intro: 'For candidates and panels in NRNA, ICAN and ACAN, Nepal Bar, FNCCI and chambers, ECAN, trade unions, campus unions and associations.',
    items: ['Member or delegate map from the list you are entitled to use', 'Agenda research and a manifesto members respect', 'One-to-one outreach plans and content for every channel', 'Debate and presentation coaching', 'Convention-day and polling-day operations'],
    terms: 'Scoped to the size of the electorate. Diaspora campaigns run across countries and time zones.',
    ctas: [{ to: '/contact/?topic=proposal&role=An%20organisation', label: 'Get a proposal' }, { to: '/campaigns/', label: 'All organisation elections' }] },
  { id: 'offices', label: 'Elected offices', photo: 'valley', eyebrow: 'After the win', title: 'Keep the trust you won',
    intro: 'For mayors, chairs, ward offices and members who want their work seen and understood between elections.',
    items: ['First 100 days plan and communications', 'Social media and media relations for the office', 'Grievance and feedback systems', 'Annual progress reports and town halls'],
    terms: 'Monthly retainer or fixed package.',
    ctas: [{ to: '/contact/?topic=office', label: 'Discuss support for your office' }, { to: '/services/#office', label: 'See the service' }] }
]

export default function WhoWeServe() {
  const { hash } = useLocation()
  const [tab, setTab] = useState(() => AUD.find((a) => `#${a.id}` === hash)?.id || 'candidates')
  useEffect(() => { const a = AUD.find((x) => `#${x.id}` === hash); if (a) setTab(a.id) }, [hash])
  const a = AUD.find((x) => x.id === tab)
  return (
    <>
      <PageHero eyebrow="Who we serve" title="Who we work with" photo="patan"
        lede="Candidates, parties, organisation panels and elected offices. Choose the one that fits you to see what we do and how to start." />
      <section className="section" aria-labelledby="aud-title" id={tab}>
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Find your starting point" title="I am…" id="aud-title" />
            <Tabs size="lg" label="Audience" value={tab} onChange={(v) => { setTab(v); history.replaceState(null, '', `#${v}`) }} tabs={AUD.map((x) => ({ id: x.id, label: x.label }))} />
          </div>
          <div className="split tab-panel" key={a.id} id={`panel-${a.id}`} role="tabpanel" aria-labelledby={`tab-${a.id}`} style={{ alignItems: 'start' }}>
            <div>
              <span className="eyebrow">{a.eyebrow}</span>
              <h2>{a.title}</h2>
              <p className="lede">{a.intro}</p>
              <ul className="checklist" style={{ marginTop: '1.5rem' }}>{a.items.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="note">{a.terms}</div>
              <div className="btn-row">{a.ctas.map((c, i) => <Link key={c.to} className={`btn ${i ? 'btn--ghost' : ''}`} to={c.to}>{c.label} {!i && <Arrow />}</Link>)}</div>
            </div>
            <Photo name={a.photo} className="photo tall" />
          </div>
        </div>
      </section>
      <section className="section section--surface" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="At a glance" title="Four kinds of client, one team" id="all-title" />
          <div className="grid g4">
            {AUD.map((x, k) => (
              <button key={x.id} type="button" className="card" style={{ textAlign: 'left', cursor: 'pointer', font: 'inherit' }} data-reveal onClick={() => { setTab(x.id); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                <span className="card-num">{String(k + 1).padStart(2, '0')}</span>
                <h3>{x.label}</h3>
                <p>{x.intro}</p>
                <div className="foot"><span className="text-link">See what we do <Arrow /></span></div>
              </button>
            ))}
          </div>
        </div>
      </section>
      <CTA title="Not sure where you fit? Tell us about your election." primary={{ to: '/contact/?topic=proposal', label: 'Get a proposal' }} secondary={{ to: '/campaigns/', label: 'Elections we cover' }} />
    </>
  )
}
