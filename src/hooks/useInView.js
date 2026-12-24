import { useEffect, useRef, useState } from 'react'

// Tells you when an element first comes onto the screen: const [ref, inView] = useInView()
export default function useInView() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        watcher.disconnect()
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    watcher.observe(ref.current)
    return () => watcher.disconnect()
  }, [])

  return [ref, inView]
}
