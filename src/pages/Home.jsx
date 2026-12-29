import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SectionHead, Tabs } from '../components/UI'
import { FindRep, Quiz, Readiness } from '../components/Interactive'
import { ElectionCalendar, MarginFinder } from '../components/Campaign'
import { ToolTiles } from '../components/Lab'
import { CIVIC_TOOLS } from '../components/Civic'
import { Cover, TopicTile, VideoCard, QuizCard, NewsletterBand, SeeAll, TypeLabel } from '../components/Editorial'
import { SocialSection } from '../components/Social'
import { Arrow } from '../components/Icons'
import { daysUntil } from '../lib/hooks'
import { DATES } from '../lib/site'
import { POSTS, TOPICS, VIDEOS, QUIZZES, topicBySlug, fmtDate } from '../lib/editorial'

function VoterTools() {
  const [params] = useSearchParams()
  const want = params.get('tool')
  const [tool, setTool] = useState(['find', 'quiz', 'ready'].includes(want) ? want : 'find')
  useEffect(() => { if (['find', 'quiz', 'ready'].includes(want)) setTool(want) }, [want])
  return (
    <section className="section" id="tools" aria-labelledby="tools-title">
      <div className="container">
        <div className="head-row">
          <SectionHead eyebrow={<><span className="sec-n">04</span>Elections and democracy</>} title="Your vote. Your representation." id="tools-title">Type your municipality or rural municipality to see who you elected, and how close it was.</SectionHead>
          <Tabs label="Choose a tool" value={tool} onChange={setTool} tabs={[{ id: 'find', label: 'Who represents me?' }, { id: 'quiz', label: 'Quick quiz' }]} />
        </div>
        <div className="tab-panel" key={tool} id={`panel-${tool}`} role="tabpanel" aria-labelledby={`tab-${tool}`}>
          {tool === 'find' && <FindRep />}
          {tool === 'quiz' && <div className="tool-solo"><Quiz /></div>}
          {tool === 'ready' && <div className="tool-solo"><Readiness /></div>}
        </div>
      </div>
    </section>
  )
}

const today = () => new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

const GUIDES = [
  { title: 'How your local government works', to: '/local-government-nepal/', d: 'Wards, municipalities and rural municipalities: who is responsible for what.' },
  { title: "Nepal's mixed electoral system, explained", to: '/electoral-system-nepal/', d: 'How first-past-the-post and proportional representation work together.' },
  { title: "Nepal's 2027 local elections: what to know", to: '/nepal-local-election-2027/', d: 'Where the date stands and what is being elected.' },
  { title: 'स्थानीय तह निर्वाचन २०८४', to: '/nepal-local-election-2027-ne/', d: 'नेपालीमा पढ्नुहोस्।', ne: true }
]

const COMING = [
  ['Where does your money go?', 'Budgets, spending and revenue for federal, provincial and local government, linked to the original documents.'],
  ['What did your representative do?', 'Attendance, votes and committee work, where reliable records exist.'],
  ['Where are public projects?', 'Status, budget, spending, responsible agency and delays, project by project.']
]

function SecHead({ n, kicker, title, id, children, to, cta }) {
  return (
    <div className="head-row">
      <SectionHead eyebrow={<><span className="sec-n">{n}</span>{kicker}</>} title={title} id={id}>{children}</SectionHead>
      {to && <SeeAll to={to}>{cta}</SeeAll>}
    </div>
  )
}

export default function Home() {
  const days = daysUntil(DATES.localTermsEnd)
  const [lead, ...more] = POSTS
  const leadTopic = lead && topicBySlug(lead.topic)
  return (
    <>
      <section className="ed-front" aria-labelledby="front-title">
        <div className="container front-grid">
          <div className="front-intro">
            <p className="front-date"><span className="front-kicker">Nepal's civic knowledge platform</span><span>{today()}</span></p>
            <h1 id="front-title">Policy, explained. <span className="accent">For every Nepali.</span></h1>
            <p className="lede">Understand the decisions, budgets, laws and leaders shaping your everyday life. Independent explanations, sourced information and public data, free for everyone.</p>
            <button type="button" className="front-search" onClick={() => window.dispatchEvent(new Event('nl:search'))}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              <span>Search policies, elections, your municipality or a topic…</span><kbd>/</kbd>
            </button>
            <ul className="trust-row" aria-label="Why you can trust NiTi_LAB">
              <li><Link to="/standards/#independence"><b>Independent</b> of every party</Link></li>
              <li><Link to="/methodology/"><b>Every fact</b> sourced</Link></li>
              <li><Link to="/corrections/"><b>Corrections</b> made in public</Link></li>
            </ul>
            <div className="front-topics"><span className="front-topics-label">Popular topics</span>{TOPICS.slice(0, 6).map((t) => <Link key={t.slug} to={`/policy/${t.slug}/`} style={{ '--c': t.color }}>{t.title}</Link>)}</div>
          </div>
          {lead && (
            <div className="front-lead">
              <span className="front-label">Featured</span>
              <Link to={`/insights/${lead.slug}/`} className="front-lead-cover" tabIndex={-1} aria-hidden="true"><Cover color={leadTopic?.color} kicker={lead.category} ne={leadTopic?.ne} label={leadTopic?.title} video={!!lead.video} image={lead.cover} size="lg" /></Link>
              <h2><Link to={`/insights/${lead.slug}/`}>{lead.title}</Link></h2>
              <p>{lead.summary}</p>
              <span className="pcard-date"><time dateTime={lead.date}>{fmtDate(lead.date)}</time> · {lead.minutes} min read · {lead.author}</span>
              <ul className="front-more">
                {more.slice(0, 2).map((p) => <li key={p.slug}><TypeLabel type={p.category} /><Link to={`/insights/${p.slug}/`}>{p.title}</Link><span className="pcard-date">{fmtDate(p.date)}</span></li>)}
              </ul>
            </div>
          )}
        </div>
      </section>

      <div className="countbar" role="note">
        <div className="container">
          <span className="countbar-live" aria-hidden="true" />
          <b>{days} days</b> until local terms end (19 May 2027) · <b>753</b> local governments · <b>6,743</b> wards
          <Link to="/insights/local-elections-2084-what-we-know/">Local elections: what we know <Arrow /></Link>
        </div>
      </div>

      <section className="section" aria-labelledby="latest-title">
        <div className="container">
          <SecHead n="01" kicker="Editorial" title="The issues shaping Nepal" id="latest-title" to="/insights/" cta={`Read all ${POSTS.length} articles`} />
          <div className="latest-split">
            <ol className="latest-list">
              {POSTS.slice(0, 5).map((p) => {
                const t = topicBySlug(p.topic)
                return (
                  <li key={p.slug}>
                    <div className="latest-meta"><TypeLabel type={p.category} />{t && <span>{t.title}</span>}</div>
                    <h3><Link to={`/insights/${p.slug}/`}>{p.title}</Link></h3>
                    <p>{p.summary}</p>
                    <span className="pcard-date"><time dateTime={p.date}>{fmtDate(p.date)}</time> · {p.minutes} min {p.video ? 'watch' : 'read'} · {p.author}{p.sources.length ? ` · ${p.sources.length} source${p.sources.length > 1 ? 's' : ''}` : ''}</span>
                  </li>
                )
              })}
            </ol>
            <aside className="latest-side" aria-labelledby="guides-h">
              <h3 id="guides-h">In-depth guides</h3>
              <div className="guides guides--stack">
                {GUIDES.map((g) => <Link key={g.to} to={g.to} className="guide" lang={g.ne ? 'ne' : undefined}><b>{g.title}</b><span>{g.d}</span></Link>)}
              </div>
              <p className="small muted">Every article is labelled as news, explainer, analysis, fact check or data. <Link to="/standards/#types">What the labels mean</Link>.</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="topics-title">
        <div className="container">
          <SecHead n="02" kicker="Understanding Nepal" title="Explore how your country works" id="topics-title" to="/policy/" cta={`Browse all ${TOPICS.length} topics`}>
            Plain-language guides to who decides what, with the formal terms explained.
          </SecHead>
          <div className="ttiles">{TOPICS.map((t) => <TopicTile key={t.slug} topic={t} />)}</div>
        </div>
      </section>

      <section className="section" aria-labelledby="civic-title">
        <div className="container">
          <SecHead n="03" kicker="Public accountability" title="Follow public money and public promises" id="civic-title" to="/lab/" cta="Open all civic tools">
            Free and anonymous tools to question the people you elected. Share the results with your family and your tole.
          </SecHead>
          <ToolTiles items={CIVIC_TOOLS} />
          <div className="coming">
            <span className="coming-label">In development</span>
            <ul>{COMING.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
            <Link to="/insights/#have-your-say" className="text-link">Tell us which to build first <Arrow /></Link>
          </div>
        </div>
      </section>

      <VoterTools />

      <section className="section section--surface section--flush-top" aria-labelledby="data-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Election results" title="Every vote counts. Some seats were won by five." id="data-title">
              Every seat from the last elections, sorted by winning margin. Tap a row to see the numbers behind it.
            </SectionHead>
            <SeeAll to="/elections/">Open the results explorer</SeeAll>
          </div>
          <MarginFinder limit={5} />
        </div>
      </section>

      <section className="section" aria-labelledby="watch-title">
        <div className="container">
          <SecHead n="05" kicker="Learn" title="Two minutes to understand it" id="watch-title" to="/videos/" cta="Watch all videos" />
          <div className="grid g3 video-grid">{VIDEOS.slice(0, 3).map((v) => <VideoCard key={v.id} v={v} />)}</div>
          <div className="head-row learn-quiz-head">
            <div className="section-head"><h3 className="h3">Test yourself</h3><p>Six questions each, with an explanation and the relevant law after every answer.</p></div>
            <SeeAll to="/quiz/">Take all {QUIZZES.length} quizzes</SeeAll>
          </div>
          <div className="qgrid">{QUIZZES.slice(0, 4).map((q) => <QuizCard key={q.slug} quiz={q} />)}</div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="cal-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow={<><span className="sec-n">06</span>Public information</>} title="What is happening next?" id="cal-title">
              <p>Local and provincial elections, plus the student, professional and business bodies that elect their leaders too. Dates are marked as expected, estimated or proposed until officially announced.</p>
            </SectionHead>
            <p className="small muted">Calendar reviewed 29 December 2026.</p>
            <SeeAll to="/campaigns/">See every election we track</SeeAll>
          </div>
          <ElectionCalendar />
        </div>
      </section>

      <SocialSection eyebrow={<><span className="sec-n">07</span>Follow us</>} />

      <NewsletterBand />

      <section className="leaders-band" aria-labelledby="leaders-band-title">
        <div className="container leaders-band-inner">
          <div>
            <span className="eyebrow">For leaders and organisations</span>
            <h2 id="leaders-band-title">Standing for office, or running an organisation election?</h2>
            <p>Our professional team prepares, presents and manages candidates and panels. That paid work funds this free platform, and it never decides what we publish. <Link to="/standards/#independence">Our independence rules</Link>.</p>
          </div>
          <div className="btn-row"><Link className="btn btn--light" to="/leaders/">For leaders <Arrow /></Link><Link className="btn btn--ghost-light" to="/lab/candidate-type/">What kind of leader are you?</Link></div>
        </div>
      </section>
    </>
  )
}
