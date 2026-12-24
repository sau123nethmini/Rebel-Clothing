import { useState } from 'react'
import { Link } from 'react-router-dom'
import { whatsappLink } from '../data/config'
import { formatPrice } from '../data/products'
import useTilt from '../hooks/useTilt'

// Home page card: pick a size and order straight away
export default function FeaturedCard({ product }) {
  const tiltRef = useTilt(8)
  const [size, setSize] = useState(product.sizes.includes('L') ? 'L' : product.sizes[0])
  const link = `/product/${product.id}`
  const message = product.soldOut
    ? `Hi Rebel, is the ${product.name} (${product.colours[0]}, size ${size}) coming back?`
    : `Hi Rebel, I want the ${product.name} – ${product.colours[0]} – Size ${size}.`

  return (
    <article className="card card--boxed tilt" ref={tiltRef}>
      <Link to={link} className={product.cutout ? 'card__img card__img--cutout' : 'card__img'}>
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.soldOut && <span className="tag tag--light">SOLD OUT</span>}
        {product.isNew && !product.soldOut && <span className="tag">NEW</span>}
      </Link>
      <div className="card__body">
        <div className="card__row">
          <Link to={link}>{product.name}</Link>
          <span>{formatPrice(product.price)}</span>
        </div>
        <div className="sizes-mini" role="group" aria-label={`Size for ${product.name}`}>
          {product.sizes.map((s) => (
            <button key={s} type="button" aria-pressed={s === size} onClick={() => setSize(s)}>{s}</button>
          ))}
        </div>
        <a href={whatsappLink(message)} className="btn btn--outline" target="_blank" rel="noopener noreferrer">
          {product.soldOut ? 'Ask about a restock' : 'Order on WhatsApp'}
        </a>
      </div>
    </article>
  )
}
