import { Link } from 'react-router-dom'
import { PageHero, SectionHead, CTA } from '../components/UI'
import { I } from '../components/Icons'

const COVER = [
  ['Activities and impact', 'What we published, who we trained and supported, and what we learned, measured against our impact aims.', I.chart],
  ['Funding sources', 'Grant-makers, sponsors and partners who funded our public-interest work.', I.book],
  ['Clients', 'Campaign and elected-office clients, by name, and commissioned research clients where terms allow.', I.users],
  ['Revenue mix', 'The share of income from each source, so the balance between public-interest and paid work is visible.', I.scale],
  ['Ethics and corrections', 'Concerns raised, how they were handled, and corrections made to our published work.', I.shield],
  ['Governance', 'Changes to our leadership, ethics code or registration status.', I.building]
]

export default function Transparency() {
  return (
    <>
      <PageHero eyebrow="Public reporting" title="Reporting on what we do, and who pays for it"
        lede="We committed to regular public reporting on our activities and impact. This is where those reports will be published." />
      <section className="section" aria-labelledby="cover-title">
        <div className="container">
          <SectionHead eyebrow="What we will publish" title="Each report will cover" id="cover-title" />
          <div className="grid g3">
            {COVER.map(([t, d, ic], k) => <div className="card" key={t} data-reveal style={{ '--d': `${(k % 3) * 0.06}s` }}><span className="card-num">{String(k + 1).padStart(2, '0')}</span><h3>{t}</h3><p style={{ margin: 0 }}>{d}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section section--surface" aria-labelledby="arch-title">
        <div className="container">
          <SectionHead eyebrow="Report archive" title="Published reports" id="arch-title" />
          <div className="table-wrap" style={{ maxHeight: 'none' }} data-reveal>
            <table className="data">
              <thead><tr><th scope="col">Report</th><th scope="col">Period</th><th scope="col">Status</th></tr></thead>
              <tbody><tr><th scope="row">First annual public report</th><td>First year of operation</td><td><span className="tag tag--research">To be published after the first full year</span></td></tr></tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: '1rem' }}>Want to be notified when a report is published? <Link to="/insights/#newsletter">Subscribe to our newsletter</Link>.</p>
        </div>
      </section>
      <CTA title="Have a question about our funding or clients?" primary={{ to: '/contact/?topic=transparency', label: 'Ask us' }} secondary={{ to: '/ethics/', label: 'Read the ethics code' }} />
    </>
  )
}
