import { Link } from 'react-router-dom'
import { PageHero, SectionHead } from '../components/UI'
import EnquiryForm from '../components/Form'
import { Arrow, I } from '../components/Icons'

const WAYS = [
  ['civic', 'Public interest', 'Fund civic education', 'Support explainers, data stories, videos or a newsletter series through a grant or disclosed sponsorship. Your support is credited; editorial control stays with us.', I.book],
  ['commission', 'Commissioned', 'Commission research', 'Policy briefs, data analysis and studies on governance, participation and elections, scoped to your question, with publication terms agreed at the start.', I.chart],
  ['media', 'Public interest', 'Media partnerships', 'Co-produce explainers and data journalism with newsrooms, with shared sourcing standards and clear attribution.', I.megaphone],
  ['knowledge', 'Public interest', 'Knowledge partnerships', 'Serve as a knowledge partner to democratic institutions and civil society on governance quality and civic participation.', I.globe],
  ['workshops', 'Paid workshop', 'Workshops', 'Civic-literacy and governance workshops for schools, colleges, staff teams and community organisations.', I.users],
  ['bursaries', 'Public interest', 'Cohort bursaries', 'Fund places on candidate-preparation cohorts for people who could not otherwise afford them, widening who can prepare to serve.', I.scale]
]
const TOPICS = [
  { id: 'civic', label: 'Fund or sponsor civic education' }, { id: 'research', label: 'Commission research' },
  { id: 'media', label: 'Media or content partnership' }, { id: 'knowledge', label: 'Knowledge partnership' },
  { id: 'workshop', label: 'Workshop for my organisation' }, { id: 'bursary', label: 'Fund cohort bursaries' }
]

export default function Partner() {
  return (
    <>
      <PageHero eyebrow="Partnerships & commissioned research" title="Work with an independent partner on governance quality" photo="valley"
        lede="For foundations, media organisations, civil society and democratic institutions. We combine rigorous research with the practical knowledge that comes from working alongside candidates and elected offices.">
        <div className="btn-row"><a className="btn btn--light" href="#enquire">Start a conversation <Arrow /></a><a className="btn btn--ghost-light" href="#process">How commissioning works</a></div>
      </PageHero>
      <section className="section" aria-labelledby="ways-title">
        <div className="container">
          <SectionHead eyebrow="Ways to partner" title="How organisations work with us" id="ways-title" />
          <div className="grid g3">
            {WAYS.map(([id, tag, t, d, ic], k) => (
              <article className="card" id={id} key={id} data-reveal style={{ '--d': `${(k % 3) * 0.06}s` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}><div className="card-icon">{ic}</div><span className={`tag ${tag === 'Commissioned' ? 'tag--research' : tag === 'Paid workshop' ? 'tag--paid' : 'tag--public'}`}>{tag}</span></div>
                <h3>{t}</h3><p>{d}</p>
                <div className="foot"><a className="text-link" href="#enquire">Enquire <Arrow /></a></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--surface" id="process" aria-labelledby="proc-title">
        <div className="container">
          <SectionHead eyebrow="Commissioning process" title="From question to findings" id="proc-title">A clear, written process protects both the quality of the work and our independence.</SectionHead>
          <ol className="steps">
            {[['Enquiry', 'Tell us your question, audience and timeline using the form below.'], ['Scoping conversation', 'We discuss methods, data sources and what can realistically be answered.'], ['Proposal and terms', 'A written proposal sets out scope, budget, timeline, ownership and publication rights.'], ['Research and review', 'We carry out the work, share progress and review findings for accuracy.'], ['Delivery', 'You receive the outputs. Commissioned work is always labelled as commissioned if published.']].map(([t, d], k) => (
              <li key={t} data-reveal style={{ '--d': `${k * 0.07}s` }}><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section" aria-labelledby="ind-title">
        <div className="container">
          <SectionHead eyebrow="Independence safeguards" title="What funding can and cannot buy" id="ind-title" />
          <div className="compare">
            <div className="card can" data-reveal>
              <h3>Funding can</h3>
              <ul className="checklist">{['Make specific public-interest work possible.', 'Set the topic and scope of commissioned research.', 'Secure credit as a named funder or partner.'].map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="card cannot" data-reveal style={{ '--d': '.1s' }}>
              <h3>Funding cannot</h3>
              <ul className="xlist">{['Change the findings of our research.', 'Direct our public-interest content for or against any party or candidate.', 'Remain undisclosed in our public reports.'].map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--paper2" id="enquire" aria-labelledby="form-title">
        <div className="container split" style={{ alignItems: 'start' }}>
          <SectionHead eyebrow="Start a conversation" title="Partnership and research enquiries" id="form-title">
            <p>We aim to reply within five working days. You can also write to <a href="mailto:nitilab@nitilabnepal.com">nitilab@nitilabnepal.com</a>.</p>
            <p className="small muted">Prefer to talk first? <Link to="/contact/">See all contact options</Link>.</p>
          </SectionHead>
          <div className="form-card"><EnquiryForm topics={TOPICS} subjectPrefix="Partnership enquiry" topicLabel="Type of partnership" /></div>
        </div>
      </section>
    </>
  )
}
