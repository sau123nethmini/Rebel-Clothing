import { useEffect, useRef } from 'react'
import Reveal from '../components/Reveal'
import RevealTitle from '../components/RevealTitle'

// DUMMY photos: replace with Rebel's own photos in public/images
const PHOTOS = [
  { file: 'stool', alt: 'Model on a stool in a black graphic tee' },
  { file: 'street', alt: 'Model in a white tee between concrete towers' },
  { file: 'model-hoodie', alt: 'Model in a black hoodie with white sleeve print' },
  { file: 'crowd', alt: 'Model in a washed black tee in a crowd' },
  { file: 'tee-washed', alt: 'Back print of a washed grey tee' },
  { file: 'hero', alt: 'Model in a black graphic hoodie, back view' },
  { file: 'escalator', alt: 'Model in a graphic tee on a subway escalator' },
  { file: 'manifesto', alt: 'Model in a slogan hoodie on a red background' },
  { file: 'train', alt: 'Model in a black hoodie at a train platform' },
  { file: 'tee-floor', alt: 'Graphic tee on a concrete floor' },
  { file: 'hoodie-blue', alt: 'Model in a washed blue hoodie' },
  { file: 'tee-chair', alt: 'Black tee hanging on a chair' },
]
const STEP = 360 / PHOTOS.length

const clamp = (value, min, max) => Math.max(min, Math.min(max, value))
const mix = (a, b, amount) => a + (b - a) * amount
const pad = (n) => String(n).padStart(2, '0')

// 3D ring of photos: spins by itself, faster when you scroll. Drag it any way,
// use the arrows or tap a photo
export default function Lookbook() {
  const sceneRef = useRef(null)
  const labelRef = useRef(null)
  const stepRef = useRef(() => {})

  useEffect(() => {
    const scene = sceneRef.current
    const ring = scene.querySelector('.ring')
    const cards = [...scene.querySelectorAll('.ring__card')]
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const idleSpeed = reduceMotion ? 0 : 9 // degrees per second

    let frame = 0, last = 0, time = 0, radius = 0
    let angle = 0, speed = 0, target = null, front = -1
    let dragging = false, hovering = false, lastX = 0, lastY = 0, moved = 0
    let mouseX = 0, mouseY = 0, tiltX = -5, tiltZ = 0
    let lift = 0, liftTarget = 0 // how far the ring is pulled up or down, -1 to 1
    let intro = 0, lastScroll = window.scrollY, scrollSpin = 0

    const layout = () => {
      radius = Math.round((cards[0].offsetWidth / 2 / Math.tan(Math.PI / cards.length)) * 1.22)
    }

    const draw = () => {
      const float = reduceMotion ? 0 : Math.sin(time * 0.9) * 12 // slow floating up and down
      ring.style.transform = `translateY(${lift * (lift > 0 ? 4 : 40) + float}px) translateZ(${-radius}px) rotateX(${tiltX}deg) rotateZ(${tiltZ}deg) rotateY(${angle}deg) scale(${0.7 + 0.3 * intro})`
      let closest = 0, closestAngle = 999
      cards.forEach((card, i) => {
        const turned = (((i * STEP + angle) % 360) + 360) % 360
        const away = Math.min(turned, 360 - turned) // 0 = facing us, 180 = at the back
        const near = Math.max(0, 1 - away / 40)
        const wave = reduceMotion ? 0 : Math.sin(time * 1.6 + i * 0.9) * 10
        card.style.transform = `rotateY(${i * STEP}deg) translateZ(${radius + near * 40}px) translateY(${wave - near * 14}px) scale(${1 + near * 0.08})`
        card.style.setProperty('--dim', Math.min(0.78, (away / 180) * 0.95))
        card.style.setProperty('--glow', near)
        card.style.opacity = intro
        if (away < closestAngle) { closestAngle = away; closest = i }
      })
      if (closest !== front) {
        front = closest
        cards.forEach((card, i) => card.classList.toggle('front', i === front))
        labelRef.current.textContent = `DRAG TO SPIN · ${pad(front + 1)} / ${pad(cards.length)}`
      }
    }

    const loop = (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016
      last = now
      time += dt

      const box = scene.getBoundingClientRect()
      const passed = clamp((window.innerHeight - box.top) / (window.innerHeight + box.height), 0, 1)
      const scrolled = window.scrollY - lastScroll
      lastScroll = window.scrollY
      scrollSpin = mix(scrollSpin, clamp(scrolled * 0.35, -12, 12), 0.15)
      intro = mix(intro, 1, 0.06)

      // Flat ring, seen from slightly above. Dragging up or down tips it
      if (!dragging) liftTarget = mix(liftTarget, 0, 0.03)
      lift = mix(lift, liftTarget, 0.12)
      tiltX = mix(tiltX, (reduceMotion ? -5 : -7 + passed * 4 - mouseY * 3) - lift * (lift > 0 ? 9 : 14), 0.08)
      tiltZ = reduceMotion ? 0 : mix(tiltZ, (passed - 0.5) * -3 + mouseX * 2, 0.08)

      if (target !== null) {
        angle += (target - angle) * Math.min(1, dt * 7)
        if (Math.abs(target - angle) < 0.05) { angle = target; target = null }
      } else if (!dragging) {
        angle += speed
        speed *= Math.pow(0.04, dt) // slows down smoothly after a drag
        angle -= idleSpeed * (hovering ? 0.25 : 1) * dt + (reduceMotion ? 0 : scrollSpin)
      }
      draw()
      frame = requestAnimationFrame(loop)
    }

    const turnTo = (i) => {
      const wanted = -i * STEP
      target = wanted + Math.round((angle - wanted) / 360) * 360 // shortest way round
      speed = 0
    }
    stepRef.current = (direction) => {
      const from = target ?? Math.round(angle / STEP) * STEP
      target = from - direction * STEP
      speed = 0
    }

    const onDown = (e) => {
      dragging = true
      target = null
      speed = 0
      moved = 0
      lastX = e.clientX
      lastY = e.clientY
      scene.classList.add('dragging')
      scene.setPointerCapture(e.pointerId)
    }
    const onMove = (e) => {
      const box = scene.getBoundingClientRect()
      mouseX = (e.clientX - box.left) / box.width - 0.5
      mouseY = (e.clientY - box.top) / box.height - 0.5
      if (!dragging) return
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      lastX = e.clientX
      lastY = e.clientY
      moved += Math.abs(dx) + Math.abs(dy)
      liftTarget = clamp(liftTarget + dy / 160, -1, 1)
      speed = dx * 0.28
      angle += speed
    }
    const stopDrag = () => { dragging = false; scene.classList.remove('dragging') }
    const onUp = (e) => {
      if (dragging && moved < 6) { // a tap, not a drag: bring that photo to the front
        const card = document.elementFromPoint(e.clientX, e.clientY)?.closest('.ring__card')
        if (card) turnTo(cards.indexOf(card))
      }
      stopDrag()
    }
    const onEnter = () => { hovering = true }
    const onLeave = () => { hovering = false; mouseX = 0; mouseY = 0; stopDrag() }

    layout()
    draw()
    window.addEventListener('resize', layout)
    scene.addEventListener('pointerdown', onDown)
    scene.addEventListener('pointermove', onMove)
    scene.addEventListener('pointerup', onUp)
    scene.addEventListener('pointercancel', stopDrag)
    scene.addEventListener('pointerenter', onEnter)
    scene.addEventListener('pointerleave', onLeave)

    // Only animate while the ring is on screen
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) {
        last = 0
        lastScroll = window.scrollY
        frame = requestAnimationFrame(loop)
      }
    })
    watcher.observe(scene)

    return () => {
      cancelAnimationFrame(frame)
      watcher.disconnect()
      window.removeEventListener('resize', layout)
      scene.removeEventListener('pointerdown', onDown)
      scene.removeEventListener('pointermove', onMove)
      scene.removeEventListener('pointerup', onUp)
      scene.removeEventListener('pointercancel', stopDrag)
      scene.removeEventListener('pointerenter', onEnter)
      scene.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const onKeyDown = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    stepRef.current(e.key === 'ArrowRight' ? 1 : -1)
  }

  return (
    <section className="section section--dark" id="lookbook">
      <div className="section-head container">
        <RevealTitle lines={['LOOKBOOK']} />
        <Reveal><p>Gym. Street. Night. Shot on the people who wear it.</p></Reveal>
      </div>

      <div
        className="ring-scene"
        ref={sceneRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="Lookbook photos. Use the left and right arrow keys to spin."
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <div className="ring">
          {PHOTOS.map((photo) => (
            <figure className="ring__card" key={photo.file}>
              <img src={`/images/${photo.file}.webp`} alt={photo.alt} loading="lazy" draggable="false" />
            </figure>
          ))}
        </div>
      </div>

      <div className="ring-controls container">
        <button type="button" className="ring-btn" aria-label="Previous photo" onClick={() => stepRef.current(-1)}>←</button>
        <span className="mono-label" ref={labelRef} />
        <button type="button" className="ring-btn" aria-label="Next photo" onClick={() => stepRef.current(1)}>→</button>
      </div>
    </section>
  )
}
