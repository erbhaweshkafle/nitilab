import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SectionHead, Tabs } from '../components/UI'
import { FindRep, Quiz, Readiness } from '../components/Interactive'
import { ElectionCalendar, MarginFinder } from '../components/Campaign'
import { ToolTiles } from '../components/Lab'
import { CIVIC_TOOLS } from '../components/Civic'
import { Cover, PostCard, TopicTile, VideoCard, QuizCard, NewsletterBand, SeeAll } from '../components/Editorial'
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
          <SectionHead eyebrow="Your representatives" title="Who represents you?" id="tools-title">Type your municipality or rural municipality to see who you elected, and how close it was.</SectionHead>
          <Tabs label="Choose a tool" value={tool} onChange={setTool} tabs={[{ id: 'find', label: 'Who represents me?' }, { id: 'quiz', label: 'Quick quiz' }, { id: 'ready', label: 'Ready to stand?' }]} />
        </div>
        <div className="tab-panel" key={tool} id="find">
          {tool === 'find' && <FindRep />}
          {tool === 'quiz' && <div className="tool-solo"><Quiz /></div>}
          {tool === 'ready' && <div className="tool-solo"><Readiness /></div>}
        </div>
      </div>
    </section>
  )
}

const today = () => new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export default function Home() {
  const days = daysUntil(DATES.localTermsEnd)
  const [lead, ...more] = POSTS
  const leadTopic = lead && topicBySlug(lead.topic)
  return (
    <>
      <section className="ed-front" aria-labelledby="front-title">
        <div className="container front-grid">
          <div className="front-intro">
            <p className="front-date">{today()} · Kathmandu</p>
            <h1 id="front-title">Policy, explained. <span className="accent">For every Nepali.</span></h1>
            <p className="lede">NiTi_LAB is a public platform for understanding how Nepal is governed: plain-language policy explainers, data you can check, short videos and quizzes, and tools to hold your leaders to account.</p>
            <button type="button" className="front-search" onClick={() => window.dispatchEvent(new Event('nl:search'))}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              <span>Search topics, articles or your municipality…</span><kbd>/</kbd>
            </button>
            <div className="front-topics">{TOPICS.slice(0, 6).map((t) => <Link key={t.slug} to={`/policy/${t.slug}/`} style={{ '--c': t.color }}>{t.title}</Link>)}</div>
          </div>
          {lead && (
            <div className="front-lead">
              <span className="front-label">Today on NiTi</span>
              <Link to={`/insights/${lead.slug}/`} className="front-lead-cover" tabIndex={-1} aria-hidden="true"><Cover color={lead.color} kicker={lead.category} label={leadTopic?.title} video={!!lead.video} image={lead.cover} size="lg" /></Link>
              <h2><Link to={`/insights/${lead.slug}/`}>{lead.title}</Link></h2>
              <p>{lead.summary}</p>
              <span className="pcard-date">{fmtDate(lead.date)} · {lead.minutes} min read</span>
              <ul className="front-more">
                {more.slice(0, 3).map((p) => <li key={p.slug}><span>{p.category}</span><Link to={`/insights/${p.slug}/`}>{p.title}</Link></li>)}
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

      <section className="section" aria-labelledby="topics-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Policy topics" title="Understand what affects your life" id="topics-title" />
            <SeeAll to="/policy/">All topics</SeeAll>
          </div>
          <div className="ttiles">{TOPICS.map((t) => <TopicTile key={t.slug} topic={t} />)}</div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="latest-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Latest" title="Articles and explainers" id="latest-title" />
            <SeeAll to="/insights/">All articles</SeeAll>
          </div>
          <div className="grid g3">{POSTS.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>

      <section className="section" aria-labelledby="watch-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Watch" title="Two minutes to understand it" id="watch-title" />
            <SeeAll to="/videos/">All videos</SeeAll>
          </div>
          <div className="grid g3 video-grid">{VIDEOS.slice(0, 3).map((v) => <VideoCard key={v.id} v={v} />)}</div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="quiz-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Quizzes" title="How well do you know your democracy?" id="quiz-title">Six questions each, with an explanation after every answer.</SectionHead>
            <SeeAll to="/quiz/">All quizzes</SeeAll>
          </div>
          <div className="qgrid">{QUIZZES.slice(0, 4).map((q) => <QuizCard key={q.slug} quiz={q} />)}</div>
        </div>
      </section>

      <section className="section" aria-labelledby="civic-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Tools" title="Hold your leaders to account" id="civic-title">Free and anonymous. Share the results with your family and your tole.</SectionHead>
            <SeeAll to="/lab/">All tools</SeeAll>
          </div>
          <ToolTiles items={CIVIC_TOOLS} />
        </div>
      </section>

      <VoterTools />

      <section className="section section--surface" aria-labelledby="data-title">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Data" title="Every vote counts. Some seats were won by five." id="data-title">
              Every seat from the last elections, sorted by winning margin.
            </SectionHead>
            <SeeAll to="/elections/">Results explorer</SeeAll>
          </div>
          <MarginFinder limit={5} />
        </div>
      </section>

      <NewsletterBand />

      <section className="section" aria-labelledby="cal-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Election calendar" title="What is coming next" id="cal-title">
              <p>Local and provincial elections, plus the student, professional and business bodies that elect their leaders too.</p>
            </SectionHead>
            <SeeAll to="/campaigns/">All elections</SeeAll>
          </div>
          <ElectionCalendar />
        </div>
      </section>

      <section className="leaders-band" aria-labelledby="leaders-band-title">
        <div className="container leaders-band-inner">
          <div>
            <span className="eyebrow">For leaders and organisations</span>
            <h2 id="leaders-band-title">Standing for office, or running an organisation election?</h2>
            <p>Our professional team prepares, presents and manages candidates and panels, and that work keeps everything on this site free.</p>
          </div>
          <div className="btn-row"><Link className="btn btn--light" to="/leaders/">For leaders <Arrow /></Link><Link className="btn btn--ghost-light" to="/lab/candidate-type/">What kind of leader are you?</Link></div>
        </div>
      </section>
    </>
  )
}
