import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { PageHero } from '../components/UI'
import FormBuilder from '../components/FormBuilder'
import FORMS from '../data/forms.json'
import { CONTACT } from '../lib/site'

const CHOICES = ['contact', 'cohort', 'campaign', 'office', 'workshop', 'media', 'careers', 'concern']
// Old ?topic= links from around the site map onto the right form
const TOPIC_MAP = { general: 'contact', civic: 'workshop', campaign: 'campaign', cohort: 'cohort', office: 'office', research: 'contact', transparency: 'contact', ethics: 'concern', correction: 'contact', press: 'media', careers: 'careers', workshop: 'workshop', media: 'media', concern: 'concern' }
const PREFILL = { correction: { topic: 'Report an error in our content' }, transparency: { topic: 'Funding or transparency' } }

export default function Contact() {
  const { search } = useLocation()
  const nav = useNavigate()
  const topic = new URLSearchParams(search).get('topic') || ''
  const [form, setForm] = useState(TOPIC_MAP[topic] || 'contact')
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
        lede="Choose what you need and we will route it to the right person. We reply to every message within five working days, on equal terms whatever your party affiliation." />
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
            <span className="eyebrow">{form === 'concern' ? 'Accountability' : 'Enquiry'}</span>
            <h2>{def.title}</h2>
            <p className="muted">{def.blurb}</p>
            <FormBuilder id={form} initial={PREFILL[topic] || {}} />
          </div>
        </div>
      </section>
    </>
  )
}
