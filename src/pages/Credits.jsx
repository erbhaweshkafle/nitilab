import { PageHero, SectionHead } from '../components/UI'
import { PHOTOS, src } from '../lib/images'

export default function Credits() {
  return (
    <>
      <PageHero eyebrow="Credits" title="Photography on this website"
        lede="All photographs are from Unsplash and are used under the Unsplash License. Thank you to the photographers." />
      <section className="section" aria-labelledby="cr-title">
        <div className="container">
          <SectionHead eyebrow="Unsplash" title="Photo credits" id="cr-title" />
          <div className="grid g3">
            {Object.entries(PHOTOS).map(([k, p]) => (
              <figure className="card post" key={k} data-reveal>
                <div className="thumb"><img src={src(p, 800)} alt={p.alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                <figcaption className="body">
                  <h3 style={{ fontSize: '1.05rem' }}>{p.alt}</h3>
                  <p className="muted small" style={{ margin: 0 }}>{p.place && `${p.place} · `}Photo by <a href={`${p.page}?utm_source=nitilab&utm_medium=referral`} target="_blank" rel="noopener noreferrer">{p.by}</a> on <a href="https://unsplash.com/?utm_source=nitilab&utm_medium=referral" target="_blank" rel="noopener noreferrer">Unsplash</a></p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: '2rem' }}>Party colours used in election charts are for readability only and do not represent official party colours or symbols. Logo and brand © NiTi_LAB.</p>
        </div>
      </section>
    </>
  )
}
