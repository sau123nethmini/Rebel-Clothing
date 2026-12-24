import { useEffect, useRef } from 'react'

// Moves an element while you scroll past it. Put the returned ref on the element.
// move(element, p) runs on every scroll: p is 0 when it enters the screen and 1 when it leaves.
// Write "move" outside the component, so it stays the same function.
export default function useScrollMotion(move) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const update = () => {
      const box = el.getBoundingClientRect()
      const p = (window.innerHeight - box.top) / (window.innerHeight + box.height)
      if (p >= -0.2 && p <= 1.2) move(el, Math.max(0, Math.min(1, p)))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [move])

  return ref
}
