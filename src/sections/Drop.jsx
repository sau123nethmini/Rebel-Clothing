import { useEffect, useRef } from 'react'
import Countdown from '../components/Countdown'
import Reveal from '../components/Reveal'
import RevealTitle from '../components/RevealTitle'

// Photo banner with the countdown. The photo and title move a little as you scroll
export default function Drop() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const section = sectionRef.current
    const photo = section.querySelector('.drop__bg')
    const title = section.querySelector('.drop__title')

    const move = () => {
      const box = section.getBoundingClientRect()
      const p = Math.max(0, Math.min(1, (window.innerHeight - box.top) / (window.innerHeight + box.height)))
      photo.style.transform = `translateY(${(p - 0.5) * 60}px) scale(${1.24 - p * 0.08})`
      title.style.transform = `translateX(${(1 - Math.min(1, p * 1.6)) * -80}px)`
    }
    move()
    window.addEventListener('scroll', move, { passive: true })
    window.addEventListener('resize', move)
    return () => {
      window.removeEventListener('scroll', move)
      window.removeEventListener('resize', move)
    }
  }, [])

  return (
    <section className="drop" id="drop" ref={sectionRef}>
      <img className="drop__bg" src="/images/escalator.webp" alt="" loading="lazy" />
      <div className="shade" />
      <div className="drop__content">
        <div>
          <p className="label">This isn't a reveal</p>
          <RevealTitle className="drop__title" lines={["IT'S A RETURN."]} />
        </div>
        <Reveal><Countdown /></Reveal>
      </div>
    </section>
  )
}
