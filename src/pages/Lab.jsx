import { Link, useParams } from 'react-router-dom'
import { SectionHead, CTA } from '../components/UI'
import { CandidateType, PostCheck, SpeechLab, WinNumber, ToolTiles, TOOLS } from '../components/Lab'
import { WardNeeds, VoteCount, ReportCard, CIVIC_TOOLS } from '../components/Civic'
import { Arrow } from '../components/Icons'

const PAGES = {
  'ward-needs': { kicker: 'For citizens · My ward, my questions', title: 'What does your ward need?', lede: 'Pick what your ward should fix first. You get the questions to ask every candidate who knocks on your door, ready to copy or share on WhatsApp.', C: WardNeeds },
  'vote-count': { kicker: 'For citizens · Every vote counts', title: 'Did your vote count?', lede: 'Find your municipality or rural municipality and see how close the last election really was. Then make sure you are ready for the next one.', C: VoteCount },
  'report-card': { kicker: 'For citizens · Hold leaders to account', title: 'Rate your local government', lede: 'How is your ward office doing on water, roads, health, schools and honesty? Give it a report card, download it and share it.', C: ReportCard },
  'candidate-type': { kicker: 'For future leaders · Leader type test', title: 'What kind of leader are you?', lede: 'Eight quick questions about how you lead. Get your type, what you are great at, what to watch out for and what to work on. Then share your card.', C: CandidateType },
  'post-check': { kicker: 'Algorithm · Post check', title: 'Will the algorithm like your post?', lede: 'Paste any post or caption, in Nepali or English. See how it scores on the signals platforms reward, and what to fix before you publish. Useful for leaders, activists, organisations and creators alike.', C: PostCheck },
  speech: { kicker: 'Speaking · Speech lab', title: 'Make your speech land', lede: 'Paste a speech to see how long it runs and how clear, personal and convincing it sounds. Then practise on the free teleprompter. Works for a ward meeting, a wedding toast or a TV interview.', C: SpeechLab },
  'win-number': { kicker: 'Data · Win number', title: 'How many votes does it take?', lede: 'Start from your area’s 2022 result or your own numbers. See how many votes win, how many people to meet each day and how many volunteers it takes.', C: WinNumber }
}
const ALL = [...CIVIC_TOOLS, ...TOOLS]

export function LabHub() {
  return (
    <>
      <section className="lab-hero" aria-labelledby="lab-title">
        <div className="container">
          <span className="eyebrow">NiTi Lab · नीति ल्याब</span>
          <h1 id="lab-title">Better leaders start <span className="accent">with better questions.</span></h1>
          <p className="lede">Free tools for every Nepali: know your leaders, ask them the right questions and see how much your vote matters. And if you want to lead yourself, test how ready you are. No sign-up, and nothing you type leaves your device.</p>
        </div>
      </section>
      <section className="section section--tight" aria-labelledby="civic-tools">
        <div className="container">
          <SectionHead eyebrow="For every citizen" title="Know your leaders. Ask better." id="civic-tools" />
          <ToolTiles items={CIVIC_TOOLS} />
        </div>
      </section>
      <section className="section section--tight" aria-labelledby="leader-tools">
        <div className="container">
          <SectionHead eyebrow="For people who want to lead" title="Get ready before you stand" id="leader-tools" />
          <ToolTiles items={TOOLS.slice(0, 4)} />
        </div>
      </section>
      <section className="section section--tight" aria-labelledby="learn-tools">
        <div className="container">
          <SectionHead eyebrow="Learn and explore" title="Data and plain-language guides" id="learn-tools" />
          <ToolTiles items={TOOLS.slice(4)} small />
        </div>
      </section>
      <CTA title="Running a campaign or an organisation?" text="NiTi_LAB also prepares, presents and manages candidates and organisations, for every election in Nepal."
        primary={{ to: '/services/', label: 'How we work with leaders' }} secondary={{ to: '/about/', label: 'About NiTi_LAB' }} />
    </>
  )
}

export function LabTool() {
  const { tool } = useParams()
  const p = PAGES[tool]
  if (!p) return <LabHub />
  const C = p.C
  const others = ALL.filter((t) => t.slug !== tool && t.slug in PAGES).slice(0, 4)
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
          <ToolTiles items={others} small />
        </div>
      </section>
    </>
  )
}
