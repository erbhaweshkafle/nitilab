import { Link } from 'react-router-dom'
import { PageHero, SectionHead, CTA, Counter } from '../components/UI'
import { MarginFinder, DataBriefBuilder } from '../components/Campaign'
import { Arrow } from '../components/Icons'
import { SETTINGS } from '../lib/content'

const PRODUCTS = [
  ['Ward and booth brief', 'Every result, margin and turnout figure for your area since 2017, with a plain-language read of the race.', 'Local, provincial and House candidates'],
  ['Voter roll profile', 'How many voters, by age band and gender, from published Election Commission statistics.', 'Campaign planning and targeting'],
  ['Member and delegate map', 'Your organisation’s voters grouped by region, firm, chapter or year, from the list you are entitled to use.', 'NRNA, ICAN, Bar, FNCCI, ECAN, unions'],
  ['Opinion surveys', 'Phone and face-to-face surveys with a published method, sample size and margin of error.', 'Message testing and ticket decisions'],
  ['Social listening', 'What people say about you, your opponents and the issues across platforms, every day.', 'Campaign war rooms'],
  ['Live dashboards', 'Your team sees contacts, reach, spend and turnout in one place, updated daily.', 'Every campaign client']
]

export default function DataHub() {
  return (
    <>
      <PageHero eyebrow="Voter data" title="Know where your votes are"
        lede="Free tools built on public results, and data briefs that go down to ward, booth and member level for your race.">
        <div className="btn-row"><Link className="btn btn--crimson" to="/contact/?topic=databrief">Request a data brief <Arrow /></Link><a className="btn btn--ghost" href="#preview">Try a free preview</a></div>
      </PageHero>

      <section className="section section--tight" aria-label="Key numbers">
        <div className="container">
          <dl className="stats stats--light">
            {SETTINGS.stats.map((s) => <div className="stat" key={s.k}><dt>{s.k}</dt><dd><Counter to={s.v} suffix={s.suffix || ''} /></dd></div>)}
          </dl>
          <p className="source">Sources: Election Commission of Nepal; Constitution of Nepal.</p>
        </div>
      </section>

      <section className="section section--surface" id="preview" aria-labelledby="preview-title">
        <div className="container">
          <SectionHead eyebrow="Free preview" title="What does the data say about your area?" id="preview-title">
            Pick any municipality or rural municipality to see its 2022 result, the winning margin and the 2026 House picture in its district.
          </SectionHead>
          <DataBriefBuilder />
        </div>
      </section>

      <section className="section" id="margins" aria-labelledby="margins-title">
        <div className="container">
          <SectionHead eyebrow="Close races" title="The seats that were nearly lost" id="margins-title">
            Sorted by winning margin. Filter by province. These are the races where a better campaign changes the result.
          </SectionHead>
          <MarginFinder limit={15} />
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="products-title">
        <div className="container">
          <SectionHead eyebrow="Data products" title="What we prepare for clients" id="products-title" />
          <div className="grid g3">
            {PRODUCTS.map(([t, d, f], i) => (
              <article className="card" key={t}><span className="card-num">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p><p className="small muted" style={{ margin: 0 }}>For: {f}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="lawful-title">
        <div className="container split">
          <SectionHead eyebrow="Handled lawfully" title="Data you can defend in public" id="lawful-title">
            <p>We use published results and voter-roll statistics, our own surveys, and lists you are entitled to use for your own organisation. We work with aggregates wherever we can, and we follow Nepal's Individual Privacy Act, 2075, which requires consent before personal information is used for a new purpose.</p>
          </SectionHead>
          <ul className="checklist checklist--dark">
            <li>No buying, selling or scraping of personal data</li>
            <li>Client lists stay with the client and are deleted after the engagement</li>
            <li>Survey methods, sample sizes and margins of error are always stated</li>
            <li>Access to raw data is limited to the people working on your race</li>
          </ul>
        </div>
      </section>

      <CTA title="Get the numbers for your race." text="Ward, booth, member or country level. Delivered as a report and a live dashboard." primary={{ to: '/contact/?topic=databrief', label: 'Request a data brief' }} secondary={{ to: '/elections/', label: 'Free results explorer' }} />
    </>
  )
}
