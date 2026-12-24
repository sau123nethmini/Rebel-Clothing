import { useEffect, useRef, useState } from 'react'
import { whatsappLink } from '../data/config'
import { LOOKS } from '../data/looks'
import { BUNDLE_DISCOUNT, formatPrice } from '../data/products'
import useInView from '../hooks/useInView'

const pad = (n) => String(n).padStart(2, '0')
const canHover = () => window.matchMedia('(hover: hover)').matches
const describe = (piece) => `${piece.name} (${piece.colour})`

function openWhatsApp(items, what) {
  const message = `Hi Rebel, I want ${what}:\n${items.map((item) => `• ${item}`).join('\n')}\nMy size: `
  window.open(whatsappLink(message), '_blank', 'noopener')
}

// Lineup of looks → tap one → full view with pins → zoom on a piece → order
export default function ShopTheLook() {
  const [sectionRef, inView] = useInView()
  const lineRef = useRef(null)
  const [current, setCurrent] = useState(Math.floor(LOOKS.length / 2)) // start in the middle
  const [focused, setFocused] = useState(false)
  const [zoom, setZoom] = useState(-1) // which piece is zoomed in, -1 = none
  const [picked, setPicked] = useState([]) // e.g. ['2-0'] = look 2, piece 0

  const look = LOOKS[current]
  const zoomed = look.pieces[zoom]

  const showLook = (i) => {
    setCurrent((i + LOOKS.length) % LOOKS.length)
    setZoom(-1)
  }
  const closeFocus = () => { setFocused(false); setZoom(-1) }
  const toggleZoom = (i) => setZoom(zoom === i ? -1 : i)
  const clickPiece = (i) => {
    if (!focused) { setFocused(true); setZoom(i) }
    else if (canHover()) setZoom(i)
    else toggleZoom(i)
  }

  // On phones the lineup scrolls sideways: keep the chosen look in the middle
  useEffect(() => {
    const line = lineRef.current
    const card = line.children[current]
    if (line.scrollWidth > line.clientWidth) {
      line.scrollTo({ left: card.offsetLeft - (line.clientWidth - card.clientWidth) / 2, behavior: 'smooth' })
    }
  }, [current])

  const togglePicked = (key) =>
    setPicked(picked.includes(key) ? picked.filter((k) => k !== key) : [...picked, key])

  const orderPicked = () => {
    const items = picked.map((key) => {
      const [l, p] = key.split('-').map(Number)
      return describe(LOOKS[l].pieces[p])
    })
    openWhatsApp(items, 'these pieces')
  }

  // The full look price shows only when every piece has a price
  const prices = look.pieces.map((piece) => piece.price)
  const total = prices.includes(null)
    ? null
    : Math.round(prices.reduce((sum, price) => sum + price, 0) * (1 - BUNDLE_DISCOUNT / 100))

  return (
    <section className="looks" id="looks" ref={sectionRef} onKeyDown={(e) => { if (e.key === 'Escape') closeFocus() }}>
      <div className={inView ? 'lk fx-curtain in' : 'lk fx-curtain'}>
        <div className={focused ? 'lk-stage focused' : 'lk-stage'}>
          {['tl', 'tr', 'bl', 'br'].map((corner) => <span key={corner} className={`lk-corner ${corner}`} />)}

          <div className="lk-head">
            <span className="lk-chip">DROP 01</span>
            <h2>SHOP THE LOOK.</h2>
            <p>{LOOKS.length} looks from the drop, styled head to toe. Tap a look to see every piece.</p>
          </div>

          <div className="lk-hud mono" aria-hidden="true">
            REBEL // DROP 01 · LOOKBOOK<br />BUILD 2027.01 : ONLINE<br />CITY : COLOMBO
            <div className="lk-json mono">
              {'{ "look": '}<b>"{pad(current + 1)}/{pad(LOOKS.length)}"</b>,<br />
              &nbsp;&nbsp;"name": <b>"{look.name}"</b>,<br />
              &nbsp;&nbsp;"pieces": <b>{look.pieces.length}</b>{' }'}
            </div>
          </div>

          <div className="lk-line" ref={lineRef} inert={focused}>
            {LOOKS.map((l, i) => (
              <button
                key={l.name}
                type="button"
                className={i === current ? 'lk-card on' : 'lk-card'}
                aria-label={`Look ${i + 1}: ${l.name}. Open look`}
                onMouseEnter={() => { if (canHover()) showLook(i) }}
                onClick={() => { showLook(i); setFocused(true) }}
              >
                <img src={l.image} alt="" loading="lazy" draggable="false" />
                <span className="num">{pad(i + 1)}</span>
                <span className="tap">TAP TO SHOP THE LOOK</span>
              </button>
            ))}
          </div>

          <div className="lk-focus" inert={!focused}>
            <div className="lk-bgblur" style={{ backgroundImage: `url(${look.image})` }} />
            <div
              className={zoomed ? 'lk-frame lk-zoomed' : 'lk-frame'}
              style={{
                aspectRatio: look.ratio,
                ...(zoomed && { transformOrigin: `${zoomed.x}% ${zoomed.y}%`, transform: 'scale(2.3)' }),
              }}
            >
              <img key={look.name} src={look.image} alt={`Look ${current + 1}: ${look.name}`} loading="lazy" />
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
            <div className="lk-flabel">
              <span className="mono">LOOK {pad(current + 1)} / {pad(LOOKS.length)}</span>
              <strong>{look.name}</strong>
            </div>
            <button type="button" className="lk-close" aria-label="Back to all looks" onClick={closeFocus}>✕</button>
            <div className="lk-hint mono">
              {zoomed ? `${zoom + 1} · ${zoomed.name.toUpperCase()} — TAP AGAIN TO ZOOM OUT` : 'TAP A PIN OR A PIECE TO ZOOM IN'}
            </div>
          </div>

          <div className="lk-nav">
            <button type="button" className="lk-arrow" aria-label="Previous look" onClick={() => showLook(current - 1)}>←</button>
            <div className="lk-dots" inert={focused}>
              {LOOKS.map((l, i) => (
                <button key={l.name} type="button" className={i === current ? 'on' : ''} aria-label={l.name} onClick={() => showLook(i)}>
                  {pad(i + 1)} · {l.name}
                </button>
              ))}
            </div>
            <button type="button" className="lk-arrow" aria-label="Next look" onClick={() => showLook(current + 1)}>→</button>
          </div>
        </div>

        <aside className="lk-panel" aria-label="Pieces in this look">
          <h3>IN THIS LOOK <span>{look.pieces.length} PIECES</span></h3>
          <div className="lk-items" key={look.name} onMouseLeave={() => { if (focused && canHover()) setZoom(-1) }}>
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
                    {piece.isNew && <em>NEW</em>}<b>{i + 1}</b>
                  </div>
                  <div>
                    <small>{piece.colour}</small>
                    <strong>{piece.name}</strong>
                    <span className="pr">{formatPrice(piece.price)}</span>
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
            <button type="button" className="lk-order" onClick={() => openWhatsApp(look.pieces.map(describe), `the full "${look.name}" look`)}>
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
    </section>
  )
}
