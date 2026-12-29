import { Link } from 'react-router-dom'
import { PageHero, SectionHead, CTA, SubNav } from '../components/UI'
import FormBuilder from '../components/FormBuilder'
import { Arrow } from '../components/Icons'

const CODE = [
  ['Within the Code of Conduct', 'Every campaign follows the Election Commission’s Code of Conduct and election law, including campaign windows and the silence period before polling.'],
  ['Online spending reported', 'Online advertising counts as election expense. We give clients spend reports in the format they need for their expense filing.'],
  ['No fake accounts or bots', 'We never run fake profiles, bot networks or paid troll pages, for us or for clients.'],
  ['Nothing false', 'No disinformation, deepfakes, doctored images, fabricated quotes or personal smears. Contrast is fine; lies are not.'],
  ['Lawful data only', 'Public sources, aggregates and lists clients are entitled to use. We follow the Individual Privacy Act, 2075.'],
  ['No inducements', 'We do not handle cash for voters, gifts or any other inducement. Payments go through proper banking channels.'],
  ['One client per race', 'We never work for two competitors in the same contest, and we disclose any conflict before we start.'],
  ['Confidentiality', 'Your strategy, data and results stay with you. Staff and specialists sign confidentiality terms.'],
  ['Honest about results', 'We never promise or imply a guaranteed win.'],
  ['Children and public resources', 'No children in campaign activities and no use of public offices or resources, in line with the Code of Conduct.']
]

export default function Ethics() {
  return (
    <>
      <PageHero eyebrow="Ethics and compliance" title="Hard-fought campaigns, clean methods"
        lede="Winning cleanly is part of what clients pay for. A Code of Conduct breach, a fake account or a data scandal can cost a candidate the race." />
      <SubNav items={[{ id: 'code', label: 'Our rules' }, { id: 'nonpartisan', label: 'Working with any party' }, { id: 'data', label: 'Data' }, { id: 'concerns', label: 'Raise a concern' }]} />

      <section className="section" id="code" aria-labelledby="code-title">
        <div className="container">
          <SectionHead eyebrow="Ten rules" title="What every client and team member signs up to" id="code-title" />
          <ol className="commitments">
            {CODE.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section section--surface" id="nonpartisan" aria-labelledby="np-title">
        <div className="container split">
          <SectionHead eyebrow="Any lawful party" title="We work across parties, one race at a time" id="np-title">
            <p>NiTi_LAB is a private company, not a party organisation. We work with candidates and organisations from any lawful party and with independents. Inside the company, teams working for clients in different races are kept separate, and client information is never shared between them.</p>
          </SectionHead>
          <ul className="checklist">
            <li>One client per race or post</li>
            <li>Separate teams for clients from different parties</li>
            <li>No client information shared across teams</li>
            <li>Our free data tools treat every party the same way</li>
          </ul>
        </div>
      </section>

      <section className="section" id="data" aria-labelledby="data-title">
        <div className="container split">
          <SectionHead eyebrow="Data" title="How we handle voter and member data" id="data-title">
            <p>Nepal's Individual Privacy Act requires consent before personal information is collected or used for a new purpose. We build campaigns on published results, voter-roll statistics, our own surveys and lists our clients are entitled to use. Client lists are deleted at the end of an engagement.</p>
          </SectionHead>
          <div className="note note--blue">Want to know what data we hold about you, or ask us to delete it? Use the form below and choose “Raise a concern”.</div>
        </div>
      </section>

      <section className="section section--surface" id="concerns" aria-labelledby="concern-title">
        <div className="container split split--top">
          <SectionHead eyebrow="Accountability" title="Raise a concern" id="concern-title">
            <p>If you think we, or a campaign we work for, broke these rules, tell us. You can stay anonymous. Concerns go straight to the CEO.</p>
            <p><Link className="text-link" to="/contact/">Other enquiries <Arrow /></Link></p>
          </SectionHead>
          <div className="form-card"><FormBuilder id="concern" /></div>
        </div>
      </section>
      <CTA title="Want a campaign that is aggressive and clean?" primary={{ to: '/contact/?topic=proposal', label: 'Get a proposal' }} secondary={{ to: '/services/', label: 'Our services' }} />
    </>
  )
}
