import { Link } from 'react-router-dom'
import { PageHero, SectionHead, Photo, Accordion, CTA, SubNav } from '../components/UI'
import { Arrow, I } from '../components/Icons'
import { CONTACT } from '../lib/site'

const MISSION = [
  ['Build civic sense', 'Produce high-quality, accessible content and research that builds civic sense and informed public discourse.', I.book],
  ['Professionalise campaigns', 'Provide professional, ethical campaign strategy and execution for candidates contesting local and higher elections.', I.megaphone],
  ['Prepare candidates', 'Run structured preparation programmes, delivered as cohorts, for aspiring candidates.', I.users],
  ['Support elected offices', 'Support elected representatives with office systems, communications, constituent engagement and policy research.', I.building],
  ['Generate independent insight', 'Produce independent policy insights that inform both public debate and legislative work.', I.chart],
  ['Hold ourselves accountable', 'Publish our ethics code, funding sources and clients so anyone can hold us to our word.', I.shield]
]

const FAQ = [
  { q: 'What is NiTi_LAB?', a: 'NiTi_LAB (Niti Lab Nepal) is an independent, nonpartisan research, strategy and capacity-building organisation based in Kamalpokhari, Kathmandu. It works on democratic participation and effective governance in Nepal, from civic education to support for elected offices.' },
  { q: 'Who leads NiTi_LAB?', a: 'Amrita Ban is the Chief Executive Officer. She leads a lean core team that works with a network of specialist freelancers.' },
  { q: 'Is NiTi_LAB linked to a political party?', a: 'No. NiTi_LAB does not endorse, fund or campaign for any party or candidate. Its professional services are open on equal terms to any lawful candidate, of any party or independent, who accepts its public code of conduct, and it does not advise competing candidates in the same race.' },
  { q: 'What services does NiTi_LAB offer?', a: 'Four service pillars: civic education and public engagement, election campaign strategy and execution, candidate-preparation cohorts, and post-election support for elected representatives. Independent policy research runs through all four.' },
  { q: 'Can NiTi_LAB guarantee an election result?', a: 'No. NiTi_LAB helps candidates prepare and campaign professionally and ethically. It never promises or implies that its services can guarantee an election result.' },
  { q: 'How is NiTi_LAB funded?', a: 'Public-interest work, such as civic education and independent research, is funded by sponsorships, grants, partnerships and paid workshops. Professional services are paid through project fees, programme fees or retainers. Funding sources are disclosed in public reports.' },
  { q: 'How can I contact NiTi_LAB?', a: `Email ${CONTACT.email} or call ${CONTACT.phone}. NiTi_LAB is based in Kamalpokhari, Kathmandu.` }
]

export default function About() {
  return (
    <>
      <PageHero eyebrow="About NiTi_LAB" title="A trusted, independent institution for democratic quality" photo="kathmanduAerial" position="center 60%"
        lede="We exist to close the gaps between the ballot box and good governance: by raising civic literacy, professionalising electoral contests and helping elected representatives govern effectively." />
      <SubNav items={[{ id: 'vision', label: 'Vision' }, { id: 'mission', label: 'Mission' }, { id: 'name', label: 'Our name' }, { id: 'team', label: 'How we work' }, { id: 'leadership', label: 'Leadership' }, { id: 'roadmap', label: 'Roadmap' }, { id: 'faq', label: 'FAQ' }]} />

      <section className="section" id="vision" aria-labelledby="vision-title">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Vision" title="Why we exist" id="vision-title" />
            <p className="lede" data-reveal style={{ color: 'var(--ink)', fontFamily: 'var(--serif)', fontSize: '1.5rem', lineHeight: 1.4 }}>
              “To become a trusted independent institution that strengthens democratic quality by raising civic literacy, professionalising electoral contests and enabling elected representatives to govern effectively.”
            </p>
            <p data-reveal className="muted">Democracy needs informed citizens, prepared candidates and capable representatives who can translate mandates into policy and delivery. Most political consulting is either purely commercial and short-term, or purely activist and non-professional. We set out to be neither.</p>
          </div>
          <Photo name="durbar" className="photo tall" />
        </div>
      </section>

      <section className="section section--surface" id="mission" aria-labelledby="mission-title">
        <div className="container">
          <SectionHead eyebrow="Mission" title="What we commit to do" id="mission-title" />
          <div className="grid g3">
            {MISSION.map(([t, d, ic], k) => (
              <article className="card" key={t} data-reveal style={{ '--d': `${(k % 3) * 0.07}s` }}>
                <div className="card-icon">{ic}</div>
                <h3>{t}</h3><p style={{ margin: 0 }}>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark" id="name" aria-labelledby="name-title">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Our name" title="Policy seriousness, laboratory method" id="name-title" />
            <p>Together the two words describe what makes us different: a rigorous research orientation, professional execution, long-term capacity building, and a public civic-education mandate that keeps us accountable.</p>
          </div>
          <div className="grid g2">
            <div className="card card--dark" data-reveal>
              <p className="mono" style={{ fontSize: '3rem', color: '#fff', fontFamily: 'var(--serif)', margin: 0 }} lang="ne">नीति</p>
              <h3>Niti · policy</h3>
              <p style={{ margin: 0 }}>Our commitment to evidence, rigour and public purpose.</p>
            </div>
            <div className="card card--dark" data-reveal style={{ '--d': '.1s' }}>
              <p style={{ fontSize: '3rem', color: '#fff', fontFamily: 'var(--serif)', margin: 0 }}>Lab</p>
              <h3>Lab · method</h3>
              <p style={{ margin: 0 }}>An experimental, solutions-oriented approach: test what works, measure it, share what we learn.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="team" aria-labelledby="team-title">
        <div className="container">
          <SectionHead eyebrow="How we are organised" title="A lean core team, a specialist network" id="team-title">
            We keep a small permanent team and bring in specialists for each engagement. This keeps costs honest and puts the right expertise on every piece of work.
          </SectionHead>
          <div className="grid g2">
            <div className="card" data-reveal>
              <span className="tag tag--paid" style={{ alignSelf: 'start' }}>Core team</span>
              <h3 style={{ marginTop: '1rem' }}>Owns quality, ethics and continuity</h3>
              <p>Permanent staff across every pillar.</p>
              <ul className="pill-list">{['Research and policy analysis', 'Communications and civic content', 'Campaign operations', 'Programme and curriculum design'].map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="card" data-reveal style={{ '--d': '.1s' }}>
              <span className="tag tag--public" style={{ alignSelf: 'start' }}>Specialist network</span>
              <h3 style={{ marginTop: '1rem' }}>Vetted experts, bound by our code</h3>
              <p>Freelancers and domain experts under our ethics code and confidentiality terms.</p>
              <ul className="pill-list">{['Legal and regulatory compliance', 'Data analysis and visualisation', 'Design and video production', 'Field coordination'].map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--surface" id="leadership" aria-labelledby="lead-title">
        <div className="container">
          <SectionHead eyebrow="Leadership" title="People accountable for our work" id="lead-title" />
          <div className="leader">
            <aside className="leader-card" data-reveal>
              <div className="monogram" aria-hidden="true">AB</div>
              <h3>Amrita Ban</h3>
              <p className="role">Chief Executive Officer</p>
              <p style={{ color: 'var(--on-dark-muted)', marginTop: '1rem' }}>Kathmandu-based civic leader and campaign strategist. Leads strategy, partnerships and programme design, and is accountable for our ethics and compliance framework.</p>
              <p className="small" style={{ color: 'var(--on-dark-muted)', margin: '1.2rem 0 .2rem' }}>Featured by</p>
              <div className="media-row">{['Bloomberg', 'DW', 'AFP', 'IANS'].map((m) => <span key={m}>{m}</span>)}</div>
            </aside>
            <div className="prose" data-reveal style={{ '--d': '.1s' }}>
              <p>Amrita Ban (Amy) is a Kathmandu-based civic leader and campaign strategist whose work spans youth participation, political inclusion and community-led advocacy in Nepal. She stood on the frontlines of the youth-led Gen Z movement of September 2025 and has since worked to channel its energy into democratic participation.</p>
              <p>She co-founded the Nepal Gen-Z Front and led its campaign department, where she directed voter-registration awareness campaigns for young Nepalis, championed out-of-country and inter-district voting rights, and moderated parliamentary dialogues through Nitishala that bring young citizens into conversation with their representatives.</p>
              <p>In Nepal's 2026 parliamentary election, she directed successful election campaigns for several candidates who went on to win seats in the House of Representatives, bringing first-hand experience of strategy, voter outreach and campaign operations to NiTi_LAB's work.</p>
              <p>Her perspective on Nepal's youth and accountable governance has been featured by leading international media, including Bloomberg's <em>Leaders with Francine Lacqua</em>, DW, Bloomberg News, AFP and IANS. She also writes on Gen Z and social change, with contributions to the Development Intelligence Lab's <em>The Intel</em> and to Nepal News.</p>
              <p>She also serves as Outreach and PR Coordinator for the Shangri-La Lit Fest, whose inaugural edition takes place on 26–27 December 2026 at Hotel Himalaya, Lalitpur, and was one of the core team members of Bookaholics Nepal.</p>
              <div className="note note--blue">Our team is growing. Profiles of our research, communications and programme leads, and of our advisory network, will be published here as appointments are confirmed. <Link to="/contact/?topic=careers">Interested in working with us?</Link></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="roadmap" aria-labelledby="road-title">
        <div className="container">
          <SectionHead eyebrow="Roadmap & impact" title="How we plan to grow, and how we'll measure it" id="road-title" />
          <div className="timeline">
            {[
              ['Phase 1 · Year 1', 'Foundation', 0.9, ['Regular civic content: articles, explainers, videos, data visualisations and podcasts', 'Professional campaign services for upcoming local elections', 'A first pilot cohort for people seriously considering standing']],
              ['Phase 2 · Years 2–3', 'Expansion', 0.55, ['Multi-month cohorts covering policy, communication, campaign management, ethics and constituency work', 'Post-election support packages for newly elected representatives', 'A steady stream of independent policy research']],
              ['Phase 3', 'Institutionalisation', 0.25, ['Long-term relationships with elected offices for research, communications and operations', 'A knowledge partner for democratic institutions, media and civil society']]
            ].map(([w, t, p, items], k) => (
              <div className="phase" key={t} data-reveal style={{ '--d': `${k * 0.1}s` }}>
                <span className="when">{w}</span><h3>{t}</h3>
                <div className="bar"><span style={{ '--w': p }} /></div>
                <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
          <h3 style={{ marginTop: '3.5rem' }} data-reveal>What success looks like</h3>
          <div className="grid g4" style={{ marginTop: '1rem' }}>
            {['A higher quality of public discourse on democracy and governance.', 'Serious candidates competing more professionally and more ethically.', 'A shorter learning curve for newly elected representatives.', 'Independent policy knowledge that improves decisions and public understanding.'].map((t, k) => (
              <div className="card" key={t} data-reveal style={{ '--d': `${k * 0.06}s` }}><p className="card-num">Aim {String(k + 1).padStart(2, '0')}</p><p style={{ margin: 0, color: 'var(--ink)' }}>{t}</p></div>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: '1rem' }}>We will report against these aims in our <Link to="/transparency/">public reports</Link>.</p>
        </div>
      </section>

      <section className="section section--surface" id="faq" aria-labelledby="faq-title">
        <div className="container split" style={{ alignItems: 'start' }}>
          <SectionHead eyebrow="Questions" title="Common questions about NiTi_LAB" id="faq-title">
            <p>Can't find your answer? <Link to="/contact/">Ask us directly</Link>.</p>
          </SectionHead>
          <Accordion items={FAQ} />
        </div>
      </section>
      <CTA />
    </>
  )
}
