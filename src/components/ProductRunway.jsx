import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { whatsappLink } from '../data/config'
import { BUNDLE_DISCOUNT, formatPrice } from '../data/products'
import ProductDetails from './ProductDetails'

const pad = (n) => String(n).padStart(2, '0')
const canHover = () => window.matchMedia('(hover: hover)').matches

function openWhatsApp(items, what) {
  const message = `Hi Rebel, I want ${what}:\n${items.map((item) => `• ${item}`).join('\n')}`
  window.open(whatsappLink(message), '_blank', 'noopener')
}

// Lineup of colours → tap a model → full view with pins → zoom on a piece → order
export default function ProductRunway({ product }) {
  const { looks } = product
  const [current, setCurrent] = useState(0)
  const [focused, setFocused] = useState(false)
  const [zoom, setZoom] = useState(-1) // which piece is zoomed in, -1 = none
  const [size, setSize] = useState(product.sizes.includes('L') ? 'L' : product.sizes[0])
  const [picked, setPicked] = useState([]) // e.g. ['0-1'] = look 0, piece 1
  const lineRef = useRef(null)

  const look = looks[current]
  const zoomed = look.pieces[zoom]
  const mainPiece = look.pieces.find((piece) => piece.main)

  const showLook = (i) => {
    setCurrent((i + looks.length) % looks.length)
    setZoom(-1)
  }
  const openFocus = () => { setFocused(true); setZoom(-1) }
  const closeFocus = () => { setFocused(false); setZoom(-1) }
  const toggleZoom = (i) => setZoom(zoom === i ? -1 : i)

  // On phones the lineup scrolls sideways: keep the chosen model in the middle
  useEffect(() => {
    const line = lineRef.current
    const model = line?.children[current]
    if (model && line.scrollWidth > line.clientWidth) {
      line.scrollTo({ left: model.offsetLeft - (line.clientWidth - model.clientWidth) / 2, behavior: 'smooth' })
    }
  }, [current])

  const describe = (piece, from) =>
    piece.main ? `${piece.name} – ${from.colour} – Size ${size}` : `${piece.name} (${piece.sub})`

  const togglePicked = (key) =>
    setPicked(picked.includes(key) ? picked.filter((k) => k !== key) : [...picked, key])

  const orderPicked = () => {
    const items = picked.map((key) => {
      const [l, p] = key.split('-').map(Number)
      return describe(looks[l].pieces[p], looks[l])
    })
    openWhatsApp(items, 'these pieces')
  }

  const clickPiece = (i) => {
    if (!focused) { setFocused(true); setZoom(i) }
    else if (canHover()) setZoom(i)
    else toggleZoom(i)
  }

  // Full look price shows only when every piece has a price
  const priceOf = (piece) => (piece.main ? product.price : piece.price)
  const prices = look.pieces.map(priceOf)
  const total = prices.includes(null)
    ? null
    : Math.round(prices.reduce((sum, price) => sum + price, 0) * (1 - BUNDLE_DISCOUNT / 100))

  return (
    <section className="rw-wrap" onKeyDown={(e) => { if (e.key === 'Escape') closeFocus() }}>
      <div className="rw">
        <div className={focused ? 'rw-stage focused' : 'rw-stage'}>
          <div className="rw-floor" />
          {['tl', 'tr', 'bl', 'br'].map((corner) => <span key={corner} className={`lk-corner ${corner}`} />)}

          <div className="rw-head">
            <span className="lk-chip">DROP 01 · HOODIE</span>
            <h1>WEAR IT<br />YOUR WAY.</h1>
            <p>One hoodie, {looks.length} colourways, styled head to toe. Tap a model to see every piece.</p>
          </div>

          <div className="rw-hud mono" aria-hidden="true">
            REBEL // PRODUCT.SYS<br />BUILD 2027.01 : ONLINE<br />RENDER : STUDIO_GREY
            <div className="lk-json mono">
              {'{ "product": '}<b>"HOODIE"</b>,<br />
              &nbsp;&nbsp;"colour": <b>"{look.colour}"</b>,<br />
              &nbsp;&nbsp;"fit": "oversized",<br />
              &nbsp;&nbsp;"status": "{product.soldOut ? 'sold_out' : 'in_stock'}"{' }'}
            </div>
          </div>

          <div className="rw-line" ref={lineRef} inert={focused}>
            {looks.map((l, i) => (
              <button
                key={l.key}
                type="button"
                className={i === current ? 'rw-model on' : 'rw-model'}
                aria-label={`${l.colour}. Open look`}
                onMouseEnter={() => { if (canHover()) showLook(i) }}
                onClick={() => { showLook(i); openFocus() }}
              >
                <img src={l.image} alt="" draggable="false" />
                <span className="tap">VIEW LOOK</span>
              </button>
            ))}
          </div>

          <div className="rw-focus" inert={!focused}>
            <div
              className={zoomed ? 'rw-frame lk-zoomed' : 'rw-frame'}
              style={zoomed && { transformOrigin: `${zoomed.x}% ${zoomed.y}%`, transform: 'scale(2.4)' }}
            >
              <img key={look.key} src={look.image} alt={`Model wearing the ${look.colour} hoodie`} />
              {look.pieces.map((piece, i) => (
                <button
                  key={piece.name}
                  type="button"
                  className={i === zoom ? 'lk-pin on' : 'lk-pin'}
                  style={{ left: `${piece.x}%`, top: `${piece.y}%` }}
                  aria-label={`${i + 1}: ${piece.name}`}
                  onClick={() => toggleZoom(i)}
                >
                  <i>{i + 1}</i><span>{piece.name}</span>
                </button>
              ))}
            </div>
            <div className="rw-flabel">
              <span className="mono">COLOURWAY {pad(current + 1)} / {pad(looks.length)}</span>
              <strong>{look.colour.toUpperCase()}</strong>
            </div>
            <button type="button" className="lk-close" aria-label="Back to all colours" onClick={closeFocus}>✕</button>
            <div className="lk-hint mono">
              {zoomed ? `${zoom + 1} · ${zoomed.name.toUpperCase()} — TAP AGAIN TO ZOOM OUT` : 'TAP A PIN OR A PIECE TO ZOOM IN'}
            </div>
          </div>

          <div className="lk-nav">
            <button type="button" className="lk-arrow" aria-label="Previous colour" onClick={() => showLook(current - 1)}>←</button>
            <div className="lk-dots" inert={focused}>
              {looks.map((l, i) => (
                <button key={l.key} type="button" className={i === current ? 'on' : ''} aria-label={l.colour} onClick={() => showLook(i)}>
                  {pad(i + 1)} · {l.colour.toUpperCase()}
                </button>
              ))}
            </div>
            <button type="button" className="lk-arrow" aria-label="Next colour" onClick={() => showLook(current + 1)}>→</button>
          </div>
        </div>

        <aside className="rw-panel" aria-label="Product details">
          <div className="rw-info">
            {product.soldOut ? <span className="badge">SOLD OUT</span> : product.isNew && <span className="badge">NEW · DROP 01</span>}
            <h2>{product.name.toUpperCase()}</h2>
            <p className="price">{formatPrice(product.price)}</p>

            <div className="rw-opt">
              <p className="option-label"><span>Colour: <strong>{look.colour}</strong></span></p>
              <div className="rw-sw" role="group" aria-label="Colour">
                {looks.map((l, i) => (
                  <button key={l.key} type="button" aria-label={l.colour} aria-pressed={i === current} onClick={() => showLook(i)}>
                    <i style={{ background: l.hex }} />
                  </button>
                ))}
              </div>
            </div>

            <div className="rw-opt">
              <p className="option-label">
                <span>Size: <strong>{size}</strong></span>
                <Link to="/size-guide">Size guide</Link>
              </p>
              <div className="rw-sizes" role="group" aria-label="Size">
                {product.sizes.map((s) => (
                  <button key={s} type="button" aria-pressed={s === size} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
            </div>

            {product.soldOut ? (
              <a className="btn btn--dark" href={whatsappLink(`Hi Rebel, is the ${describe(mainPiece, look)} coming back?`)} target="_blank" rel="noopener noreferrer">
                Ask about a restock
              </a>
            ) : (
              <button type="button" className="btn btn--red" onClick={() => openWhatsApp([describe(mainPiece, look)], 'this hoodie')}>
                Order this hoodie on WhatsApp
              </button>
            )}
          </div>

          <h3>IN THIS LOOK <span>{look.pieces.length} PIECES</span></h3>
          <div className="lk-items" key={look.key} onMouseLeave={() => { if (focused && canHover()) setZoom(-1) }}>
            {look.pieces.map((piece, i) => {
              const key = `${current}-${i}`
              const added = picked.includes(key)
              return (
                <div
                  key={piece.name}
                  className={i === zoom ? 'lk-item on' : 'lk-item'}
                  onClick={() => clickPiece(i)}
                  onMouseEnter={() => { if (focused && canHover()) setZoom(i) }}
                >
                  <div className="lk-thumb" style={{ backgroundImage: `url(${look.image})`, backgroundPosition: `${piece.x}% ${piece.y}%` }}>
                    {piece.main && product.isNew && <em>NEW</em>}<b>{i + 1}</b>
                  </div>
                  <div>
                    <small>{piece.sub}{piece.main && ` · Size ${size}`}</small>
                    <strong>{piece.name}</strong>
                    <span className="pr">{formatPrice(priceOf(piece))}</span>
                  </div>
                  <button
                    type="button"
                    className={added ? 'lk-add added' : 'lk-add'}
                    aria-label={added ? `Remove ${piece.name}` : `Add ${piece.name}`}
                    aria-pressed={added}
                    onClick={(e) => { e.stopPropagation(); togglePicked(key) }}
                  >
                    {added ? '✓' : '+'}
                  </button>
                </div>
              )
            })}
          </div>

          <div className="lk-foot">
            <div className="lk-bundle">
              <p>
                Complete the look
                <small>All {look.pieces.length} pieces{BUNDLE_DISCOUNT > 0 && `, save ${BUNDLE_DISCOUNT}%`}</small>
              </p>
              <span>{formatPrice(total)}</span>
            </div>
            <button type="button" className="lk-order" onClick={() => openWhatsApp(look.pieces.map((piece) => describe(piece, look)), `the full ${look.colour} look`)}>
              Order full look on WhatsApp <span aria-hidden="true">→</span>
            </button>
            <p className="lk-picked">
              {picked.length > 0 && (
                <>
                  {picked.length} {picked.length === 1 ? 'piece' : 'pieces'} picked · <button type="button" onClick={orderPicked}>Order picked pieces</button>
                </>
              )}
            </p>
          </div>
        </aside>
      </div>

      <ProductDetails product={product} style={{ maxWidth: 760, marginTop: 48 }} />
    </section>
  )
}
