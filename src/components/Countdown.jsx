import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { NEXT_DROP } from '../data/drop'

const DROP_TIME = new Date(NEXT_DROP.date).getTime() // NaN when there is no date yet
const pad = (n) => String(n).padStart(2, '0')

export default function Countdown() {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (Number.isNaN(DROP_TIME)) return
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  if (Number.isNaN(DROP_TIME)) {
    return (
      <div className="countdown countdown--text">
        <div><strong>COMING SOON</strong><span>{NEXT_DROP.name.toUpperCase()}</span></div>
      </div>
    )
  }

  const left = DROP_TIME - now
  if (left <= 0) {
    return (
      <div className="countdown countdown--text">
        <div><strong>LIVE NOW</strong><Link to="/shop" className="btn btn--light">Shop {NEXT_DROP.name}</Link></div>
      </div>
    )
  }

  // Round up to the next minute, so it never shows 00 00 00 while still waiting
  const minutes = Math.ceil(left / 60000)
  const parts = [
    [Math.floor(minutes / 1440), 'DAYS'],
    [Math.floor(minutes / 60) % 24, 'HOURS'],
    [minutes % 60, 'MINS'],
  ]
  return (
    <div className="countdown" role="timer" aria-label={`Time left until ${NEXT_DROP.name}`}>
      {parts.map(([value, label]) => (
        <div key={label}><strong>{pad(value)}</strong><span>{label}</span></div>
      ))}
    </div>
  )
}
