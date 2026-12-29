import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SectionHead, Seg } from '../components/UI'
import { PostCard, ArticleBody, ShareRow, NewsletterBand, LiteYouTube, Cover } from '../components/Editorial'
import { HaveYourSay } from '../components/Interactive'
import { Arrow } from '../components/Icons'
import { POSTS, postBySlug, topicBySlug, fmtDate } from '../lib/editorial'

const GUIDES = [
  { title: 'How your local government works', to: '/local-government-nepal/', d: 'Wards, municipalities and rural municipalities: who is responsible for what.' },
  { title: "Nepal's mixed electoral system, explained", to: '/electoral-system-nepal/', d: 'How first-past-the-post and proportional representation work together.' },
  { title: "Nepal's 2027 local elections: what to know", to: '/nepal-local-election-2027/', d: 'Where the date stands and what is being elected.' },
  { title: 'स्थानीय तह निर्वाचन २०८४', to: '/nepal-local-election-2027-ne/', d: 'नेपालीमा पढ्नुहोस्।', ne: true }
]

export function ArticlesIndex() {
  const cats = useMemo(() => ['All', ...Array.from(new Set(POSTS.map((p) => p.category)))], [])
  const [cat, setCat] = useState('All')
  const list = POSTS.filter((p) => cat === 'All' || p.category === cat)
  const [lead, ...rest] = list
  return (
    <>
      <section className="ed-hero" aria-labelledby="art-title">
        <div className="container">
          <span className="eyebrow">Articles · लेख</span>
          <h1 id="art-title">Explainers, guides and data stories</h1>
          <p className="lede">Written for citizens, with sources. Free to read and share.</p>
        </div>
      </section>
      <section className="section section--tight" aria-label="Articles">
        <div className="container">
          <div className="head-row"><span className="small muted">{list.length} article{list.length === 1 ? '' : 's'}</span><Seg label="Filter" value={cat} onChange={setCat} options={cats} /></div>
          {lead && <PostCard post={lead} variant="feature" />}
          <div className="grid g3 post-grid">{rest.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
      <section className="section section--surface" aria-labelledby="guides-title">
        <div className="container">
          <SectionHead eyebrow="In-depth guides" title="Start here" id="guides-title" />
          <div className="guides">
            {GUIDES.map((g) => <Link key={g.to} to={g.to} className="guide" lang={g.ne ? 'ne' : undefined}><b>{g.title}</b><span>{g.d}</span></Link>)}
          </div>
        </div>
      </section>
      <section className="section" id="have-your-say" aria-labelledby="say-title">
        <div className="container split split--top">
          <SectionHead eyebrow="Have your say" title="What should we explain next?" id="say-title">
            <p>Vote on our next explainer, suggest a topic or ask a question. Every submission is read.</p>
          </SectionHead>
          <HaveYourSay />
        </div>
      </section>
      <NewsletterBand />
    </>
  )
}

export function ArticlePage() {
  const { slug } = useParams()
  const p = postBySlug(slug)
  if (!p) return <ArticlesIndex />
  const t = topicBySlug(p.topic)
  const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3)
  return (
    <>
      <section className="topic-band" style={{ '--c': p.color }} aria-labelledby="post-title">
        <div className="container">
          <Link className="topic-back" to="/insights/">← All articles</Link>
          <span className="post-kicker">{p.category}{t ? <> · <Link to={`/policy/${t.slug}/`}>{t.title}</Link></> : null}</span>
          <h1 id="post-title" className="post-h1"><span className="topic-bar" aria-hidden="true" />{p.title}</h1>
        </div>
      </section>
      <article className="section section--tight topic-article">
        <div className="container article-wrap">
          <div className="topic-byline">
            <span>By <b>{p.author}</b></span>
            <span>{fmtDate(p.date)} · {p.minutes} minute {p.video ? 'watch' : 'read'}</span>
          </div>
          <ShareRow title={p.title} />
          <p className="topic-lede">{p.summary}</p>
          {p.video && <div className="article-video"><LiteYouTube id={p.video} title={p.title} /></div>}
          {p.cover && !p.video && <div className="article-cover"><Cover image={p.cover} size="lg" /></div>}
          <ArticleBody markdown={p.body} />
          <div className="article-end">
            <p>Spotted an error? <Link to="/contact/?topic=correction">Tell us</Link> and we will correct it openly.</p>
            {t && <Link className="text-link" to={`/policy/${t.slug}/`}>More on {t.title.toLowerCase()} <Arrow /></Link>}
          </div>
        </div>
      </article>
      <section className="section section--surface" aria-labelledby="more-title">
        <div className="container">
          <SectionHead eyebrow="Keep reading" title="More articles" id="more-title" />
          <div className="grid g3">{more.map((m) => <PostCard key={m.slug} post={m} />)}</div>
        </div>
      </section>
      <NewsletterBand />
    </>
  )
}
