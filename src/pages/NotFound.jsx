import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="cta">
      <p className="label">Error 404</p>
      <h2>PAGE NOT FOUND.</h2>
      <Link to="/shop" className="btn btn--light">Go to the shop</Link>
    </section>
  )
}
