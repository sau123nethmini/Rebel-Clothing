import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { whatsappLink } from '../data/config'
import { CATEGORIES, PRODUCTS } from '../data/products'

// Only show a filter button when that category has products
const FILTERS = [
  { id: 'all', label: 'All' },
  ...CATEGORIES.filter((c) => PRODUCTS.some((p) => p.category === c.id)),
]

export default function Shop() {
  // The chosen filter is kept in the link, e.g. /shop?category=hoodies
  const [params, setParams] = useSearchParams()
  const wanted = params.get('category')
  const active = FILTERS.some((f) => f.id === wanted) ? wanted : 'all'
  const shown = active === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)

  const choose = (id) => setParams(id === 'all' ? {} : { category: id }, { replace: true })

  return (
    <>
      <section className="page-head">
        <div>
          <p className="label">Drop 01 · {PRODUCTS.length} pieces</p>
          <h1>SHOP</h1>
        </div>
        <div className="filters" role="group" aria-label="Filter products">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={filter.id === active ? 'filter active' : 'filter'}
              aria-pressed={filter.id === active}
              onClick={() => choose(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 120 }}>
        <div className="toolbar">
          <span aria-live="polite">Showing {shown.length} {shown.length === 1 ? 'product' : 'products'}</span>
          <span>Sort: Newest</span>
        </div>
        <div className="grid shop-grid">
          {shown.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="box box--red" style={{ marginBottom: 96 }}>
        <h2>SEEN SOMETHING? MESSAGE US.</h2>
        <a href={whatsappLink()} className="btn btn--dark" target="_blank" rel="noopener noreferrer">
          Order on WhatsApp
        </a>
      </section>
    </>
  )
}
