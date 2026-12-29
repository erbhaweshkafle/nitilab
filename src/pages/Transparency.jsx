import { Link } from 'react-router-dom'
import { PageHero, SectionHead, CTA } from '../components/UI'
import { Arrow } from '../components/Icons'

const TERMS = [
  ['Written scope and fee', 'Every engagement starts with a signed proposal: what we deliver, by when, who works on it and what it costs.'],
  ['Daily and weekly reports', 'Content published, reach, ad spend by platform, contacts made and what is planned next.'],
  ['Expense-ready ad reports', 'Paid media is itemised so you can include it in your election expense filing.'],
  ['Your data, your property', 'Content, lists and dashboards made for you belong to you. Lists you give us are deleted at the end.'],
  ['Confidential by default', 'We do not name clients publicly without written permission.'],
  ['Clear exit terms', 'Either side can end an engagement with notice. Work completed is handed over in full.']
]

export default function Transparency() {
  return (
    <>
      <PageHero eyebrow="Client charter" title="What you can expect from us, in writing"
        lede="Six terms that are part of every engagement, whatever its size." />
      <section className="section" aria-labelledby="terms-title">
        <div className="container">
          <SectionHead eyebrow="Our terms" title="How every engagement works" id="terms-title" />
          <div className="grid g3">
            {TERMS.map(([t, d], i) => (
              <article className="card" key={t}><span className="card-num">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p style={{ margin: 0 }}>{d}</p></article>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: '1.5rem' }}>See also our <Link to="/ethics/">ethics and compliance rules</Link>. <Link className="text-link" to="/ethics/#concerns">Raise a concern <Arrow /></Link></p>
        </div>
      </section>
      <CTA title="Ready to talk about your race?" primary={{ to: '/contact/?topic=proposal', label: 'Get a proposal' }} secondary={{ to: '/services/', label: 'Our services' }} />
    </>
  )
}
