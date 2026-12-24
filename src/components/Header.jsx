import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { whatsappLink } from '../data/config'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/size-guide', label: 'Size guide' },
  { to: '/about', label: 'About' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const onProduct = useLocation().pathname.startsWith('/product/')

  return (
    <header className="header">
      <Link to="/" className="logo" onClick={close}>
        <img src="/images/logo.webp" alt="Rebel – Fashion for the fearless" width="799" height="588" />
      </Link>

      <button
        type="button"
        className="menu-toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? '✕' : '☰'}
      </button>

      <nav id="main-nav" className={open ? 'nav open' : 'nav'}>
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) => (isActive || (onProduct && link.to === '/shop') ? 'active' : '')}
            onClick={close}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <a href={whatsappLink()} className="btn btn--outline" target="_blank" rel="noopener noreferrer">
        Order on WhatsApp
      </a>
    </header>
  )
}
