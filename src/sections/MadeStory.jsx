import { useEffect, useRef, useState } from 'react'

// start = where this chapter begins in the scroll (0 = top of the section, 1 = end)
const CHAPTERS = [
  { number: 'I.', start: 0, title: 'FROM THE FIBRE', text: 'It starts as cotton yarn, spun and knitted into heavyweight fabric.' },
  { number: 'II.', start: 0.3, title: 'LAID. CUT. STITCHED.', text: 'Laid flat, cut oversized and stitched with a dropped shoulder. Boxy on purpose.' },
  { number: 'III.', start: 0.58, title: 'BRANDED. DROPPED.', text: "The Rebel mark goes on last. Then it is dropped in small runs. When it's gone, it's gone." },
]

const clamp = (value) => Math.max(0, Math.min(1, value))
const endOf = (i) => CHAPTERS[i + 1]?.start ?? 1

// Scrolling down plays the video forward, scrolling up plays it backwards
export default function MadeStory() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const [chapter, setChapter] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    const bars = [...section.querySelectorAll('.bar b')]
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let current = 0

    const progress = () => {
      const box = section.getBoundingClientRect()
      return clamp(-box.top / Math.max(1, box.height - window.innerHeight))
    }
    const draw = (p) => {
      // Wait until the last jump is finished, so slow phones don't freeze
      if (video.duration && !video.seeking) {
        const time = Math.min(video.duration - 0.05, p * video.duration)
        if (Math.abs(video.currentTime - time) > 0.02) video.currentTime = time
      }
      bars.forEach((bar, i) => {
        const { start } = CHAPTERS[i]
        bar.style.width = `${clamp((p - start) / (endOf(i) - start)) * 100}%`
      })
      setChapter(CHAPTERS.findLastIndex((c) => p >= c.start))
    }
    const loop = () => {
      const target = progress()
      current = reduceMotion ? target : current + (target - current) * 0.12
      draw(current)
      frame = requestAnimationFrame(loop)
    }

    // iPhones only allow jumping in a video after it has played once
    const unlock = () => { video.play().then(() => video.pause()).catch(() => {}) }
    window.addEventListener('touchstart', unlock, { once: true, passive: true })

    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) {
        video.preload = 'auto'
        frame = requestAnimationFrame(loop)
      }
    }, { rootMargin: '600px 0px' }) // start loading the video a little early
    watcher.observe(section)

    return () => {
      cancelAnimationFrame(frame)
      watcher.disconnect()
      window.removeEventListener('touchstart', unlock)
    }
  }, [])

  const { number, title, text } = CHAPTERS[chapter]

  return (
    <section id="made" ref={sectionRef} aria-label="How it's made">
      <div className="stick">
        <div className="st-txt">
          <div key={chapter} className="st-chapter">
            <div className="st-n">{number}</div>
            <h2 className="st-h">{title}</h2>
            <p className="st-p">{text}</p>
          </div>
          <div className="bar" aria-hidden="true">
            {CHAPTERS.map((c) => <i key={c.number}><b /></i>)}
          </div>
        </div>
        <video
          ref={videoRef}
          className="mv-video mv-bg"
          src="/video/making.mp4"
          poster="/video/making-poster.webp"
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="mv-shade" aria-hidden="true" />
      </div>
    </section>
  )
}
