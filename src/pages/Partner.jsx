import { PageHero, SectionHead } from '../components/UI'
import FormBuilder from '../components/FormBuilder'
import { Arrow } from '../components/Icons'

const WAYS = [
  ['media', 'Media houses and channels', 'TV, radio, print and online outlets: programme partnerships, election-night coverage and data journalism using our results tools.'],
  ['agencies', 'Agencies and studios', 'Advertising, design, video and production studios who want campaign work across the 2027 elections.'],
  ['research', 'Survey and data partners', 'Field survey teams and analysts in every province, working to our published methods.'],
  ['trainers', 'Trainers and specialists', 'Speech coaches, debate trainers, election-law experts and diaspora country leads.'],
  ['events', 'Venues, events and logistics', 'Venues, sound and stage, printing and transport for rallies, conventions and town halls.'],
  ['tech', 'Technology partners', 'Messaging platforms, data tools and app developers for field and volunteer work.']
]

export default function Partner() {
  return (
    <>
      <PageHero eyebrow="Partner with us" title="Build Nepal's 2027 campaigns with us" photo="valley"
        lede="Two major elections and hundreds of organisation elections are coming. We work with partners across media, production, research and events to deliver them.">
        <div className="btn-row"><a className="btn btn--light" href="#enquire">Become a partner <Arrow /></a></div>
      </PageHero>
      <section className="section" aria-labelledby="ways-title">
        <div className="container">
          <SectionHead eyebrow="Who we work with" title="Six kinds of partner" id="ways-title" />
          <div className="grid g3">
            {WAYS.map(([id, t, d], k) => (
              <article className="card" id={id} key={id}>
                <span className="card-num">{String(k + 1).padStart(2, '0')}</span>
                <h3>{t}</h3><p>{d}</p>
                <div className="foot"><a className="text-link" href="#enquire">Get in touch <Arrow /></a></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--surface" id="enquire" aria-labelledby="enq-title">
        <div className="container split split--top">
          <SectionHead eyebrow="Partner enquiry" title="Tell us what you offer" id="enq-title">
            <p>Every partner works to our ethics rules and confidentiality terms. We reply within two working days.</p>
          </SectionHead>
          <div className="form-card"><FormBuilder id="partner" /></div>
        </div>
      </section>
    </>
  )
}
