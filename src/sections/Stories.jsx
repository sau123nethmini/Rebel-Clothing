import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'

// DUMMY photos: replace with Rebel's own photos in public/images
const STORIES = [
  {
    name: 'GYM', image: '/images/stool.webp', link: '/shop?category=oversized', button: 'Shop oversized tees',
    text: 'Heavyweight tees that hold their shape through every set. Boxy fit, dropped shoulder, print on the back.',
  },
  {
    name: 'STREET', image: '/images/street.webp', link: '/shop', button: 'Shop all pieces',
    text: 'Made for walking the city. Clean fronts, loud backs, and a fit that moves with you.',
  },
  {
    name: 'NIGHT', image: '/images/escalator.webp', link: '/shop?category=tees', button: 'Shop graphic tees',
    text: 'After dark, everything is black. Washed blacks and graphic prints that come alive under street light.',
  },
]

// Pick a story, then move over the dark photo to light it up like a torch
export default function Stories() {
  const [active, setActive] = useState(0)
  const stageRef = useRef(null)
  const story = STORIES[active]

  useEffect(() => {
    const stage = stageRef.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0, time = 0
    let x = 0.55, y = 0.4 // where the light is now, 0 to 1
    let mouse = null // where the mouse or finger is, null = nobody is touching

    const loop = () => {
      time += 0.012
      // With no mouse, the light moves slowly by itself (so phones see it too)
      const target = mouse ?? { x: 0.5 + Math.sin(time) * 0.2, y: 0.45 + Math.sin(time * 1.4) * 0.18 }
      x += (target.x - x) * (mouse ? 0.12 : 0.04)
      y += (target.y - y) * (mouse ? 0.12 : 0.04)
      stage.style.setProperty('--mx', `${x * 100}%`)
      stage.style.setProperty('--my', `${y * 100}%`)
      frame = requestAnimationFrame(loop)
    }
    const onMove = (e) => {
      const box = stage.getBoundingClientRect()
      mouse = { x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height }
    }
    const onLeave = () => { mouse = null }

    stage.addEventListener('pointermove', onMove)
    stage.addEventListener('pointerleave', onLeave)
    stage.addEventListener('pointercancel', onLeave)
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !reduceMotion) frame = requestAnimationFrame(loop)
    })
    watcher.observe(stage)

    return () => {
      cancelAnimationFrame(frame)
      watcher.disconnect()
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerleave', onLeave)
      stage.removeEventListener('pointercancel', onLeave)
    }
  }, [])

  return (
    <section className="section container" id="stories">
      <div className="spot">
        <Reveal>
          <h2 className="label" style={{ marginBottom: 16 }}>The stories</h2>
          <div className="tabs" role="group" aria-label="Choose a story">
            {STORIES.map((s, i) => (
              <button key={s.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{s.name}</button>
            ))}
          </div>
          <div className="spot-txt spot-in" key={story.name}>
            <p>{story.text}</p>
            <Link to={story.link} className="link-line">{story.button}</Link>
          </div>
        </Reveal>
        <div className="spot-stage" ref={stageRef}>
          <img key={story.image} className="spot-in" src={story.image} alt={`${story.name.toLowerCase()} look`} loading="lazy" />
          <b>Move to light the look</b>
        </div>
      </div>
    </section>
  )
}
