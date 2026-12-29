import { Link, useParams } from 'react-router-dom'
import { SectionHead, CTA } from '../components/UI'
import { CandidateType, PostCheck, SpeechLab, WinNumber, ToolTiles, TOOLS } from '../components/Lab'
import { Arrow } from '../components/Icons'

const PAGES = {
  'candidate-type': { kicker: 'Niti · Leader type test', title: 'What kind of leader are you?', lede: 'Eight quick questions about how you lead. Get your type, what you are great at, what to watch out for and what you need from a campaign. Then share your card.', C: CandidateType },
  'post-check': { kicker: 'Algorithm · Post check', title: 'Will the algorithm like your post?', lede: 'Paste any post or caption, in Nepali or English. See how it scores on the signals platforms reward, and exactly what to fix before you hit publish.', C: PostCheck },
  speech: { kicker: 'Present · Speech lab', title: 'Make your speech land', lede: 'Paste a speech to see how long it runs and how clear, personal and convincing it sounds. Then practise it on the free teleprompter.', C: SpeechLab },
  'win-number': { kicker: 'Data · Win number', title: 'How many votes do you need?', lede: 'Start from your area’s 2022 result or your own numbers. See your win number, how many people to meet each day and how many volunteers it takes.', C: WinNumber }
}

export function LabHub() {
  return (
    <>
      <section className="lab-hero" aria-labelledby="lab-title">
        <div className="container">
          <span className="eyebrow">NiTi Lab · free tools</span>
          <h1 id="lab-title">Test yourself <span className="accent">before voters do.</span></h1>
          <p className="lede">Free tools built on policy, data and how social media algorithms work. No sign-up, and nothing you type leaves your device.</p>
        </div>
      </section>
      <section className="section section--tight" aria-label="Tools">
        <div className="container"><ToolTiles /></div>
      </section>
      <CTA title="Tried the tools? Let us run the real thing." text="We prepare, present and manage candidates and organisations for every election in Nepal."
        primary={{ to: '/contact/?topic=proposal', label: 'Work with us' }} secondary={{ to: '/services/', label: 'What we do' }} />
    </>
  )
}

export function LabTool() {
  const { tool } = useParams()
  const p = PAGES[tool]
  if (!p) return <LabHub />
  const C = p.C
  const others = TOOLS.filter((t) => t.slug !== tool).slice(0, 4).map((t) => t.slug)
  return (
    <>
      <section className="lab-hero lab-hero--tool" aria-labelledby="tool-title">
        <div className="container">
          <Link className="lab-back" to="/lab/">← All tools</Link>
          <span className="eyebrow">{p.kicker}</span>
          <h1 id="tool-title">{p.title}</h1>
          <p className="lede">{p.lede}</p>
        </div>
      </section>
      <section className="section section--tight lab-stage" aria-label={p.title}>
        <div className="container"><C /></div>
      </section>
      <section className="section section--surface" aria-labelledby="more-tools">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Keep going" title="More free tools" id="more-tools" />
            <Link className="btn btn--ghost" to="/lab/">All tools <Arrow /></Link>
          </div>
          <ToolTiles only={others} />
        </div>
      </section>
    </>
  )
}
