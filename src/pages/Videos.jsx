import { photoBg } from '../components/Landmarks'
import { VideoCard, NewsletterBand } from '../components/Editorial'
import { VIDEOS } from '../lib/editorial'

export default function Videos() {
  return (
    <>
      <section className="ed-hero ed-hero--photo" style={photoBg('townSquare', 1920, 720)} aria-labelledby="vid-title">
        <div className="container">
          <span className="eyebrow">Watch · भिडियो</span>
          <h1 id="vid-title">Short videos on how Nepal is governed</h1>
          <p className="lede">Hand-picked explainers and animations on local government, budgets and elections, from NiTi_LAB and trusted organisations. Each video loads only when you press play.</p>
        </div>
      </section>
      <section className="section section--tight" aria-label="Videos">
        <div className="container grid g3 video-grid">{VIDEOS.map((v) => <VideoCard key={v.id} v={v} />)}</div>
      </section>
      <NewsletterBand />
    </>
  )
}
