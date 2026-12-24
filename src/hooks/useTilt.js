import { useEffect, useRef } from 'react'

// Tilts an element in 3D towards the mouse. Put the returned ref on the element.
export default function useTilt(strength = 12) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const canHover = window.matchMedia('(hover: hover)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!el || !canHover || reduceMotion) return

    let targetX = 0, targetY = 0, x = 0, y = 0, frame = 0

    const loop = () => {
      x += (targetX - x) * 0.12
      y += (targetY - y) * 0.12
      el.style.transform = `perspective(900px) rotateY(${x * strength}deg) rotateX(${-y * strength}deg)`
      const moving = Math.abs(x - targetX) + Math.abs(y - targetY) > 0.001
      frame = moving ? requestAnimationFrame(loop) : 0
    }
    const start = () => { if (!frame) frame = requestAnimationFrame(loop) }
    const onMove = (e) => {
      const box = el.getBoundingClientRect()
      targetX = (e.clientX - box.left) / box.width - 0.5
      targetY = (e.clientY - box.top) / box.height - 0.5
      start()
    }
    const onLeave = () => { targetX = 0; targetY = 0; start() }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(frame)
    }
  }, [strength])

  return ref
}
