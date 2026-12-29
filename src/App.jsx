import { lazy } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import WhoWeServe from './pages/WhoWeServe'
import Ethics from './pages/Ethics'
import Partner from './pages/Partner'
import Transparency from './pages/Transparency'
import Contact from './pages/Contact'
import { LocalElection2027, LocalElection2027Ne } from './pages/LocalElection2027'
import { LocalGovernment, ElectoralSystem } from './pages/Explainers'
import Credits from './pages/Credits'
import { CampaignsHub, CampaignType } from './pages/Campaigns'
import DataHub from './pages/DataHub'
import Training from './pages/Training'
import { LabHub, LabTool } from './pages/Lab'
import { PolicyHub, TopicPage } from './pages/Policy'
import { ArticlesIndex, ArticlePage } from './pages/Articles'
import Videos from './pages/Videos'
import { QuizHub, QuizPage } from './pages/Quizzes'
import Leaders from './pages/Leaders'
import { AboutPlatform, Standards, Methodology, Corrections } from './pages/Trust'

const Elections = lazy(() => import('./pages/Elections'))


function NotFound() {
  return (
    <section className="page-hero plain not-found">
      <div className="container narrow">
        <span className="eyebrow">Error 404</span>
        <h1>This page has moved or does not exist.</h1>
        <p className="lede" style={{ marginInline: 'auto' }}>Use the search, or head back to the home page.</p>
        <div className="btn-row" style={{ justifyContent: 'center' }}><Link className="btn btn--light" to="/">Go home</Link><Link className="btn btn--ghost-light" to="/contact/">Contact us</Link></div>
      </div>
    </section>
  )
}

/** Safety net: if /admin/ ever reaches the React app, hand over to the real admin page. */
function AdminRedirect() {
  if (typeof window !== 'undefined') window.location.replace(`${import.meta.env.BASE_URL}admin/index.html`)
  return <section className="page-loading" role="status"><span>Opening the admin panel…</span></section>
}

export default function App() {
  return (
    <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<AboutPlatform />} />
          <Route path="standards" element={<Standards />} />
          <Route path="methodology" element={<Methodology />} />
          <Route path="corrections" element={<Corrections />} />
          <Route path="leaders/about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="who-we-serve" element={<WhoWeServe />} />
          <Route path="campaigns" element={<CampaignsHub />} />
          <Route path="campaigns/:slug" element={<CampaignType />} />
          <Route path="lab" element={<LabHub />} />
          <Route path="lab/:tool" element={<LabTool />} />
          <Route path="data" element={<DataHub />} />
          <Route path="training" element={<Training />} />
          <Route path="insights" element={<ArticlesIndex />} />
          <Route path="insights/:slug" element={<ArticlePage />} />
          <Route path="policy" element={<PolicyHub />} />
          <Route path="policy/:slug" element={<TopicPage />} />
          <Route path="videos" element={<Videos />} />
          <Route path="quiz" element={<QuizHub />} />
          <Route path="quiz/:slug" element={<QuizPage />} />
          <Route path="leaders" element={<Leaders />} />
          <Route path="elections" element={<Elections />} />
          <Route path="election-map" element={<Elections explore />} />
          <Route path="nepal-local-election-2027" element={<LocalElection2027 />} />
          <Route path="nepal-local-election-2027-ne" element={<LocalElection2027Ne />} />
          <Route path="local-government-nepal" element={<LocalGovernment />} />
          <Route path="electoral-system-nepal" element={<ElectoralSystem />} />
          <Route path="ethics" element={<Ethics />} />
          <Route path="partner" element={<Partner />} />
          <Route path="transparency" element={<Transparency />} />
          <Route path="contact" element={<Contact />} />
          <Route path="credits" element={<Credits />} />
          <Route path="admin/*" element={<AdminRedirect />} />
          <Route path=":prefix/admin/*" element={<AdminRedirect />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
  )
}
