import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import ProductRunway from '../components/ProductRunway'
import ProductSimple from '../components/ProductSimple'
import { getCategoryLabel, getProduct, getRelated } from '../data/products'
import NotFound from './NotFound'

export default function Product() {
  const { id } = useParams()
  const product = getProduct(id)
  if (!product) return <NotFound />

  // Products with "looks" get the big lineup page, the rest get the normal one
  const View = product.looks ? ProductRunway : ProductSimple

  return (
    <>
      <p className="breadcrumb">
        <Link to="/shop">Shop</Link> / <Link to={`/shop?category=${product.category}`}>{getCategoryLabel(product.category)}</Link> / {product.name}
      </p>
      <View key={product.id} product={product} />
      <section className="related">
        <h2>YOU MAY ALSO LIKE</h2>
        <div className="grid">
          {getRelated(product).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  )
}
