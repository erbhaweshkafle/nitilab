import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { SectionHead } from '../components/UI'
import { SourceBox } from '../components/Editorial'
import { usePlaceData } from '../components/Interactive'
import { Arrow } from '../components/Icons'
import { CONTACT } from '../lib/site'
import { POSTS, TYPES, typeSlug, fmtDate } from '../lib/editorial'
import corrections from '../content/corrections.json'
import datasets from '../content/datasets.json'

/* Shared long-read layout: sticky "On this page" list beside the text */
function DocPage({ eyebrow, title, lede, updated, sections, children }) {
  return (
    <>
      <section className="ed-hero doc-hero" aria-labelledby="doc-title">
        <div className="container">
          <span className="eyebrow">{eyebrow}</span>
          <h1 id="doc-title">{title}</h1>
          <p className="lede">{lede}</p>
          {updated && <p className="doc-updated">Last updated {updated}</p>}
        </div>
      </section>
      <div className="section section--tight">
        <div className="container doc-layout">
          <nav className="doc-toc" aria-label="On this page">
            <b>On this page</b>
            <ol>{sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol>
            <div className="doc-toc-more">
              <Link to="/about/">About NiTi_LAB</Link>
              <Link to="/standards/">Editorial standards</Link>
              <Link to="/methodology/">Sources and methodology</Link>
              <Link to="/corrections/">Corrections</Link>
            </div>
          </nav>
          <div className="doc-body">{children}</div>
        </div>
      </div>
    </>
  )
}

const PRINCIPLES = [
  ['Independent', 'No party, candidate or client decides what we publish or how our tools work.'],
  ['Evidence-based', 'Every factual claim links to its original source. Every figure has a date and a method.'],
  ['For everyone', 'Plain language, free to read, built to work on a basic phone and a slow connection.'],
  ['Corrected in public', 'When we get something wrong, we fix it and say so, with the date.']
]

export function AboutPlatform() {
  return (
    <DocPage eyebrow="About us" title="Policy, explained. For every Nepali."
      lede="NiTi_LAB is a public platform that explains how Nepal is governed: the decisions, budgets, laws, elections and people that shape everyday life. Independent explanations, sourced information and public data, free for everyone."
      updated="29 December 2026"
      sections={[['mission', 'Our mission'], ['principles', 'Our principles'], ['who', 'Who we are'], ['funding', 'How we are funded'], ['say', 'Get involved'], ['contact', 'Contact']]}>
      <section id="mission">
        <h2>Our mission</h2>
        <p>A citizen should be able to open NiTi_LAB, understand a complicated government decision in two minutes, find the original document, check the data and see how it affects them.</p>
        <p>We publish plain-language explainers, guides and data stories; short videos; quizzes; open election data; and free tools that help people question their representatives.</p>
      </section>
      <section id="principles">
        <h2>Our principles</h2>
        <ul className="principles">{PRINCIPLES.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
        <p>The detail is in our <Link to="/standards/">editorial standards</Link>, our <Link to="/methodology/">sources and methodology</Link> and our public <Link to="/corrections/">corrections log</Link>.</p>
      </section>
      <section id="who">
        <h2>Who we are</h2>
        <p>NiTi_LAB is published by <b>Niti Lab Pvt. Ltd.</b>, a private company registered in Nepal and based in Kamalpokhari, Kathmandu. Our chief executive is <b>Amrita Ban</b>.</p>
        <p>Articles carry the name of the writer or the desk responsible for them: the Editorial Desk for explainers and guides, and the Data Desk for data stories and datasets.</p>
      </section>
      <section id="funding">
        <h2>How we are funded</h2>
        <p>Everything on this public platform is free. It is paid for by NiTi_LAB's professional services: campaign strategy, media, training and data work for candidates, parties and organisations of any lawful affiliation. That work is described separately, in <Link to="/leaders/">For leaders</Link>.</p>
        <p>Because we have paying clients in politics, we keep strict rules that separate that work from what we publish. Read them in <Link to="/standards/#independence">Independence and our paid work</Link>.</p>
      </section>
      <section id="say">
        <h2>Get involved</h2>
        <ul className="doc-links">
          <li><Link to="/insights/#have-your-say">Suggest a topic or ask a question</Link></li>
          <li><Link to="/contact/?topic=correction">Report an error</Link></li>
          <li><Link to="/insights/#newsletter">Get the weekly newsletter</Link></li>
          <li><Link to="/#follow">Follow us on Facebook, Instagram, YouTube and LinkedIn</Link></li>
        </ul>
      </section>
      <section id="contact">
        <h2>Contact</h2>
        <address className="doc-address">
          <span>{CONTACT.address}</span>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
          <span>{CONTACT.hours}</span>
        </address>
      </section>
    </DocPage>
  )
}

export function Standards() {
  return (
    <DocPage eyebrow="Editorial standards" title="How we research, check and publish"
      lede="The rules every article, video, quiz, dataset and tool on NiTi_LAB follows, and what to do if you think we got something wrong."
      updated="29 December 2026"
      sections={[['independence', 'Independence and our paid work'], ['types', 'Kinds of content'], ['checking', 'How we check facts'], ['sources', 'Sources and links'], ['data', 'Numbers and data'], ['corrections', 'Corrections'], ['access', 'Accessibility and language'], ['complaints', 'Complaints']]}>
      <section id="independence">
        <h2>Independence and our paid work</h2>
        <p>NiTi_LAB earns its income from professional services to candidates, parties and organisations. That creates a conflict of interest, so we manage it in the open:</p>
        <ol className="rules">
          <li><b>Clients cannot buy coverage.</b> No client, party or candidate can pay for, review or change an article, a video, a quiz, a dataset or a tool. Editorial decisions are made by the editorial team alone.</li>
          <li><b>Nothing paid is presented as editorial.</b> We do not publish sponsored articles, advertorials or paid placements on the public platform.</li>
          <li><b>We disclose relationships.</b> If an article covers a race, a person or an organisation we have worked for, we say so at the top of the article.</li>
          <li><b>Every party is treated the same.</b> Our tools, datasets and quizzes use the same rules, sources and wording for every party and candidate. We never rank or score people by party.</li>
          <li><b>Client data stays separate.</b> Information a client gives us is never used in our public journalism, and public-platform data such as anonymous survey answers is never sold or handed to a client.</li>
        </ol>
      </section>
      <section id="types">
        <h2>Kinds of content</h2>
        <p>Every article is labelled, so you always know whether you are reading a report, an explanation or an interpretation.</p>
        <dl className="types-list">
          {Object.entries(TYPES).map(([k, v]) => (
            <div key={k}><dt><span className={`type type--${typeSlug(k)}`}>{k}</span></dt><dd><b>{v.q}</b> {v.d}</dd></div>
          ))}
        </dl>
      </section>
      <section id="checking">
        <h2>How we check facts</h2>
        <ul>
          <li><b>Primary sources first:</b> the Constitution, Acts, official gazettes, budget documents, Election Commission results and statements from public bodies.</li>
          <li><b>Two sources</b> for any claim that does not come from an official document, and we name them.</li>
          <li><b>Every figure is checked by a second person</b> before publication, against the original document.</li>
          <li><b>Dates on everything:</b> each article shows when it was published and when it was last updated.</li>
          <li><b>Plain language,</b> with the formal term alongside: "Government income and spending (public finance)".</li>
        </ul>
      </section>
      <section id="sources">
        <h2>Sources and links</h2>
        <p>Factual articles end with a numbered list of sources, linking to the original document wherever one exists. If a source is a news report, we say which outlet and when. We do not rely on anonymous social media posts as sources.</p>
      </section>
      <section id="data">
        <h2>Numbers and data</h2>
        <p>Every chart and table says where the numbers come from, which election or year they cover and how they were calculated. Missing information is shown as not available, never as zero, and we never suggest that a representative performed badly because data about them is missing. The details are in <Link to="/methodology/">sources and methodology</Link>.</p>
      </section>
      <section id="corrections">
        <h2>Corrections</h2>
        <p>When we find or are told about an error, we correct it as quickly as we can. We do not quietly change facts: a correction note with the date is added to the article, and significant corrections are listed in our public <Link to="/corrections/">corrections log</Link>. Spelling and formatting fixes are made without a note.</p>
        <p><Link className="btn btn--sm" to="/contact/?topic=correction">Report an error <Arrow /></Link></p>
      </section>
      <section id="access">
        <h2>Accessibility and language</h2>
        <p>We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA: readable contrast, keyboard access, screen-reader labels and large touch targets. Pages are built to load on slow connections, and videos load only when you press play. A full Nepali edition is in preparation.</p>
      </section>
      <section id="complaints">
        <h2>Complaints</h2>
        <p>If you are unhappy with how we covered something, email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> with the page address and what you think is wrong. An editor will reply.</p>
      </section>
    </DocPage>
  )
}

const csvCell = (v) => { const s = v == null ? '' : String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s }
function downloadCsv(name, header, rows) {
  const text = [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' }))
  a.download = name
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 2000)
}

function DatasetCard({ d }) {
  const [data, load] = usePlaceData()
  const [busy, setBusy] = useState(false)
  const get = () => {
    if (!data) { setBusy(true); load(); return }
    exportSet(d.id, data)
  }
  useEffect(() => { if (busy && data) { setBusy(false); exportSet(d.id, data) } }, [busy, data])
  return (
    <article className="dataset" id={`data-${d.id}`}>
      <h3>{d.title}</h3>
      <dl>
        <div><dt>Election</dt><dd>{d.election}</dd></div>
        <div><dt>Coverage</dt><dd>{d.coverage}</dd></div>
        <div><dt>Primary source</dt><dd><a href={d.url} target="_blank" rel="noopener noreferrer">{d.source}</a></dd></div>
        <div><dt>Fields</dt><dd>{d.fields}</dd></div>
        <div><dt>Known gaps</dt><dd>{d.gaps}</dd></div>
        <div><dt>Dataset compiled</dt><dd>{d.compiled}</dd></div>
      </dl>
      <button type="button" className="btn btn--sm btn--ghost" onClick={get} disabled={busy}>{busy ? 'Preparing…' : 'Download CSV'}</button>
    </article>
  )
}

function exportSet(id, data) {
  if (id === 'local2022') {
    downloadCsv('nitilab-local-2022-heads.csv',
      ['local_level', 'type', 'district', 'province', 'head_winner', 'head_party', 'head_votes', 'head_margin', 'head_votes_cast', 'deputy_winner', 'deputy_party', 'deputy_votes', 'deputy_margin', 'deputy_votes_cast'],
      data.local2022.rows.map((r) => [r.l, r.k, r.d, r.r, r.c?.n, r.c?.p, r.c?.v, r.c?.m, r.c?.t, r.x?.n, r.x?.p, r.x?.v, r.x?.m, r.x?.t]))
  } else if (id === 'fed2026') {
    downloadCsv('nitilab-house-2026-fptp.csv',
      ['constituency', 'district', 'province', 'winner', 'winner_party', 'winner_votes', 'runner_up', 'runner_up_party', 'margin', 'votes_cast'],
      data.fed2026.rows.map((r) => [r.c, r.d, r.r, r.w, r.p, r.v, r.ru?.n, r.ru?.p, r.m, r.t]))
  } else if (id === 'prov2022') {
    const rows = []
    Object.entries(data.prov2022.summary).forEach(([prov, list]) => list.forEach((p) => rows.push([prov === 'all' ? 'All provinces' : prov, p.name, p.fptp, p.pr, p.total, p.prVotes])))
    downloadCsv('nitilab-provincial-2022-seats.csv', ['province', 'party', 'fptp_seats', 'pr_seats', 'total_seats', 'pr_votes'], rows)
  }
}

export function Methodology() {
  return (
    <DocPage eyebrow="Sources and methodology" title="Where our numbers come from"
      lede="The datasets behind our charts, tools and data stories: what they cover, where they come from, how we calculate things and what is still missing. Download them and check our work."
      updated="29 December 2026"
      sections={[['datasets', 'Datasets'], ['calculations', 'How we calculate'], ['missing', 'Missing data'], ['tools', 'Our tools'], ['reuse', 'Reusing our data']]}>
      <section id="datasets">
        <h2>Datasets</h2>
        <div className="datasets">{datasets.items.map((d) => <DatasetCard key={d.id} d={d} />)}</div>
      </section>
      <section id="calculations">
        <h2>How we calculate</h2>
        <ul>
          <li><b>Winning margin:</b> the winner's votes minus the runner-up's votes.</li>
          <li><b>Margin as a share:</b> the winning margin divided by all votes cast for that post or seat, as a percentage.</li>
          <li><b>Close race:</b> a margin below 5% of the votes cast for the post.</li>
          <li><b>Countdowns</b> to the end of terms use dates fixed in law or by the Election Commission. Expected election dates are labelled as expected, estimated or proposed until they are announced officially.</li>
        </ul>
      </section>
      <section id="missing">
        <h2>Missing data</h2>
        <p>Where a result is incomplete, it is left out of rankings and shown as "not available". We never treat missing information as zero, and we never imply that a person or a local government performed badly because the data about them is missing.</p>
      </section>
      <section id="tools">
        <h2>Our tools</h2>
        <p>The citizen tools (ward questions, vote count, report card and citizen pulse) run in your browser. Report cards and question lists stay on your device unless you choose to share them. Citizen pulse answers are anonymous and are only ever published as totals.</p>
      </section>
      <section id="reuse">
        <h2>Reusing our data</h2>
        <p>You are welcome to reuse our datasets with credit to "NiTi_LAB, from Election Commission of Nepal results". For research use, a larger extract or an API, <Link to="/contact/?topic=research">contact us</Link>.</p>
      </section>
    </DocPage>
  )
}

export function Corrections() {
  const list = useMemo(() => {
    const fromPosts = POSTS.flatMap((p) => p.corrections.map((c) => ({ date: String(c.date || p.updated || p.date).slice(0, 10), page: p.title, to: `/insights/${p.slug}/`, note: c.note })))
    const other = (corrections.items || []).map((c) => ({ date: String(c.date || '').slice(0, 10), page: c.page, to: c.link, note: c.note }))
    return [...fromPosts, ...other].sort((a, b) => (a.date < b.date ? 1 : -1))
  }, [])
  return (
    <DocPage eyebrow="Corrections" title="What we corrected, and when"
      lede="When we get something wrong, we fix it and record it here. This log is part of how you can judge whether to trust us."
      sections={[['log', 'Corrections log'], ['report', 'Report an error'], ['policy', 'Our policy']]}>
      <section id="log">
        <h2>Corrections log</h2>
        {list.length ? (
          <ol className="corr-list">
            {list.map((c, i) => (
              <li key={i}>
                <time dateTime={c.date}>{fmtDate(c.date)}</time>
                <div>{c.to ? <Link to={c.to}><b>{c.page}</b></Link> : <b>{c.page}</b>}<p>{c.note}</p></div>
              </li>
            ))}
          </ol>
        ) : <p className="corr-empty">No corrections have been published yet. When we correct a fact, it will be listed here with the date and what changed.</p>}
      </section>
      <section id="report">
        <h2>Report an error</h2>
        <p>Tell us the page, what is wrong and, if you can, a source that shows the right information.</p>
        <p><Link className="btn btn--sm" to="/contact/?topic=correction">Report an error <Arrow /></Link></p>
      </section>
      <section id="policy">
        <h2>Our policy</h2>
        <p>Corrections are made as quickly as possible and noted on the article with the date. Spelling and formatting fixes are made without a note. Read the full <Link to="/standards/#corrections">corrections policy</Link>.</p>
      </section>
    </DocPage>
  )
}

/* Small reusable footer for data sections */
export function ResultsSource() {
  return (
    <SourceBox compact title="Source and method" source="Election Commission of Nepal, official results" url="https://election.gov.np/"
      covers="House of Representatives, March 2026 (165 FPTP seats); local elections, May 2022 (heads of local government)" compiled="December 2026" method="Margin is the winner's votes minus the runner-up's, as a share of all votes cast for that seat or post." />
  )
}
