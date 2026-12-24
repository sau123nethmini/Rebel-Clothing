import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

// DUMMY photos: replace with Rebel's own photos in public/images
const PHOTOS = [
  'hero', 'stool', 'street', 'model-hoodie', 'crowd', 'tee-washed',
  'escalator', 'manifesto', 'train', 'tee-floor', 'hoodie-blue', 'tee-chair',
]
const COUNT = 30
const DEPTH = 7000

const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value))

// Places the photos in 3D space. The "random" numbers are the same on every visit
function placePhotos() {
  let seed = 7
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  return Array.from({ length: COUNT }, (_, i) => {
    const side = i % 2 ? 1 : -1 // left or right, so the middle stays clear for the text
    const x = side * (0.24 + random() * 0.3)
    const y = (random() - 0.5) * 0.8
    const z = -(i / COUNT) * DEPTH - random() * 200
    const width = 150 + random() * 130
    const height = width * (1.2 + random() * 0.25)
    const tilt = (random() - 0.5) * 8
    return { src: `/images/${PHOTOS[i % PHOTOS.length]}.webp`, x, y, z, width, height, tilt }
  })
}
const ITEMS = placePhotos()

// Scrolling moves the camera forward, so the photos rush past while the text changes
export default function FlyThrough() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const photos = [...section.querySelectorAll('.fly-img')]
    const lines = [...section.querySelectorAll('.fly-line')]
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let camera = 0

    const draw = (p) => {
      const w = window.innerWidth
      const h = window.innerHeight
      const spread = w < 700 ? 0.85 : 1

      photos.forEach((el, i) => {
        const item = ITEMS[i]
        const z = item.z + p * (DEPTH + 600)
        let opacity = 1
        if (z < -DEPTH * 0.55) opacity = clamp((z + DEPTH * 0.75) / (DEPTH * 0.2)) // far away: fade in
        else if (z > 500) opacity = clamp(1 - (z - 500) / 300) // passing the camera: fade out
        el.style.transform = `translate(-50%, -50%) translate3d(${item.x * w * spread}px, ${item.y * h}px, ${z}px)`
        el.style.opacity = opacity
        el.style.visibility = opacity <= 0 ? 'hidden' : 'visible'
      })

      // Each text line gets its own part of the scroll
      lines.forEach((el, i) => {
        const half = 0.5 / lines.length
        const middle = (i + 0.5) / lines.length
        let show = 1 - Math.abs(p - middle) / half
        if (i === 0 && p < middle) show = 1
        if (i === lines.length - 1 && p > middle) show = 1
        show = clamp(show * 1.6)
        el.style.opacity = show
        el.style.transform = `translate(-50%, -50%) scale(${0.9 + show * 0.1}) translateY(${(1 - show) * (p < middle ? 30 : -30)}px)`
        el.style.filter = show < 1 ? `blur(${(1 - show) * 8}px)` : 'none'
        el.style.visibility = show > 0 ? 'visible' : 'hidden'
        el.style.pointerEvents = show > 0.6 ? 'auto' : 'none'
      })
    }

    const progress = () => {
      const box = section.getBoundingClientRect()
      return clamp(-box.top / Math.max(1, box.height - window.innerHeight))
    }
    const loop = () => {
      const target = progress()
      camera = reduceMotion ? target : camera + (target - camera) * 0.1
      draw(camera)
      frame = requestAnimationFrame(loop)
    }

    camera = progress()
    draw(camera)

    // Only animate while this section is on screen
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(loop)
    })
    watcher.observe(section)

    return () => {
      cancelAnimationFrame(frame)
      watcher.disconnect()
    }
  }, [])

  return (
    <section className="fly" ref={sectionRef} aria-label="Rebel universe">
      <div className="fly-sticky">
        <div className="fly-stage" aria-hidden="true">
          <div className="fly-space">
            {ITEMS.map((item, i) => (
              <img
                key={i}
                className="fly-img"
                src={item.src}
                alt=""
                style={{ '--w': `${item.width}px`, '--h': `${item.height}px`, rotate: `${item.tilt}deg` }}
              />
            ))}
          </div>
        </div>

        <div className="fly-line">
          <span className="label">Scroll to enter</span>
          <h2><span className="greek chrome">THE REBEL</span><br />UNIVERSE</h2>
        </div>
        <div className="fly-line">
          <span className="label">Chapter I</span>
          <h2>BORN ON THE STREETS.<br />BUILT FOR THE FEARLESS.</h2>
        </div>
        <div className="fly-line">
          <span className="label">Chapter II</span>
          <h2>LIMITED DROPS.<br /><span style={{ color: 'var(--red)' }}>ZERO RULES.</span></h2>
        </div>
        <div className="fly-line">
          <span className="label">Chapter III</span>
          <h2><span className="greek chrome">WEAR THE</span><br />REBELLION</h2>
          <Link to="/shop" className="btn btn--light">Shop the drop</Link>
        </div>
        <span className="fly-hint" aria-hidden="true">KEEP SCROLLING ↓</span>
      </div>
    </section>
  )
}
