import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { PageHero } from '../components/UI'
import FormBuilder from '../components/FormBuilder'
import FORMS from '../data/forms.json'
import { CONTACT } from '../lib/site'
import { electionBySlug, serviceById } from '../lib/content'

const CHOICES = ['proposal', 'databrief', 'training', 'office', 'contact', 'media', 'careers', 'concern']
// Old ?topic= links from around the site map onto the right form
const TOPIC_MAP = { general: 'contact', contact: 'contact', civic: 'workshop', campaign: 'proposal', proposal: 'proposal', databrief: 'databrief', data: 'databrief', training: 'training', cohort: 'cohort', office: 'office', research: 'databrief', transparency: 'contact', ethics: 'concern', correction: 'contact', press: 'media', careers: 'careers', volunteer: 'careers', workshop: 'workshop', media: 'media', concern: 'concern', partner: 'partner' }
const PREFILL = { correction: { topic: 'Report an error in our content' }, transparency: { topic: 'Something else' } }

/** Turns ?election=&role=&services=&message=&level=&area= into form values (from the planner, packages and data preview). */
function prefillFrom(params, form) {
  const out = {}
  const e = electionBySlug(params.get('election') || '')
  if (form === 'proposal') {
    if (e) out.election = e.name
    const role = params.get('role'); if (role && FORMS.proposal.fields.find((f) => f.name === 'role').options.includes(role)) out.role = role
    const svc = (params.get('services') || '').split(',').map((id) => serviceById(id)?.title).filter(Boolean)
    if (svc.length) out.services = svc
  }
  if (form === 'databrief') {
    const level = params.get('level'); if (level && FORMS.databrief.fields.find((f) => f.name === 'level').options.includes(level)) out.level = level
    const area = params.get('area'); if (area) out.area = area.slice(0, 160)
  }
  const msg = params.get('message'); if (msg) out.message = msg.slice(0, 500)
  return out
}

export default function Contact() {
  const { search } = useLocation()
  const nav = useNavigate()
  const params = new URLSearchParams(search)
  const topic = params.get('topic') || ''
  const [form, setForm] = useState(TOPIC_MAP[topic] || 'proposal')
  const formRef = useRef(null)
  useEffect(() => { if (TOPIC_MAP[topic]) setForm(TOPIC_MAP[topic]) }, [topic])
  const pick = (k) => {
    setForm(k)
    nav(`/contact/?topic=${k}`, { replace: true, preventScrollReset: true })
    if (window.matchMedia('(max-width: 900px)').matches) setTimeout(() => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }
  const def = FORMS[form]
  return (
    <>
      <PageHero eyebrow="Contact" title="How can we help?"
        lede="Tell us about your election and we will come back with a plan. Proposals usually go out within two working days, and everything you share stays confidential." />
      <section className="section" aria-label="Contact forms">
        <div className="container contact-layout">
          <aside className="contact-side">
            <h2 className="side-title">What do you need?</h2>
            <div className="form-chooser" role="tablist" aria-label="Choose a form" aria-orientation="vertical">
              {CHOICES.map((k) => (
                <button key={k} type="button" role="tab" aria-selected={form === k} aria-controls="contact-form" onClick={() => pick(k)} className={k === 'concern' ? 'is-concern' : ''}>
                  <b>{FORMS[k].title}</b>
                  <span>{FORMS[k].blurb}</span>
                </button>
              ))}
            </div>
            <div className="contact-card">
              <h2>Contact details</h2>
              <ul className="contact-list">
                <li><div><small>Office</small><a href={CONTACT.map} target="_blank" rel="noopener noreferrer">{CONTACT.address}</a></div></li>
                <li><div><small>Email</small><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div></li>
                <li><div><small>Phone</small><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></div></li>
                <li><div><small>Office hours</small><span>{CONTACT.hours}</span></div></li>
              </ul>
            </div>
          </aside>
          <div className="form-card" id="contact-form" role="tabpanel" ref={formRef} key={form}>
            <span className="eyebrow">{form === 'concern' ? 'Accountability' : form === 'proposal' ? 'Free · no obligation' : 'Enquiry'}</span>
            <h2>{def.title}</h2>
            <p className="muted">{def.blurb}</p>
            <FormBuilder id={form} initial={{ ...(PREFILL[topic] || {}), ...prefillFrom(params, form) }} />
          </div>
        </div>
      </section>
    </>
  )
}
