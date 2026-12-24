import { Link } from 'react-router-dom'
import { formatPrice } from '../data/products'
import useTilt from '../hooks/useTilt'

export default function ProductCard({ product }) {
  const tiltRef = useTilt()

  return (
    <Link to={`/product/${product.id}`} className="card">
      <div className={product.cutout ? 'card__img card__img--cutout tilt' : 'card__img tilt'} ref={tiltRef}>
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.soldOut && <span className="tag tag--light">SOLD OUT</span>}
        {product.isNew && !product.soldOut && <span className="tag">NEW</span>}
      </div>
      <div className="card__row">
        <span>{product.name}</span>
        <span>{formatPrice(product.price)}</span>
      </div>
      <span className="card__meta">
        {product.colours.length > 2 ? `${product.colours.length} colours` : product.colours.join(' · ')}
      </span>
    </Link>
  )
}
