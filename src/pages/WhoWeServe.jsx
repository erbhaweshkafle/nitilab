import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { PageHero, SectionHead, Photo, Tabs, CTA } from '../components/UI'
import { Arrow, I } from '../components/Icons'

const AUD = [
  { id: 'citizens', label: 'Citizens', icon: I.book, photo: 'dialogue', eyebrow: 'For citizens', title: 'Understand how democracy works, and how to take part',
    intro: "Whether you are voting for the first time or want to follow your ward's decisions more closely, our civic content is written for you.",
    items: ['Plain-language explainers on elections, federalism and local government.', 'Data stories that show what public data says, with sources.', 'Short videos and a newsletter you can share.', 'Workshops for schools, colleges and community groups.'],
    terms: 'Free to use. Public-interest content is funded by grants and disclosed sponsorships, never by campaign clients.',
    ctas: [{ to: '/insights/', label: 'Read insights' }, { to: '/insights/#newsletter', label: 'Subscribe to the newsletter' }] },
  { id: 'candidates', label: 'Candidates', icon: I.megaphone, photo: 'patan', eyebrow: 'For aspiring and active candidates', title: 'Prepare seriously. Compete professionally.',
    intro: 'For first-time contenders and candidates in local, provincial or federal elections, from any party or none, who want to run lawful, ethical, well-organised campaigns.',
    items: ['Candidate-preparation cohorts: electoral system, policy, communication, campaign planning, ethics and constituency mapping.', 'Campaign strategy and execution: messaging, digital outreach, ground coordination and compliance guidance.', 'Constituency research to understand the people you want to represent.'],
    terms: 'Paid services, on written terms. We do not guarantee results: voters decide elections. Every client agrees to our ethics code before work starts.',
    ctas: [{ to: '/contact/?topic=cohort', label: 'Register for a cohort' }, { to: '/contact/?topic=campaign', label: 'Enquire about campaign support' }] },
  { id: 'representatives', label: 'Elected representatives', icon: I.building, photo: 'valley', eyebrow: 'For elected representatives', title: 'Turn a mandate into delivery',
    intro: 'For newly elected and sitting representatives, and the staff who run their offices. We help you set up systems that work from day one.',
    items: ['Office management systems and staff orientation.', 'Constituent-engagement and grievance-handling protocols.', 'Research briefings on policy, budgets and legislation.', 'Speech, statement and communications support.'],
    terms: 'Monthly retainers or fixed packages. Support for elected offices is disclosed in our public reports.',
    ctas: [{ to: '/contact/?topic=office', label: 'Discuss support for your office' }, { to: '/services/#post-election', label: 'See the service' }] },
  { id: 'institutions', label: 'Foundations, media & institutions', icon: I.globe, photo: 'library', eyebrow: 'For foundations, media and institutions', title: 'Advance governance quality with an independent partner',
    intro: 'For funders, newsrooms, civil-society organisations and democratic institutions that care about civic participation and good governance.',
    items: ['Commissioned research, policy briefs and data analysis.', 'Grant-funded civic-education programmes.', 'Content and data partnerships with media organisations.', 'Workshops and knowledge partnerships for institutions.'],
    terms: 'Grants, sponsorships and commissioned studies. Funders are named, and funding never buys editorial control of our public-interest work.',
    ctas: [{ to: '/partner/', label: 'Explore partnerships' }, { to: '/partner/#enquire', label: 'Commission research' }] }
]

export default function WhoWeServe() {
  const { hash } = useLocation()
  const [tab, setTab] = useState(() => AUD.find((a) => `#${a.id}` === hash)?.id || 'citizens')
  useEffect(() => { const a = AUD.find((x) => `#${x.id}` === hash); if (a) setTab(a.id) }, [hash])
  const a = AUD.find((x) => x.id === tab)
  return (
    <>
      <PageHero eyebrow="Who we serve" title="One continuum, four ways in" photo="patan"
        lede="Choose the description that fits you best. Each section explains what we offer, how it is funded and how to start." />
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
          <SectionHead eyebrow="At a glance" title="What each audience gets, and on what terms" id="all-title" />
          <div className="grid g4">
            {AUD.map((x, k) => (
              <button key={x.id} type="button" className="card" style={{ textAlign: 'left', cursor: 'pointer', font: 'inherit' }} data-reveal onClick={() => { setTab(x.id); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                <span className="card-num">{String(k + 1).padStart(2, '0')}</span>
                <h3>{x.label}</h3>
                <p>{x.intro}</p>
                <div className="foot"><span className={`tag ${k === 0 ? 'tag--public' : k === 3 ? 'tag--research' : 'tag--paid'}`}>{k === 0 ? 'Free' : k === 3 ? 'Grants & commissions' : 'Paid, written terms'}</span></div>
              </button>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
