import { useLocation } from 'react-router-dom'
import { INSTAGRAM_URL, TIKTOK_URL, whatsappLink } from '../data/config'

export default function Footer() {
  const isHome = useLocation().pathname === '/'

  return (
    <footer className="footer">
      <div className="footer__row">
        <div className="footer__links">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
          {TIKTOK_URL && <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">TikTok</a>}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
        <span>© 2027 Rebel Clothing · Sri Lanka</span>
      </div>
      {isHome && <div className="footer__word" aria-hidden="true">REBEL</div>}
    </footer>
  )
}
