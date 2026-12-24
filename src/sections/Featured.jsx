import { Link } from 'react-router-dom'
import FeaturedCard from '../components/FeaturedCard'
import Reveal from '../components/Reveal'
import RevealTitle from '../components/RevealTitle'
import { FEATURED_IDS } from '../data/drop'
import { getProduct } from '../data/products'

const FEATURED = FEATURED_IDS.map(getProduct).filter(Boolean)

export default function Featured() {
  return (
    <section className="section container">
      <div className="section-head">
        <RevealTitle lines={['DROP 01:', 'THE COLLECTION']} />
        <Reveal><Link to="/shop" className="link-line">View all products</Link></Reveal>
      </div>
      <div className="grid">
        {FEATURED.map((product, i) => (
          <Reveal key={product.id} delay={i * 110}><FeaturedCard product={product} /></Reveal>
        ))}
      </div>
    </section>
  )
}
