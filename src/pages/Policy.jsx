import { photoBg } from '../components/Landmarks'
import { Link, useParams } from 'react-router-dom'
import { SectionHead } from '../components/UI'
import { Cover, TopicRow, PostCard, VideoCard, QuizCard, ShareRow, NewsletterBand } from '../components/Editorial'
import { Arrow } from '../components/Icons'
import { TOPICS, POSTS, VIDEOS, topicBySlug, quizBySlug } from '../lib/editorial'

export function PolicyHub() {
  return (
    <>
      <section className="ed-hero ed-hero--photo" style={photoBg('patanSquare', 1920, 720)} aria-labelledby="policy-title">
        <div className="container">
          <span className="eyebrow">Policy topics · नीति</span>
          <h1 id="policy-title">Policy, explained for every Nepali</h1>
          <p className="lede">How decisions about your water, schools, budgets and elections are made, who makes them, and the questions worth asking. Plain language, with sources.</p>
        </div>
      </section>
      <section className="section section--tight" aria-label="All topics">
        <div className="container trows">
          {TOPICS.map((t) => <TopicRow key={t.slug} topic={t} />)}
        </div>
      </section>
      <NewsletterBand />
    </>
  )
}

export function TopicPage() {
  const { slug } = useParams()
  const t = topicBySlug(slug)
  if (!t) return <PolicyHub />
  const posts = POSTS.filter((p) => p.topic === t.slug).slice(0, 3)
  const vids = VIDEOS.filter((v) => v.topic === t.slug).slice(0, 2)
  const quiz = quizBySlug(t.related?.quiz)
  const others = TOPICS.filter((x) => x.slug !== t.slug).slice(0, 4)
  return (
    <>
      <section className="topic-band" style={{ '--c': t.color }} aria-labelledby="topic-title">
        <div className="container">
          <Link className="topic-back" to="/policy/">← All policy topics</Link>
          <h1 id="topic-title"><span className="topic-bar" aria-hidden="true" />{t.title}</h1>
          <p className="topic-ne"><span lang="ne">{t.ne}</span>{t.formal ? <span className="topic-formal"> · Formal term: {t.formal}</span> : null}</p>
        </div>
      </section>
      <article className="section section--tight topic-article">
        <div className="container topic-grid">
          <div className="topic-main">
            <div className="topic-byline">
              <span>By <b>NiTi_LAB</b></span>
              <span>{Math.max(2, Math.round(t.sections.map((s) => s.p).join(' ').split(/\s+/).length / 200))} minute read</span>
            </div>
            <ShareRow title={`${t.title}: explained by NiTi_LAB`} />
            <p className="topic-lede">{t.summary}</p>
            {t.sections.map((s) => (
              <section key={s.h} className="topic-sec">
                <h2>{s.h}</h2>
                <p>{s.p}</p>
              </section>
            ))}
            <section className="topic-sec ask-box">
              <h2>Questions to ask your leaders</h2>
              <ol>{t.questions.map((q) => <li key={q}>{q}</li>)}</ol>
              <Link className="text-link" to="/lab/ward-needs/">Build your own list of questions <Arrow /></Link>
            </section>
            {t.sources?.length > 0 && (
              <section className="topic-sec sources">
                <h3>Sources and further reading</h3>
                <ul>{t.sources.map((s) => <li key={s.url + s.label}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
              </section>
            )}
          </div>
          <aside className="topic-side">
            <div className="side-box">
              <h3>Key facts</h3>
              <dl>{t.facts.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}</dl>
            </div>
            {quiz && <QuizCard quiz={quiz} />}
            {t.related?.guide && <Link className="side-link" to={t.related.guide}><span>In-depth guide</span><b>Read the full explainer →</b></Link>}
            {t.related?.tool && <Link className="side-link" to={t.related.tool}><span>Free tool</span><b>Try it yourself →</b></Link>}
          </aside>
        </div>
      </article>
      {(posts.length > 0 || vids.length > 0) && (
        <section className="section section--surface" aria-labelledby="rel-title">
          <div className="container">
            <SectionHead eyebrow="More on this topic" title="Read and watch" id="rel-title" />
            <div className="grid g3">
              {posts.map((p) => <PostCard key={p.slug} post={p} />)}
              {vids.map((v) => <VideoCard key={v.id} v={v} />)}
            </div>
          </div>
        </section>
      )}
      <section className="section" aria-labelledby="other-topics">
        <div className="container">
          <SectionHead eyebrow="Policy topics" title="Explore another topic" id="other-topics" />
          <div className="topic-mini">{others.map((o) => <Link key={o.slug} to={`/policy/${o.slug}/`} aria-label={o.title}><Cover color={o.color} ne={o.ne} label={o.title} size="sm" /></Link>)}</div>
        </div>
      </section>
    </>
  )
}
