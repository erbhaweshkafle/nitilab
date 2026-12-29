import { Link } from 'react-router-dom'
import { PageHero, SectionHead, CTA } from '../components/UI'
import { Readiness } from '../components/Interactive'
import FormBuilder from '../components/FormBuilder'
import { Arrow } from '../components/Icons'
import { TRAINING } from '../lib/content'

export default function Training() {
  return (
    <>
      <PageHero eyebrow="Speech and media training" title="Confident on stage, on camera and in debate" photo="dialogue"
        lede="Practical coaching for candidates, spokespeople and campaign teams. Small groups or one-to-one, filmed and reviewed, in Nepali or English.">
        <div className="btn-row"><a className="btn btn--crimson" href="#book">Book training <Arrow /></a><a className="btn btn--ghost" href="#programmes">See programmes</a></div>
      </PageHero>

      <section className="section" id="programmes" aria-labelledby="prog-title">
        <div className="container">
          <SectionHead eyebrow={`${TRAINING.length} programmes`} title="Pick what you need" id="prog-title">Every programme ends with something you can use the next day.</SectionHead>
          <div className="grid g3">
            {TRAINING.map((t, i) => (
              <article className="card training" key={t.title}>
                <div className="card-top"><span className="card-num">{String(i + 1).padStart(2, '0')}</span><span className="tag">{t.format}</span></div>
                <h3>{t.title}</h3>
                <p>{t.detail}</p>
                <p className="training-out">You leave with</p>
                <ul className="checklist">{t.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="ready-title">
        <div className="container split split--top">
          <SectionHead eyebrow="Self-check" title="Are you ready to stand?" id="ready-title">
            <p>Eight honest statements. Your answers never leave your device.</p>
          </SectionHead>
          <Readiness />
        </div>
      </section>

      <section className="section" id="book" aria-labelledby="book-title">
        <div className="container split split--top">
          <SectionHead eyebrow="Book" title="Tell us who needs training" id="book-title">
            <p>We will suggest a programme and dates. In-house sessions for parties and organisations can be run anywhere in Nepal or online.</p>
            <p><Link className="text-link" to="/services/#training">Training as part of a campaign <Arrow /></Link></p>
          </SectionHead>
          <div className="form-card"><FormBuilder id="training" /></div>
        </div>
      </section>
      <CTA title="Training is better with a strategy behind it." text="Combine coaching with message research and a content plan." primary={{ to: '/contact/?topic=proposal', label: 'Get a full proposal' }} secondary={{ to: '/services/', label: 'All services' }} />
    </>
  )
}
