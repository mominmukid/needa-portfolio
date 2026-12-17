import { PROFILE, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/resume'

const YEAR = new Date().getFullYear()

export default function FooterSection({ onOpenWhatsApp }) {
  return (
    <footer id="contact" className="footer-cta-band">
      <div className="section-inner">
        <div className="footer-cta-grid">
          <div className="footer-cta-left">
            <a
              href={buildWhatsAppUrl("Hi Needa, I have a project in mind and would love to discuss!")}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-plane-circle"
              aria-label={`Send WhatsApp message to ${WHATSAPP_DISPLAY}`}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </a>

            <div>
              <p className="footer-eyebrow">LET&apos;S WORK TOGETHER</p>
              <h2 className="section-title section-title--light">
                Have a Project
                <br />
                <span className="accent-word">in Mind?</span>
              </h2>
            </div>
          </div>

          <div className="footer-cta-right">
            <p>
              Let&apos;s turn your brand story into an impactful campaign or film.
              Messages go directly to my WhatsApp ({WHATSAPP_DISPLAY}).
            </p>
            <button
              type="button"
              className="btn-pill btn-pill--light"
              onClick={() => onOpenWhatsApp('New Project / Campaign')}
            >
              Get in Touch <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>
            © {YEAR} {PROFILE.fullName} · {PROFILE.location}
          </span>

          <div className="footer-links">
            <a
              href={buildWhatsAppUrl("Hi Needa, reaching out from your portfolio!")}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={PROFILE.showreel} target="_blank" rel="noopener noreferrer">
              YouTube Portfolio
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
