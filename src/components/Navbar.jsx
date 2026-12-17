import { useState } from 'react'
import { PROFILE, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/resume'

const NAV_ITEMS = [
  { label: 'Home', href: '#home', active: true },
  { label: 'Services', href: '#services' },
  { label: 'About Me', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ onOpenWhatsApp }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="top-bezel">
      <div className="navbar-row">
        <a href="#home" className="brand-mark">
          {PROFILE.brand.replace('.', '')}
          <span>.</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="nav-menu">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={item.active ? 'is-active' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a
            href={buildWhatsAppUrl("Hi Needa, I saw your portfolio and would like to connect!")}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-wa-icon"
            title={`WhatsApp ${WHATSAPP_DISPLAY}`}
            aria-label={`Direct WhatsApp chat ${WHATSAPP_DISPLAY}`}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.02c-.24.69-1.42 1.32-1.97 1.4-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.13.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.35.07.12.07.72-.17 1.41z" />
            </svg>
          </a>

          <button
            type="button"
            className="btn-pill btn-pill--light"
            onClick={() => onOpenWhatsApp('General Inquiry')}
          >
            Let&apos;s Talk <span aria-hidden="true">→</span>
          </button>
        </div>

        <button
          type="button"
          className="hamburger-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
            <path d={menuOpen ? 'M6 6L18 18M6 18L18 6' : 'M4 7H20M4 12H20M4 17H20'} strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className={`mobile-nav-drawer ${menuOpen ? 'is-open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <button
          type="button"
          className="btn-pill btn-pill--orange"
          onClick={() => {
            setMenuOpen(false)
            onOpenWhatsApp('General Inquiry')
          }}
        >
          Message on WhatsApp →
        </button>
      </div>
    </header>
  )
}
