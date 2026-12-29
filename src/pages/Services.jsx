import { Link } from 'react-router-dom'
import { PageHero, SectionHead, CTA, SubNav, Accordion } from '../components/UI'
import { ServiceGrid, PackageCards } from '../components/Campaign'
import { Arrow } from '../components/Icons'
import { FAQS } from '../lib/content'

const WONT = [
  'Run fake accounts, bots or paid troll networks',
  'Create disinformation, deepfakes or personal smears',
  'Buy, sell or scrape personal data without a lawful basis',
  'Work for two competitors in the same race',
  'Hide online ad spending from election expense reports',
  'Promise a result. Voters decide elections.'
]

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="One team for the whole campaign" photo="dialogue"
        lede="Twelve services that work together: research and data, strategy, media, social, paid ads, video, polling, training, field and polling day. Take one, or take the lot.">
        <div className="btn-row"><Link className="btn btn--crimson" to="/contact/?topic=proposal">Get a proposal <Arrow /></Link><a className="btn btn--ghost" href="#packages">See packages</a></div>
      </PageHero>
      <SubNav items={[{ id: 'all', label: 'Services' }, { id: 'packages', label: 'Packages' }, { id: 'how', label: 'How we work' }, { id: 'limits', label: 'What we won’t do' }, { id: 'faq', label: 'FAQ' }]} />

      <section className="section" id="all" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Twelve services" title="What you get" id="all-title">Each service lists exactly what we deliver, so you can compare like for like.</SectionHead>
          <ServiceGrid detailed />
        </div>
      </section>

      <section className="section section--surface" id="packages" aria-labelledby="pkg-title">
        <div className="container">
          <SectionHead eyebrow="Packages" title="Three ways to work with us" id="pkg-title" center>Tailored after a free discovery call. You pay for the scope you need, not a template.</SectionHead>
          <PackageCards />
        </div>
      </section>

      <section className="section" id="how" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Clear scope, daily reporting, no surprises" id="how-title" />
          <div className="grid g4">
            {[
              ['Discovery call', 'Free, 30 minutes. We learn the race and you learn how we work.'],
              ['Written proposal', 'Scope, team, timeline and fee in writing, usually within two working days.'],
              ['Kick-off in a week', 'Data brief, strategy workshop and a shared war-room channel.'],
              ['Daily and weekly reports', 'What was done, what it reached, what it cost, and what is next.']
            ].map(([t, d], i) => (
              <article className="card" key={t}><span className="card-num">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p style={{ margin: 0 }}>{d}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark" id="limits" aria-labelledby="limits-title">
        <div className="container split">
          <SectionHead eyebrow="Our line" title="What we will not do, for any fee" id="limits-title">
            <p>These rules protect you as much as voters. A Code of Conduct breach or a data scandal can end a campaign.</p>
          </SectionHead>
          <ul className="xlist xlist--dark">{WONT.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="container split split--top">
          <SectionHead eyebrow="FAQ" title="Before you ask" id="faq-title" />
          <Accordion items={FAQS} />
        </div>
      </section>

      <CTA title="Tell us about your race." text="We reply with a scope and fee, usually within two working days." primary={{ to: '/contact/?topic=proposal', label: 'Get a proposal' }} secondary={{ to: '/campaigns/', label: 'Elections we cover' }} />
    </>
  )
}
