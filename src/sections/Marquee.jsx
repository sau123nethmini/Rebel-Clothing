import { useEffect, useRef } from 'react'

const TEXT = 'REBEL ✕ CLOTHING FOR THE REBELS ✕ LIMITED DROPS ✕ ORDER ON WHATSAPP ✕ '

// Red moving strip: goes faster when you scroll fast, and changes direction with your scroll
export default function Marquee() {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0, x = 0, direction = 1, speed = 0, lastY = window.scrollY

    const loop = () => {
      const moved = window.scrollY - lastY
      lastY = window.scrollY
      speed += (moved - speed) * 0.15
      if (Math.abs(moved) > 0.5) direction = moved > 0 ? 1 : -1

      x -= (0.6 + Math.min(Math.abs(speed) * 0.35, 14)) * direction
      const half = track.scrollWidth / 2 // the text is there twice, so it loops without a gap
      if (x <= -half) x += half
      if (x > 0) x -= half
      const skew = Math.max(-12, Math.min(12, -speed * 0.25))
      track.style.transform = `translate3d(${x}px, 0, 0) skewX(${skew}deg)`
      frame = requestAnimationFrame(loop)
    }

    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) {
        lastY = window.scrollY
        frame = requestAnimationFrame(loop)
      }
    })
    watcher.observe(track.parentElement)

    return () => {
      cancelAnimationFrame(frame)
      watcher.disconnect()
    }
  }, [])

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track" ref={trackRef} style={{ animation: 'none' }}>
        {TEXT.repeat(8)}
      </div>
    </div>
  )
}
