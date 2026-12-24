import { DELIVERY_INFO } from '../data/products'

export default function ProductDetails({ product, style }) {
  return (
    <div className="details" style={style}>
      <div>
        <h3>Details</h3>
        <p>{product.details || '[FABRIC, GSM, PRINT TYPE – from Kalindu]'}</p>
      </div>
      <div>
        <h3>Fit</h3>
        <p>Oversized fit with a dropped shoulder. Take your usual size for a loose look.</p>
      </div>
      <div>
        <h3>Delivery</h3>
        <p>{DELIVERY_INFO}</p>
      </div>
    </div>
  )
}
