import { Link } from 'react-router-dom'
import { PageHero, SectionHead, SubNav, CTA } from '../components/UI'
import { Arrow } from '../components/Icons'
import { CONTACT } from '../lib/site'

const CODE = [
  ['Nonpartisan as an institution', 'NiTi_LAB does not endorse, fund or campaign for any party or candidate. Our public-interest work is balanced and party-neutral.'],
  ['Lawful in every engagement', "We comply with Nepal's election laws, the Election Commission's Code of Conduct, spending limits and all applicable regulations, and require clients to do the same."],
  ['No promised outcomes', 'We help candidates prepare and campaign professionally. We never promise or imply that our services can guarantee an election result.'],
  ['Truthful communication', 'We do not create or spread disinformation, deepfakes, fabricated quotes or misleading claims about anyone.'],
  ['Respect and dignity', 'We do not produce hate speech or content that targets people for their caste, ethnicity, religion, gender, region or identity.'],
  ['Separation of tracks', 'Public-interest content and research are kept separate from paid services, in staffing, funding and editorial decisions.'],
  ['Funding transparency', 'We disclose who funds our public-interest work and report on paid engagements in periodic public reports.'],
  ['Conflicts declared and managed', 'Staff and specialists declare conflicts of interest. We do not advise competing candidates in the same race.'],
  ['Data handled lawfully', "We collect and use personal data only with a lawful basis, keep it secure and never sell it, in line with Nepal's privacy law."],
  ['Right to decline', 'We may decline or end any engagement that would breach this code, without penalty to our public-interest work.']
]
const RULES = [
  ['Open on equal terms', 'Professional services are available to any lawful candidate, of any party or independent, who accepts this code. Terms do not depend on party affiliation.'],
  ['One client per race', 'We do not advise competing candidates for the same seat.'],
  ['Disclosed', 'Campaign and elected-office clients are listed in our periodic public reports.'],
  ['No institutional endorsements', "Working with a client is not an endorsement. Our staff do not speak for clients in NiTi_LAB's name."],
  ['Neutral public voice', "NiTi_LAB's own publications, newsletter and social channels never carry campaign messaging."]
]
const SEP = [
  ['Work covered', 'Civic education, independent research', 'Campaigns, cohorts, office support, commissioned research'],
  ['Funding', 'Grants, disclosed sponsorships, partnerships', 'Client fees and retainers on written terms'],
  ['Editorial control', 'NiTi_LAB alone', 'Agreed with the client, within this code'],
  ['Labelling', 'Funder named on each output', 'Commissioned outputs labelled as commissioned'],
  ['Disclosure', 'Funders listed in public reports', 'Clients listed in public reports']
]

export default function Ethics() {
  return (
    <>
      <PageHero eyebrow="Ethics & compliance" title="Our code of conduct, in public" photo="durbar"
        lede="All our services operate under a clear ethical code emphasising transparency, legal compliance and the public interest. We publish it so citizens, clients and partners can hold us to it." />
      <SubNav items={[{ id: 'code', label: 'Ten commitments' }, { id: 'nonpartisan', label: 'Nonpartisan policy' }, { id: 'separation', label: 'Separation of tracks' }, { id: 'compliance', label: 'Legal status' }, { id: 'concerns', label: 'Raise a concern' }]} />
      <section className="section" id="code" aria-labelledby="code-title">
        <div className="container">
          <SectionHead eyebrow="The code" title="Ten commitments" id="code-title">Every staff member, specialist and client agrees to these before work starts.</SectionHead>
          <ol className="commitments">{CODE.map(([t, d], k) => <li key={t} data-reveal style={{ '--d': `${(k % 2) * 0.06}s` }}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>
      <section className="section section--dark" id="nonpartisan" aria-labelledby="np-title">
        <div className="container split" style={{ alignItems: 'start' }}>
          <SectionHead eyebrow="Nonpartisan policy" title="How we work with candidates while staying neutral" id="np-title">
            Offering campaign services and remaining nonpartisan are compatible when the rules are clear and public. Ours are:
          </SectionHead>
          <ol className="principles" data-reveal>{RULES.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>
      <section className="section section--surface" id="separation" aria-labelledby="sep-title">
        <div className="container">
          <SectionHead eyebrow="Separation of public-interest work and paid services" title="A clear line, kept in practice" id="sep-title" />
          <div style={{ overflowX: 'auto' }} data-reveal>
            <table className="matrix">
              <thead><tr><th scope="col">Safeguard</th><th scope="col">Public-interest track</th><th scope="col">Professional-services track</th></tr></thead>
              <tbody>{SEP.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section" id="compliance" aria-labelledby="comp-title">
        <div className="container split" style={{ alignItems: 'start' }}>
          <SectionHead eyebrow="Legal compliance" title="Registration and regulatory status" id="comp-title" />
          <div data-reveal>
            <p className="lede" style={{ color: 'var(--ink)' }}>NiTi_LAB is being registered as a private company in Nepal. We will publish our registration number, tax registration and any regulatory clearances required for our activities here as soon as they are issued.</p>
            <p className="muted">Every campaign engagement includes compliance guidance, and our contracts require clients to follow the law and the Election Commission's Code of Conduct.</p>
          </div>
        </div>
      </section>
      <section className="section section--surface" id="concerns" aria-labelledby="concern-title">
        <div className="container">
          <div className="cta" style={{ background: 'var(--crimson)' }} data-reveal>
            <span className="eyebrow" style={{ color: '#fff' }}>Accountability</span>
            <h2 id="concern-title">Raise a concern</h2>
            <p style={{ color: '#ffe3e8' }}>If you believe NiTi_LAB, a member of our team or someone working on our behalf has breached this code, please tell us. Concerns are reviewed by senior leadership independently of the team involved, and we will not penalise anyone for raising a concern in good faith.</p>
            <p style={{ color: '#ffe3e8' }}>We will acknowledge your message and report on the number and nature of concerns, without identifying anyone, in our public reports.</p>
            <div className="btn-row">
              <a className="btn btn--light" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Ethics concern')}`}>Email “Ethics concern” <Arrow /></a>
              <Link className="btn btn--ghost-light" to="/contact/?topic=ethics">Use the contact form</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
