import { photoBg } from '../components/Landmarks'
import { Link, useParams } from 'react-router-dom'
import { SectionHead } from '../components/UI'
import { Quiz } from '../components/Interactive'
import { QuizCard, NewsletterBand } from '../components/Editorial'
import { QUIZZES, quizBySlug, topicBySlug } from '../lib/editorial'

export function QuizHub() {
  return (
    <>
      <section className="ed-hero ed-hero--photo" style={photoBg('village', 1920, 720)} aria-labelledby="quiz-title">
        <div className="container">
          <span className="eyebrow">Quizzes · प्रश्नोत्तर</span>
          <h1 id="quiz-title">How well do you know your democracy?</h1>
          <p className="lede">Short quizzes with an explanation and the relevant law after every answer, so you learn something even when you get it wrong.</p>
        </div>
      </section>
      <section className="section section--tight" aria-label="All quizzes">
        <div className="container qgrid">{QUIZZES.map((q) => <QuizCard key={q.slug} quiz={q} />)}</div>
      </section>
      <NewsletterBand />
    </>
  )
}

export function QuizPage() {
  const { slug } = useParams()
  const q = quizBySlug(slug)
  if (!q) return <QuizHub />
  const t = topicBySlug(q.topic)
  const others = QUIZZES.filter((x) => x.slug !== q.slug)
  return (
    <>
      <section className="topic-band" style={{ '--c': q.color }} aria-labelledby="qz-title">
        <div className="container">
          <Link className="topic-back" to="/quiz/">← All quizzes</Link>
          <h1 id="qz-title"><span className="topic-bar" aria-hidden="true" />{q.title}</h1>
          <p className="topic-ne">{q.level || 'Beginner'} · {q.questions.length} questions · {q.blurb}</p>
        </div>
      </section>
      <section className="section section--tight" aria-label="Quiz">
        <div className="container quiz-stage">
          <Quiz data={q.questions} storeKey={`nl_quiz_${q.slug}`} shareTo={`/quiz/${q.slug}/`} name={`the NiTi_LAB quiz “${q.title}”`}
            more={t ? { to: `/policy/${t.slug}/`, label: `Learn about ${t.title.toLowerCase()}` } : null} />
        </div>
      </section>
      <section className="section section--surface" aria-labelledby="more-q">
        <div className="container">
          <SectionHead eyebrow="Keep going" title="More quizzes" id="more-q" />
          <div className="qgrid">{others.map((o) => <QuizCard key={o.slug} quiz={o} />)}</div>
        </div>
      </section>
    </>
  )
}
