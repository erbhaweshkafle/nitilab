import { PageHero, SectionHead } from '../components/UI'
import { PHOTOS, src } from '../lib/images'
import { Link } from 'react-router-dom'
import { POSTS, imgUrl, photoSource } from '../lib/editorial'
import { PHOTOS_PX, pxSrc } from '../components/Landmarks'

export default function Credits() {
  return (
    <>
      <PageHero eyebrow="Credits" title="Photography on this website"
        lede="Article photographs are from Pexels (Pexels License) and other site photographs are from Unsplash (Unsplash License). Thank you to the photographers." />
      <section className="section" aria-labelledby="px-title">
        <div className="container">
          <SectionHead eyebrow="Pexels" title="Article photos" id="px-title" />
          <div className="grid g3">
            {POSTS.filter((p) => p.cover && photoSource(p.cover) === 'Pexels').map((p) => (
              <figure className="card post" key={p.slug}>
                <div className="thumb"><img src={imgUrl(p.cover, 800, 450)} alt={p.coverAlt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                <figcaption className="body">
                  <h3 style={{ fontSize: '1.05rem' }}><Link to={`/insights/${p.slug}/`}>{p.title}</Link></h3>
                  <p className="muted small" style={{ margin: 0 }}>Photo by <a href={p.coverCreditUrl || 'https://www.pexels.com/'} target="_blank" rel="noopener noreferrer">{p.coverCredit || 'a Pexels photographer'}</a> on <a href="https://www.pexels.com/" target="_blank" rel="noopener noreferrer">Pexels</a></p>
                </figcaption>
              </figure>
            ))}
          </div>
          <h3 className="h3" style={{ marginTop: '2.5rem' }}>Page and section photos</h3>
          <div className="grid g3">
            {Object.entries(PHOTOS_PX).filter(([, p]) => !POSTS.some((x) => x.cover && x.cover.includes(String(p.id)))).map(([k, p]) => (
              <figure className="card post" key={k}>
                <div className="thumb"><img src={pxSrc(k, 800, 450)} alt={p.alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                <figcaption className="body"><p className="muted small" style={{ margin: 0 }}>{p.alt}. Photo by <a href={p.url} target="_blank" rel="noopener noreferrer">{p.by}</a> on <a href="https://www.pexels.com/" target="_blank" rel="noopener noreferrer">Pexels</a></p></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--surface" aria-labelledby="cr-title">
        <div className="container">
          <SectionHead eyebrow="Unsplash" title="Other photos" id="cr-title" />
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
