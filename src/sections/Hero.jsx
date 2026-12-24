import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

// Words that circle around the statue: [text, style]
const WORDS = [
  ['CULTURE', 'f-greek'], ['FEARLESS', 'f-hip'], ['DROP 01', 'f-small'], ['MMXXVII', 'f-greek'],
  ['NO RULES', 'f-hip f-red'], ['ΡΕΒΕΛ', 'f-greek'], ['COLOMBO', 'f-small'], ['STREET', 'f-hip'],
]

const RINGS = [
  { name: 'r2', base: 'rotateX(78deg)', speed: 0.12 },
  { name: 'r1', base: 'rotateX(72deg) rotateY(8deg)', speed: -0.07 },
  { name: 'r3', base: 'rotateX(84deg)', speed: 0.2 },
]

// Safari can't show a transparent WebM, so it gets the MP4 with the black blended away
const isSafari = /Safari/.test(navigator.userAgent) && !/Chrome|Chromium|Edg|Android/.test(navigator.userAgent)
const STATUE = isSafari
  ? { src: '/video/statue.mp4', poster: '/video/statue-poster.webp', className: 'hx-statue blend' }
  : { src: '/video/statue-alpha.webm', className: 'hx-statue' }

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const find = (selector) => hero.querySelector(selector)
    const world = find('.hx-world'), word = find('.hx-word'), copy = find('.hx-bottom')
    const statue = find('.hx-statue'), canvas = find('.hx-dust')
    const words = [...hero.querySelectorAll('.hx-orbit span')]
    const rings = [...hero.querySelectorAll('.hx-ring')]
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) statue.pause()

    let frame = 0, time = 0, radius = 0
    let mouseX = 0, mouseY = 0, x = 0, y = 0

    /* ---------- floating dust ---------- */
    const ctx = canvas.getContext('2d')
    let width = 0, height = 0, dust = []
    const resize = () => {
      radius = Math.min(window.innerWidth * 0.36, 430)
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dust = Array.from({ length: Math.round((width * height) / 14000) }, () => ({
        x: Math.random() * width, y: Math.random() * height, r: Math.random() * 1.6 + 0.3,
        vx: (Math.random() - 0.5) * 0.15, vy: -(Math.random() * 0.35 + 0.08),
        alpha: Math.random() * 0.5 + 0.15, phase: Math.random() * 6.28,
      }))
    }
    const drawDust = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = '#e8e8e8'
      for (const d of dust) {
        d.y += d.vy
        d.x += d.vx + Math.sin((d.y + d.phase * 50) / 60) * 0.12
        if (d.y < -5) { d.y = height + 5; d.x = Math.random() * width }
        ctx.globalAlpha = d.alpha
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, 6.283)
        ctx.fill()
      }
    }

    /* ---------- 3D scene: follows the mouse and the scroll ---------- */
    const draw = () => {
      x += (mouseX - x) * 0.05
      y += (mouseY - y) * 0.05
      const scroll = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight))

      world.style.transform = `translateY(${scroll * 140}px) rotateX(${-10 - y * 8 - scroll * 18}deg) rotateY(${x * 14 + scroll * 25}deg) rotateZ(-6deg) scale(${1 - scroll * 0.12})`
      word.style.transform = `translate(${x * -30}px, ${y * -16 - scroll * 220}px) scale(${1 + scroll * 0.25})`
      word.style.opacity = Math.max(0, 0.9 * (1 - scroll * 1.3))
      copy.style.opacity = Math.max(0, 1 - scroll * 2)
      statue.style.transform = `translate(calc(-50% + ${x * 26}px), calc(-50% + ${y * 14 + scroll * 120}px)) scale(${1 - scroll * 0.1})`

      words.forEach((el, i) => {
        const angle = time * 0.0045 + (i * Math.PI * 2) / words.length
        const lift = Math.sin(angle * 2 + i) * 34 - 40
        el.style.transform = `rotateY(${(angle * 180) / Math.PI}deg) translateZ(${radius}px) translateY(${lift}px)`
        el.style.opacity = 0.35 + 0.65 * Math.max(0, Math.cos(angle)) // brighter in front, dimmer behind
      })
      rings.forEach((el, i) => {
        const { base, speed } = RINGS[i]
        el.style.transform = `${base} rotateZ(${time * speed + scroll * 2200 * speed}deg)`
      })
    }

    // Same speed on every screen: time counts in 1/60 seconds
    let last = 0
    const loop = (now) => {
      time += last ? Math.min(3, (now - last) / 16.67) : 1
      last = now
      draw()
      drawDust()
      frame = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      const box = hero.getBoundingClientRect()
      mouseX = (e.clientX - box.left) / box.width - 0.5
      mouseY = (e.clientY - box.top) / box.height - 0.5
    }
    const onLeave = () => { mouseX = 0; mouseY = 0 }

    resize()
    draw()
    window.addEventListener('resize', resize)
    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)

    // Only animate while the hero is on screen, to save battery
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (reduceMotion) return
      if (entry.isIntersecting) {
        last = 0
        frame = requestAnimationFrame(loop)
        statue.play().catch(() => {})
      } else {
        statue.pause()
      }
    })
    watcher.observe(hero)

    return () => {
      cancelAnimationFrame(frame)
      watcher.disconnect()
      window.removeEventListener('resize', resize)
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section className="hx" ref={heroRef}>
      <div className="hx-rays" aria-hidden="true" />
      <div className="hx-word chrome" aria-hidden="true">REBEL</div>
      <video {...STATUE} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />

      <div className="hx-scene" aria-hidden="true">
        <div className="hx-world">
          {RINGS.map((ring) => <div key={ring.name} className={`hx-ring ${ring.name}`} />)}
          <div className="hx-orbit">
            {WORDS.map(([text, style]) => <span key={text} className={style}>{text}</span>)}
          </div>
        </div>
      </div>
      <div className="hx-ground" aria-hidden="true" />
      <canvas className="hx-dust" aria-hidden="true" />

      <div className="hx-top" aria-hidden="true">
        <span className="mono">DROP 01 · COLOMBO</span>
        <span className="mono">MMXXVII</span>
      </div>
      <span className="hx-side" aria-hidden="true">ΡΕΒΕΛ · FASHION FOR THE FEARLESS</span>
      <span className="hx-num" aria-hidden="true">I — XII</span>

      <div className="hx-bottom">
        <div>
          <h1 className="sr-only">Rebel – Fashion for the fearless</h1>
          <p className="hx-tag chrome">FASHION FOR THE FEARLESS</p>
          <p className="small">Streetwear from Sri Lanka. Oversized fits, raw prints, limited drops.</p>
        </div>
        <div className="hx-cta">
          <span className="label">Drop 01 is live</span>
          <Link to="/shop" className="btn btn--light">Shop the drop</Link>
        </div>
      </div>
      <span className="hx-scroll" aria-hidden="true" />
    </section>
  )
}
