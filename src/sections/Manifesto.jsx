import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import useScrollMotion from '../hooks/useScrollMotion'

const movePhoto = (img, p) => { img.style.objectPosition = `center ${20 + p * 30}%` }

export default function Manifesto() {
  const photoRef = useScrollMotion(movePhoto)

  return (
    <section className="section container split">
      <img
        ref={photoRef}
        className="split__img"
        src="/images/manifesto.webp"
        alt="Model in a black slogan hoodie on a red background"
        loading="lazy"
      />
      <Reveal className="split__text">
        <p className="label">Manifesto</p>
        <h2>WE DON'T DRESS<br />TO <span className="highlight">FIT IN.</span></h2>
        <p className="body-text">[BRAND STORY – 3 to 5 lines from Kalindu: who Rebel is, where it started, what it stands for.]</p>
        <Link to="/about" className="link-line" style={{ alignSelf: 'flex-start' }}>Read our story</Link>
      </Reveal>
    </section>
  )
}
