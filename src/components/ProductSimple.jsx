import { useState } from 'react'
import { Link } from 'react-router-dom'
import { whatsappLink } from '../data/config'
import { formatPrice } from '../data/products'
import ProductDetails from './ProductDetails'

// Normal product page: photo on the left, options and order button on the right
export default function ProductSimple({ product }) {
  const [size, setSize] = useState(product.sizes.includes('L') ? 'L' : product.sizes[0])
  const [colour, setColour] = useState(product.colours[0])

  const message = product.soldOut
    ? `Hi Rebel, is the ${product.name} (${colour}, size ${size}) coming back?`
    : `Hi Rebel, I want the ${product.name} – ${colour} – Size ${size}.`

  return (
    <section className="product">
      <div className="gallery">
        <img className="gallery__main" src={product.image} alt={product.name} />
      </div>

      <div className="info">
        <div>
          {product.soldOut ? <span className="badge">SOLD OUT</span> : product.isNew && <span className="badge">NEW · DROP 01</span>}
          <h1>{product.name.toUpperCase()}</h1>
          <p className="price">{formatPrice(product.price)}</p>
        </div>

        <div>
          <p className="option-label"><span>Colour: <strong>{colour}</strong></span></p>
          {product.colours.length > 1 && (
            <div className="size-grid" role="group" aria-label="Colour">
              {product.colours.map((c) => (
                <button key={c} type="button" className={c === colour ? 'size active' : 'size'} aria-pressed={c === colour} onClick={() => setColour(c)}>
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="option-label">
            <span>Size: <strong>{size}</strong></span>
            <Link to="/size-guide">Size guide</Link>
          </p>
          <div className="size-grid" role="group" aria-label="Size">
            {product.sizes.map((s) => (
              <button key={s} type="button" className={s === size ? 'size active' : 'size'} aria-pressed={s === size} onClick={() => setSize(s)}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="order">
          <a href={whatsappLink(message)} className={product.soldOut ? 'btn btn--outline' : 'btn btn--red'} target="_blank" rel="noopener noreferrer">
            {product.soldOut ? 'Ask about a restock' : 'Order on WhatsApp'}
          </a>
          <p className="preview"><span>Your message</span>{message}</p>
        </div>

        <ProductDetails product={product} />
      </div>
    </section>
  )
}
