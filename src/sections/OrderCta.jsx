import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import RevealTitle from '../components/RevealTitle'
import { whatsappLink } from '../data/config'
import useScrollMotion from '../hooks/useScrollMotion'

// The two lines slide past each other as you scroll, and meet in the middle
const moveLines = (title, p) => {
  const distance = window.innerWidth < 700 ? 24 : 260
  ;[...title.children].forEach((line, i) => {
    line.style.transform = `translateX(${(p - 0.5) * (i % 2 ? -distance : distance)}px)`
  })
}

// Size guide box and the last "Order on WhatsApp" call
export default function OrderCta() {
  const titleRef = useScrollMotion(moveLines)

  return (
    <>
      <section className="box">
        <div>
          <RevealTitle lines={['FIND YOUR FIT']} />
          <p>Oversized cuts. Check the size chart before you order.</p>
        </div>
        <Link to="/size-guide" className="btn btn--outline">Size guide</Link>
      </section>

      <section className="cta">
        <p className="label">No cart. No waiting.</p>
        <h2 ref={titleRef}>
          <span className="cta-line">PICK IT. MESSAGE US.</span>{' '}
          <span className="cta-line">IT'S YOURS.</span>
        </h2>
        <Reveal>
          <a href={whatsappLink()} className="btn btn--red" target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
        </Reveal>
      </section>
    </>
  )
}
