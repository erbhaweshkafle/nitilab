import { Link } from 'react-router-dom'
import { PageHero, SectionHead, Accordion, CTA, SubNav, Photo } from '../components/UI'
import { Arrow } from '../components/Icons'
import { CONTACT } from '../lib/site'
import { SETTINGS } from '../lib/content'

const WHY = [
  ['Data first', 'Every plan starts from results, margins and voter numbers for your exact area or electorate, not guesswork.'],
  ['One team, every channel', 'Strategy, media, social, paid, video, field and training under one roof and one daily report.'],
  ['Built for every electorate', 'Wards, constituencies, diaspora councils, professional bodies, chambers, unions and campuses.'],
  ['Clean and confidential', 'One client per race, strict confidentiality and methods that stand up to the Election Commission.']
]

const FAQ = [
  { q: 'What is NiTi_LAB?', a: `${SETTINGS.company} is a Kathmandu-based election campaign, media and data company. We plan and run campaigns, manage media and social channels, run paid advertising, prepare voter and member data and train candidates for elections of every kind in Nepal.` },
  { q: 'Who leads NiTi_LAB?', a: 'Amrita Ban is the Chief Executive Officer. She leads a core team of strategists, analysts and content producers, supported by a network of specialists.' },
  { q: 'Is NiTi_LAB linked to a political party?', a: 'No. We are a private company and work with candidates and organisations from any lawful party, and with independents. We take one client per race.' },
  { q: 'Which elections do you work on?', a: 'Local, provincial and federal elections and by-elections, party conventions, NRNA, ICAN and ACAN, Nepal Bar, FNCCI and chambers, ECAN and other associations, trade unions and Free Student Union elections.' },
  { q: 'Can NiTi_LAB guarantee a result?', a: 'No. Voters decide elections. We make your campaign better informed, better organised and better presented.' },
  { q: 'How can I contact NiTi_LAB?', a: `Email ${CONTACT.email} or call ${CONTACT.phone}. Our office is in Kamalpokhari, Kathmandu.` }
]

export default function About() {
  return (
    <>
      <PageHero eyebrow="About NiTi_LAB" title="A campaign company built on data" photo="kathmanduAerial" position="center 60%"
        lede="We help candidates, parties and organisations win elections in Nepal, with research, strategy, media, social, paid ads, voter data and training delivered by one team." />
      <SubNav items={[{ id: 'who', label: 'Who we are' }, { id: 'why', label: 'Why us' }, { id: 'team', label: 'Team' }, { id: 'leadership', label: 'Leadership' }, { id: 'name', label: 'Our name' }, { id: 'faq', label: 'FAQ' }]} />

      <section className="section" id="who" aria-labelledby="who-title">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Who we are" title="Professional campaigns for every electorate" id="who-title" />
            <p className="statement" data-reveal>Nepal holds hundreds of elections every year, from wards to the House, from NRNA to the Bar. Most are still run on instinct. We bring data, discipline and modern media to all of them.</p>
            <p className="muted" data-reveal>{SETTINGS.company} is a private company based in Kamalpokhari, Kathmandu. We work for any lawful party, panel, candidate or organisation, one client per race.</p>
          </div>
          <Photo name="durbar" className="photo tall" />
        </div>
      </section>

      <section className="section section--surface" id="why" aria-labelledby="why-title">
        <div className="container">
          <SectionHead eyebrow="Why clients choose us" title="Four things we do differently" id="why-title" />
          <div className="grid g4">
            {WHY.map(([t, d], k) => (
              <article className="card" key={t}><span className="card-num">{String(k + 1).padStart(2, '0')}</span><h3>{t}</h3><p style={{ margin: 0 }}>{d}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="team" aria-labelledby="team-title">
        <div className="container">
          <SectionHead eyebrow="How we are organised" title="A core team, scaled for each campaign" id="team-title">
            A permanent core owns strategy and quality. For each campaign we add the specialists the race needs.
          </SectionHead>
          <div className="grid g2">
            <div className="card" data-reveal>
              <span className="tag tag--paid" style={{ alignSelf: 'start' }}>Core team</span>
              <h3 style={{ marginTop: '1rem' }}>Strategy, data and content</h3>
              <p>Permanent staff who lead every engagement.</p>
              <ul className="pill-list">{['Campaign strategy', 'Data and analytics', 'Content and video studio', 'Media relations', 'Social and paid media'].map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="card" data-reveal style={{ '--d': '.1s' }}>
              <span className="tag tag--public" style={{ alignSelf: 'start' }}>Specialist network</span>
              <h3 style={{ marginTop: '1rem' }}>Vetted experts on confidentiality terms</h3>
              <p>Brought in per campaign, bound by our rules.</p>
              <ul className="pill-list">{['Survey field teams', 'Speech and debate coaches', 'Election law advisers', 'Field coordinators across provinces', 'Diaspora country leads'].map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--surface" id="leadership" aria-labelledby="lead-title">
        <div className="container">
          <SectionHead eyebrow="Leadership" title="Who leads NiTi_LAB" id="lead-title" />
          <div className="leader">
            <aside className="leader-card" data-reveal>
              <h3>Amrita Ban</h3>
              <p className="role">Chief Executive Officer</p>
              <p style={{ color: 'var(--on-dark-muted)', marginTop: '1rem' }}>Kathmandu-based civic leader and campaign strategist. Leads strategy and client relationships, and is accountable for how every campaign is run.</p>
              <p className="small" style={{ color: 'var(--on-dark-muted)', margin: '1.2rem 0 .2rem' }}>Featured by</p>
              <div className="media-row">{['Bloomberg', 'DW', 'AFP', 'IANS'].map((m) => <span key={m}>{m}</span>)}</div>
            </aside>
            <div className="prose" data-reveal style={{ '--d': '.1s' }}>
              <p>Amrita Ban (Amy) is a Kathmandu-based civic leader and campaign strategist whose work spans youth participation, political inclusion and community-led advocacy in Nepal. She stood on the frontlines of the youth-led Gen Z movement of September 2025 and has since worked to channel its energy into democratic participation.</p>
              <p>She co-founded the Nepal Gen-Z Front and led its campaign department, where she directed voter-registration awareness campaigns for young Nepalis, championed out-of-country and inter-district voting rights, and moderated parliamentary dialogues through Nitishala that bring young citizens into conversation with their representatives.</p>
              <p>In Nepal's 2026 parliamentary election, she directed successful election campaigns for several candidates who went on to win seats in the House of Representatives, and brings that first-hand experience of strategy, voter outreach and campaign operations to every NiTi_LAB client.</p>
              <p>Her perspective on Nepal's youth and accountable governance has been featured by leading international media, including Bloomberg's <em>Leaders with Francine Lacqua</em>, DW, Bloomberg News, AFP and IANS. She also writes on Gen Z and social change, with contributions to the Development Intelligence Lab's <em>The Intel</em> and to Nepal News.</p>
              <p>She also serves as Outreach and PR Coordinator for the Shangri-La Lit Fest, whose inaugural edition takes place on 26–27 December 2026 at Hotel Himalaya, Lalitpur, and was one of the core team members of Bookaholics Nepal.</p>
              <div className="note note--blue">Our team is growing. Profiles of our strategy, data, content and media leads will be published here as appointments are confirmed. <Link to="/contact/?topic=careers">Interested in working with us?</Link></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark" id="name" aria-labelledby="name-title">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Our name" title="Policy seriousness, laboratory method" id="name-title" />
            <p>Niti means policy: we take what candidates promise seriously. Lab is our method: test, measure, and do more of what works.</p>
          </div>
          <div className="grid g2">
            <div className="card card--dark" data-reveal><p className="word" lang="ne">नीति</p><h3>Niti · policy</h3><p style={{ margin: 0 }}>Campaigns built on substance voters can check.</p></div>
            <div className="card card--dark" data-reveal style={{ '--d': '.1s' }}><p className="word">Lab</p><h3>Lab · method</h3><p style={{ margin: 0 }}>Test messages, measure reach, keep what works.</p></div>
          </div>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="container split split--top">
          <SectionHead eyebrow="Questions" title="Common questions about NiTi_LAB" id="faq-title">
            <p>Can't find your answer? <Link to="/contact/">Ask us directly</Link>.</p>
          </SectionHead>
          <Accordion items={FAQ} />
        </div>
      </section>
      <CTA title="Planning a campaign? Let's talk." text="Free discovery call. Proposal within two working days." primary={{ to: '/contact/?topic=proposal', label: 'Get a proposal' }} secondary={{ to: '/services/', label: 'Our services' }} />
    </>
  )
}
