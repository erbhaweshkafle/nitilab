import { Link } from 'react-router-dom'
import { PageHero, SectionHead, Accordion, CTA } from '../components/UI'
import { Readiness, ShareBar } from '../components/Interactive'
import { Arrow } from '../components/Icons'
import { daysUntil } from '../lib/hooks'
import { DATES } from '../lib/site'

const TYPES = [
  ['Metropolitan cities', 6, 'Mayor and deputy mayor'],
  ['Sub-metropolitan cities', 11, 'Mayor and deputy mayor'],
  ['Municipalities', 276, 'Mayor and deputy mayor'],
  ['Rural municipalities', 460, 'Chairperson and vice-chairperson']
]

function Countdown({ ne }) {
  const d = daysUntil(DATES.localTermsEnd)
  return (
    <dl className="hero-facts">
      <div><dt>{ne ? 'हालको कार्यकाल सकिन बाँकी' : 'Days until current terms end'}</dt><dd>{d}</dd></div>
      <div><dt>{ne ? 'स्थानीय तह' : 'Local governments'}</dt><dd>{ne ? '७५३' : '753'}</dd></div>
      <div><dt>{ne ? 'वडा' : 'Wards'}</dt><dd>{ne ? '६,७४३' : '6,743'}</dd></div>
    </dl>
  )
}

function Ward() {
  const seats = [['Ward chair', '#0a192c'], ['Member (open)', '#1d4ed8'], ['Member (open)', '#1d4ed8'], ['Woman member', '#c8102e'], ['Dalit woman member', '#7a0f20']]
  return (
    <div className="panel" data-reveal>
      <h3>Every ward elects five people</h3>
      <p className="sub">6,743 wards × 5 seats = 33,715 ward posts</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '.6rem' }}>
        {seats.map(([l, c], i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{ aspectRatio: '1', borderRadius: '50%', background: c, display: 'grid', placeItems: 'center', color: '#fff', fontSize: '1.3rem', fontWeight: 800 }}>{i + 1}</div>
            <p className="small" style={{ marginTop: '.5rem' }}>{l}</p>
          </div>
        ))}
      </div>
      <p className="small muted" style={{ margin: 0 }}>Two of the four ward members must be women, and one of them must be a Dalit woman.</p>
    </div>
  )
}

export function LocalElection2027() {
  return (
    <>
      <PageHero eyebrow="Explainer · Nepal local election 2027" crumbs="Insights / Explainer" photo="durbar"
        title="Nepal's 2027 local elections: what candidates and voters should know"
        lede="Nepal will elect new leaders for all 753 local governments in 2027. This guide sets out where the election stands, what is being elected, and how candidates can prepare.">
        <div className="hero-meta"><span className="chip">Updated 29 December 2026</span><span className="chip">Date not yet fixed</span><Link className="chip" to="/nepal-local-election-2027-ne/" lang="ne">नेपालीमा पढ्नुहोस् →</Link></div>
        <Countdown />
        <ShareBar title="Nepal's 2027 local elections: what candidates and voters should know" />
      </PageHero>
      <section className="section" aria-labelledby="when-title">
        <div className="container split" style={{ alignItems: 'start' }}>
          <SectionHead eyebrow="Where things stand" title="When is Nepal's next local election?" id="when-title" />
          <div data-reveal>
            <p className="lede" style={{ color: 'var(--ink)' }}>The terms of the local representatives elected on 13 May 2022 end on 19 May 2027. Local representatives serve five-year terms.</p>
            <p>As of 29 December 2026, the government has not announced a polling date. The Election Commission has said that a March 2027 deadline is not feasible and has proposed polling in April or May 2027, before current terms end. On 24 December, the government was reported to be preparing an announcement, with 28 April 2027 under consideration.</p>
            <p>Parties are divided on whether to hold the local and provincial elections on the same day. Some support combined polls, while others say the Constitution and existing laws require separate elections. There is no consensus yet.</p>
            <p className="small muted">Sources: <a href="https://kathmandupost.com/national/2026/12/12/election-commission-for-may-local-polls-says-march-deadline-not-feasible" target="_blank" rel="noopener noreferrer">The Kathmandu Post, 12 December 2026</a>; <a href="https://english.onlinekhabar.com/govt-announce-local-election-date.html" target="_blank" rel="noopener noreferrer">Onlinekhabar, 24 December 2026</a>.</p>
          </div>
        </div>
      </section>
      <section className="section section--surface" aria-labelledby="what-title">
        <div className="container">
          <SectionHead eyebrow="What is being elected" title="753 local governments and 6,743 wards" id="what-title">
            Every metropolitan city, sub-metropolitan city, municipality and rural municipality elects its leadership on one ballot, using first-past-the-post voting.
          </SectionHead>
          <div className="dash">
            <div className="table-wrap" style={{ maxHeight: 'none' }} data-reveal tabIndex={0} role="region" aria-label="Table">
              <table className="data">
                <thead><tr><th scope="col">Type of local government</th><th scope="col" className="num">Number</th><th scope="col">Elected leadership</th><th scope="col" className="bar-cell">Share</th></tr></thead>
                <tbody>{TYPES.map(([t, n, l]) => <tr key={t}><th scope="row">{t}</th><td className="num"><b>{n}</b></td><td>{l}</td><td className="bar-cell"><div className="hbar"><span style={{ width: `${(n / 460) * 100}%`, background: 'var(--blue)' }} /></div></td></tr>)}</tbody>
                <tfoot><tr><td>Total</td><td className="num">753</td><td colSpan={2}>753 heads and 753 deputies</td></tr></tfoot>
              </table>
            </div>
            <Ward />
          </div>
          <p className="small muted" style={{ marginTop: '1rem' }}>In the 2022 local elections, 17.7 million voters were registered and turnout was about 71 per cent. Sources: Election Commission of Nepal results for 2022, as summarised on <a href="https://en.wikipedia.org/wiki/2022_Nepalese_local_elections" target="_blank" rel="noopener noreferrer">Wikipedia</a>; Government of Nepal local-level structure. <Link to="/elections/?tab=local">See every 2022 result</Link>.</p>
        </div>
      </section>
      <section className="section" aria-labelledby="cand-title">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <SectionHead eyebrow="For candidates" title="Running for local office?" id="cand-title">We run local campaigns for candidates of any lawful party or independents, one client per race.</SectionHead>
            <div className="note note--red">We never promise or imply that our services can guarantee an election result.</div>
            <div className="btn-row"><Link className="btn" to="/contact/?topic=proposal&election=local-election-2084">Get a campaign proposal <Arrow /></Link><Link className="btn btn--ghost" to="/campaigns/local-election-2084/">How we run local campaigns</Link></div>
          </div>
          <div className="grid" style={{ gap: '1rem' }}>
            {[['Ward and booth data', 'Every 2022 result, margin and turnout figure for your ward and municipality, with a plain-language read of the race.'], ['Full campaign', 'Strategy, brand, social media, paid ads, media coverage and a field plan, run by one team within the Code of Conduct.'], ['Speech and media training', 'Coaching for town halls, debates, interviews and speaking to a phone camera.']].map(([t, d], k) => (
              <div className="card" key={t} data-reveal style={{ '--d': `${k * 0.07}s` }}><h3>{t}</h3><p style={{ margin: 0 }}>{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--surface" aria-labelledby="ready-title">
        <div className="container">
          <SectionHead eyebrow="For aspiring candidates" title="Am I ready to stand in 2027?" id="ready-title">Tick what is true today. Your answers stay on this device.</SectionHead>
          <Readiness />
        </div>
      </section>
      <section className="section section--dark" aria-labelledby="voter-title">
        <div className="container split">
          <SectionHead eyebrow="For voters" title="Making your local vote count" id="voter-title">
            Your ward and your municipality or rural municipality decide many of the services you use every day. Knowing who is responsible for what helps you choose candidates and hold them to account after the election.
          </SectionHead>
          <div data-reveal>
            <p>Our free guides explain how local government works and how residents can take part. They never tell you whom to vote for.</p>
            <div className="btn-row"><Link className="btn btn--light" to="/local-government-nepal/">How local government works <Arrow /></Link><Link className="btn btn--ghost-light" to="/elections/?tab=local">See 2022 results</Link></div>
          </div>
        </div>
      </section>
      <section className="section section--surface" aria-labelledby="faq-title">
        <div className="container split" style={{ alignItems: 'start' }}>
          <SectionHead eyebrow="Questions" title="Nepal local election 2027: common questions" id="faq-title" />
          <Accordion items={[
            { q: "When is Nepal's next local election?", a: 'No date has been fixed as of 29 December 2026. Current local terms end on 19 May 2027. The Election Commission has proposed April or May 2027, and the government is reported to be considering 28 April 2027. This page will be updated when the date is announced.' },
            { q: "What is elected in Nepal's local elections?", a: 'Voters in all 753 local governments elect a mayor and deputy mayor (metropolitan cities, sub-metropolitan cities and municipalities) or a chairperson and vice-chairperson (rural municipalities). Each of the 6,743 wards elects a ward chairperson and four ward members, two of whom must be women, including one Dalit woman.' },
            { q: 'Will the 2027 local and provincial elections be held together?', a: 'That is undecided. Some parties support holding them on the same day, while others say the Constitution and existing laws require separate elections.' },
            { q: 'Does NiTi_LAB work for a particular party?', a: 'No. NiTi_LAB is a private campaign company that works for candidates of any lawful party and for independents, one client per race, under its published rules.' },
            { q: 'How can a candidate work with NiTi_LAB?', a: 'Request a proposal from the contact page. Tell us your municipality and post, and we will send a scope and fee, usually within two working days.' }
          ]} />
        </div>
      </section>
      <CTA title="Standing in 2027? Start now." primary={{ to: '/contact/?topic=proposal&election=local-election-2084', label: 'Get a proposal' }} secondary={{ to: '/data/#preview', label: 'Free data preview' }} />
    </>
  )
}

export function LocalElection2027Ne() {
  return (
    <div lang="ne" className="ne-text">
      <PageHero eyebrow="व्याख्या · स्थानीय तह निर्वाचन २०८४" crumbs="Insights / नेपाली" photo="durbar"
        title="स्थानीय तह निर्वाचन २०८४: उम्मेदवार र मतदाताले जान्नुपर्ने कुरा"
        lede="सन् २०२७ मा नेपालका सबै ७५३ स्थानीय तहमा नयाँ नेतृत्व चुनिनेछ। यो जानकारीले निर्वाचन कहाँ पुगेको छ, के-के पदका लागि निर्वाचन हुन्छ, र नीति ल्याबले उम्मेदवार तथा मतदातालाई निष्पक्ष रूपमा कसरी सहयोग गर्छ भन्ने बताउँछ।">
        <div className="hero-meta"><span className="chip">अद्यावधिक: २९ डिसेम्बर २०२६</span><span className="chip">मिति तोकिएको छैन</span><Link className="chip" to="/nepal-local-election-2027/" lang="en">Read in English →</Link></div>
        <Countdown ne />
      </PageHero>
      <section className="section" aria-labelledby="ne-when">
        <div className="container split" style={{ alignItems: 'start' }}>
          <SectionHead eyebrow="अहिलेको अवस्था" title="अर्को स्थानीय निर्वाचन कहिले हुन्छ?" id="ne-when" />
          <div data-reveal>
            <p className="lede" style={{ color: 'var(--ink)' }}>१३ मे २०२२ (२०७९ वैशाख ३०) मा निर्वाचित स्थानीय जनप्रतिनिधिहरूको कार्यकाल १९ मे २०२७ मा सकिन्छ। स्थानीय जनप्रतिनिधिको कार्यकाल पाँच वर्षको हुन्छ।</p>
            <p>२९ डिसेम्बर २०२६ सम्म सरकारले मतदानको मिति घोषणा गरेको छैन। निर्वाचन आयोगले मार्च २०२७ को समयसीमा सम्भव नभएको बताउँदै हालको कार्यकाल सकिनुअघि अप्रिल वा मे २०२७ मा निर्वाचन गर्न प्रस्ताव गरेको छ। २४ डिसेम्बरमा सरकारले २८ अप्रिल २०२७ लाई सम्भावित मितिका रूपमा विचार गरिरहेको समाचार आएको थियो।</p>
            <p>स्थानीय र प्रदेश निर्वाचन एकै दिन गर्ने विषयमा दलहरू विभाजित छन्। कतिपय दल संयुक्त निर्वाचनको पक्षमा छन् भने अरूले संविधान र प्रचलित कानुनले छुट्टाछुट्टै निर्वाचन माग गर्ने बताउँछन्। अहिलेसम्म सहमति भएको छैन।</p>
            <p className="small muted">स्रोत: <a href="https://kathmandupost.com/national/2026/12/12/election-commission-for-may-local-polls-says-march-deadline-not-feasible" target="_blank" rel="noopener noreferrer">द काठमाडौं पोस्ट, १२ डिसेम्बर २०२६</a>; <a href="https://english.onlinekhabar.com/govt-announce-local-election-date.html" target="_blank" rel="noopener noreferrer">अनलाइनखबर, २४ डिसेम्बर २०२६</a></p>
          </div>
        </div>
      </section>
      <section className="section section--surface" aria-labelledby="ne-what">
        <div className="container">
          <SectionHead eyebrow="केका लागि निर्वाचन" title="७५३ स्थानीय तह र ६,७४३ वडा" id="ne-what">महानगरपालिका, उपमहानगरपालिका, नगरपालिका र गाउँपालिकाले पहिलो हुने निर्वाचित हुने प्रणालीबाट आफ्नो नेतृत्व चुन्छन्।</SectionHead>
          <div className="grid g4">
            {[['महानगरपालिका', '६', 'प्रमुख र उपप्रमुख'], ['उपमहानगरपालिका', '११', 'प्रमुख र उपप्रमुख'], ['नगरपालिका', '२७६', 'प्रमुख र उपप्रमुख'], ['गाउँपालिका', '४६०', 'अध्यक्ष र उपाध्यक्ष']].map(([t, n, l], k) => (
              <div className="card" key={t} data-reveal style={{ '--d': `${k * 0.06}s` }}><p className="big-num">{n}</p><h3>{t}</h3><p style={{ margin: 0 }}>{l}</p></div>
            ))}
          </div>
          <div className="note" style={{ marginTop: '1.5rem' }}>प्रत्येक वडाले एक वडाध्यक्ष र चार वडा सदस्य चुन्छ। चार वडा सदस्यमध्ये दुई जना महिला हुनुपर्छ, जसमध्ये एक जना दलित महिला हुनुपर्छ। सन् २०२२ को स्थानीय निर्वाचनमा १ करोड ७७ लाख मतदाता दर्ता थिए र मतदान करिब ७१ प्रतिशत भएको थियो।</div>
        </div>
      </section>
      <section className="section" aria-labelledby="ne-cand">
        <div className="container split" style={{ alignItems: 'start' }}>
          <SectionHead eyebrow="उम्मेदवारका लागि" title="स्थानीय पदका लागि उम्मेदवार हुनुहुन्छ?" id="ne-cand">हामी जुनसुकै कानुनसम्मत दल वा स्वतन्त्र उम्मेदवारका लागि अभियान सञ्चालन गर्छौं। एउटा पदमा एक जना ग्राहक मात्र।</SectionHead>
          <div className="grid" style={{ gap: '1rem' }}>
            <div className="card" data-reveal><h3>वडा र बुथस्तरको तथ्यांक</h3><p style={{ margin: 0 }}>तपाईंको वडा र पालिकाको २०७९ को नतिजा, मतान्तर र मतदानको विश्लेषण।</p></div>
            <div className="card" data-reveal><h3>पूर्ण अभियान र भाषण तालिम</h3><p style={{ margin: 0 }}>रणनीति, ब्रान्ड, सामाजिक सञ्जाल, विज्ञापन, मिडिया कभरेज, घरदैलो योजना र भाषण तालिम, आचारसंहिताभित्र रहेर।</p></div>
            <div className="note note--red">हाम्रो सेवाले निर्वाचन परिणामको ग्यारेन्टी गर्छ भनेर हामी कहिल्यै दाबी गर्दैनौं।</div>
          </div>
        </div>
      </section>
      <section className="section section--dark" aria-labelledby="ne-voter">
        <div className="container split">
          <SectionHead eyebrow="मतदाताका लागि" title="तपाईंको स्थानीय मतको महत्त्व" id="ne-voter">तपाईंले दैनिक रूपमा प्रयोग गर्ने धेरै सेवाबारे वडा र पालिकाले निर्णय गर्छन्। कसको जिम्मेवारी के हो भन्ने थाहा पाउँदा उम्मेदवार छान्न र निर्वाचनपछि जवाफदेही बनाउन सजिलो हुन्छ।</SectionHead>
          <div data-reveal>
            <p>हाम्रा निःशुल्क जानकारीमूलक सामग्रीले स्थानीय सरकार कसरी चल्छ र बासिन्दाले कसरी सहभागिता जनाउन सक्छन् भन्ने बुझाउँछन्। तिनले कसलाई मत दिने भनेर कहिल्यै भन्दैनन्।</p>
            <div className="btn-row"><Link className="btn btn--light" to="/contact/?topic=proposal&election=local-election-2084">अभियान प्रस्ताव माग्नुहोस् <Arrow /></Link></div>
          </div>
        </div>
      </section>
    </div>
  )
}
