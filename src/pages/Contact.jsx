import { PageHero } from '../components/UI'
import EnquiryForm from '../components/Form'
import { I } from '../components/Icons'
import { CONTACT } from '../lib/site'

export const TOPICS = [
  { id: 'general', label: 'General enquiry' }, { id: 'civic', label: 'Civic education, workshops or media' },
  { id: 'campaign', label: 'Campaign strategy and execution' }, { id: 'cohort', label: 'Candidate-preparation cohort' },
  { id: 'office', label: 'Post-election office support' }, { id: 'research', label: 'Commissioned research or partnership' },
  { id: 'transparency', label: 'Funding or transparency question' }, { id: 'ethics', label: 'Ethics concern' },
  { id: 'correction', label: 'Report an error in our content' }, { id: 'press', label: 'Press and media' },
  { id: 'careers', label: 'Working with NiTi_LAB' }
]

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Get in touch"
        lede="Whether you are a citizen with a question, a candidate preparing to stand, an elected office or a potential partner, we would like to hear from you." />
      <section className="section" aria-label="Contact details and form">
        <div className="container split split--contact" style={{ alignItems: 'start' }}>
          <div className="section--dark" style={{ borderRadius: 24, padding: '2rem', position: 'sticky', top: 'calc(var(--header-h) + 24px)' }} data-reveal>
            <h2 style={{ fontSize: '1.6rem' }}>Contact details</h2>
            <ul className="contact-list" style={{ marginTop: '1.4rem' }}>
              <li><span className="ico">{I.pin}</span><div><small>Office</small><a href={CONTACT.map} target="_blank" rel="noopener noreferrer">{CONTACT.address}</a></div></li>
              <li><span className="ico">{I.mail}</span><div><small>Email</small><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div></li>
              <li><span className="ico">{I.phone}</span><div><small>Phone</small><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></div></li>
              <li><span className="ico">{I.clock}</span><div><small>Office hours</small><span style={{ color: '#fff' }}>{CONTACT.hours}</span></div></li>
            </ul>
            <p className="small" style={{ marginTop: '1.4rem' }}>We respond to enquiries about our services on equal terms, whatever your party affiliation. We do not accept requests that would breach our ethics code.</p>
          </div>
          <div className="form-card" data-reveal style={{ '--d': '.1s' }}>
            <h2 style={{ fontSize: '1.8rem' }}>Send us a message</h2>
            <p className="muted">We aim to reply within five working days.</p>
            <EnquiryForm topics={TOPICS} />
          </div>
        </div>
      </section>
    </>
  )
}
