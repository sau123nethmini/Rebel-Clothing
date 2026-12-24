import { Link } from 'react-router-dom'
import { INSTAGRAM_URL } from '../data/config'

const VALUES = [
  { title: 'OVERSIZED BY DESIGN', text: 'Every cut is made to sit loose and heavy, the way streetwear should.' },
  { title: 'LIMITED DROPS', text: "Small runs. When a drop is gone, it's gone." },
  { title: 'MADE IN SRI LANKA', text: '[CONFIRM WITH KALINDU – where the pieces are made and printed.]' },
]

// DUMMY photos: replace with Rebel's own Instagram photos
const PHOTOS = ['hero', 'model-hoodie', 'manifesto', 'street', 'escalator', 'train']

export default function About() {
  return (
    <>
      <section className="about-hero">
        <img className="cover-bg" src="/images/crowd.webp" alt="Model standing still in a moving crowd" />
        <div className="shade" />
        <div>
          <p className="label">About Rebel</p>
          <h1>BORN TO<br />STAND OUT.</h1>
        </div>
      </section>

      <section className="story">
        <div><p className="label">Our story</p></div>
        <div>
          <p className="lead">[OPENING LINE – one strong sentence from Kalindu about why Rebel started.]</p>
          <p className="body-text" style={{ maxWidth: 640 }}>
            [BRAND STORY – where it started, who it's for, how the pieces are made. 3 to 5 lines from Kalindu.]
          </p>
        </div>
      </section>

      <section className="values">
        {VALUES.map((value, i) => (
          <div className="value" key={value.title}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            <h2>{value.title}</h2>
            <p>{value.text}</p>
          </div>
        ))}
      </section>

      <section className="section section--dark container">
        <div className="section-head">
          <h2>FOLLOW THE MOVEMENT</h2>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="link-line">
            @_rebel_clothin_ on Instagram
          </a>
        </div>
        <div className="ig-grid">
          {PHOTOS.map((name) => (
            <a key={name} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="See Rebel on Instagram">
              <img src={`/images/${name}.webp`} alt="" loading="lazy" />
            </a>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>WEAR THE REBELLION.</h2>
        <Link to="/shop" className="btn btn--light">Shop the drop</Link>
      </section>
    </>
  )
}
