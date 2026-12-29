import { Link } from 'react-router-dom'
import { SectionHead, CTA } from '../components/UI'
import { ToolTiles, TOOLS } from '../components/Lab'
import { ElectionCards, PackageCards } from '../components/Campaign'
import { Arrow } from '../components/Icons'
import { ELECTIONS } from '../lib/content'

const PPM = [
  { k: 'Prepare', t: 'We prepare you', items: ['Leader-type and readiness review', 'Data brief for your ward, seat or electorate', 'Manifesto, policy briefings and debate drills', 'Opponent and issue research'] },
  { k: 'Present', t: 'We present you', items: ['Your story, look and signature message', 'Speech, TV and on-camera coaching', 'Reels, films, posters and photography', 'Media coverage and interviews'] },
  { k: 'Manage', t: 'We manage you', items: ['Social pages run daily, comments answered', 'Paid ads with expense-ready reports', 'War room, volunteers and field app', 'Polling-day agents and results desk'] }
]

export default function Leaders() {
  return (
    <>
      <section className="lead-hero" aria-labelledby="lead-title">
        <div className="container">
          <span className="eyebrow">For leaders and organisations</span>
          <h1 id="lead-title">Citizens are asking better questions. <span className="accent">Be ready with better answers.</span></h1>
          <p className="lede">NiTi_LAB prepares, presents and manages candidates, parties and organisation panels for every election in Nepal: from ward seats to NRNA, the Bar, FNCCI, unions and campus. Any lawful party or independent, one client per race.</p>
          <div className="btn-row">
            <Link className="btn btn--crimson" to="/contact/?topic=proposal">Get a proposal <Arrow /></Link>
            <Link className="btn btn--ghost-light" to="/services/">All services</Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ppm-title">
        <div className="container">
          <SectionHead eyebrow="What we do" title="We prepare you. We present you. We manage you." id="ppm-title" center />
          <div className="ppm3">
            {PPM.map((p, i) => (
              <article className="ppm3-card" key={p.k}>
                <span className="ppm3-n">0{i + 1}</span>
                <span className="ppm3-k">{p.k}</span>
                <h3>{p.t}</h3>
                <ul className="checklist">{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="lt-title">
        <div className="container">
          <SectionHead eyebrow="Free tools for leaders" title="Test yourself first" id="lt-title" />
          <ToolTiles items={TOOLS.slice(0, 4)} />
        </div>
      </section>

      <section className="section" aria-labelledby="el-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Elections we cover" title="Every electorate, its own plan" id="el-title" />
            <Link className="btn btn--ghost" to="/campaigns/">All {ELECTIONS.length} elections <Arrow /></Link>
          </div>
          <ElectionCards items={ELECTIONS.filter((e) => e.featured).slice(0, 6)} />
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="pk-title">
        <div className="container">
          <SectionHead eyebrow="Packages" title="Start small or bring the whole war room" id="pk-title" center />
          <PackageCards />
        </div>
      </section>

      <section className="section" aria-labelledby="more-lead">
        <div className="container grid g3">
          <Link className="next-card" to="/training/"><b>Speech and media training</b><span>Seven programmes, filmed and reviewed →</span></Link>
          <Link className="next-card" to="/data/"><b>Voter data and briefs</b><span>Ward, booth and member level →</span></Link>
          <Link className="next-card" to="/ethics/"><b>Our rules for clean campaigns</b><span>Ten commitments we sign up to →</span></Link>
        </div>
      </section>

      <CTA title="Tell us about your race." text="Free discovery call. Proposal within two working days." primary={{ to: '/contact/?topic=proposal', label: 'Get a proposal' }} secondary={{ to: '/who-we-serve/', label: 'Who we work with' }} />
    </>
  )
}
