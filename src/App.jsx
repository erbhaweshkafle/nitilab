import { lazy } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import WhoWeServe from './pages/WhoWeServe'
import Insights from './pages/Insights'
import Ethics from './pages/Ethics'
import Partner from './pages/Partner'
import Transparency from './pages/Transparency'
import Contact from './pages/Contact'
import { LocalElection2027, LocalElection2027Ne } from './pages/LocalElection2027'
import { LocalGovernment, ElectoralSystem } from './pages/Explainers'
import Credits from './pages/Credits'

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

export default function App() {
  return (
    <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="who-we-serve" element={<WhoWeServe />} />
          <Route path="insights" element={<Insights />} />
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
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
  )
}
