import needaPhoto from '../assets/needa-photo.jpg'
import { HERO_PILLS, PROFILE } from '../data/resume'

export default function HeroSection({ onOpenWhatsApp }) {
  return (
    <section id="home" className="hero-band">
      <div className="section-inner">
        <div className="hero-grid">
          {/* Left Column */}
          <div>
            <p className="hero-kicker">{PROFILE.eyebrow}</p>

            <h1 className="hero-headline">
              {PROFILE.headlineTop}{' '}
              <span className="accent-word">{PROFILE.headlineAccent}</span>
              <br />
              {PROFILE.headlineBottom}
            </h1>

            <p className="hero-desc">{PROFILE.subtitle}</p>

            <div className="hero-cta-row">
              <a href="#projects" className="btn-pill btn-pill--dark">
                Portfolio <span aria-hidden="true">→</span>
              </a>

              <a
                href={PROFILE.showreel}
                target="_blank"
                rel="noopener noreferrer"
                className="showreel-trigger"
              >
                <span className="play-circle" aria-hidden="true">
                  <svg width="11" height="12" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M2.5 1.5L10.5 6L2.5 10.5V1.5Z" />
                  </svg>
                </span>
                <span>Watch Showreel</span>
              </a>
            </div>

            <div className="hero-proof-strip">
              <div className="avatar-stack" aria-hidden="true">
                <span className="avatar-chip" style={{ background: '#231207' }}>
                  FO
                </span>
                <span className="avatar-chip" style={{ background: '#f38b2a', color: '#231207' }}>
                  FC
                </span>
                <span className="avatar-chip" style={{ background: '#6d432b' }}>
                  20+
                </span>
                <span className="avatar-chip" style={{ background: '#362012' }}>
                  NV
                </span>
              </div>
              <div className="proof-copy">
                <strong>Foto Owl.ai &amp; 3 Film Productions</strong>
                <span>B.Voc Media &amp; Communication · CGPA 7.75</span>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="hero-visual-stage">
            <div className="handwritten-note" aria-hidden="true">
              Script
              <br />
              Shoot
              <br />
              Connect.
              <svg
                width="34"
                height="26"
                viewBox="0 0 36 28"
                fill="none"
                className="handwritten-arrow"
              >
                <path
                  d="M4 3C16 4 24 12 27 23M27 23L20 19M27 23L31 16"
                  stroke="#231207"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="stamp-badge" aria-hidden="true">
              <svg viewBox="0 0 100 100" className="stamp-ring">
                <defs>
                  <path
                    id="stampCirclePath"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text fill="#FBF7F1" fontSize="9.5" fontWeight="700" letterSpacing="2.4">
                  <textPath href="#stampCirclePath">
                    CREATIVE · MEDIA PRODUCER ·
                  </textPath>
                </text>
              </svg>
              <span className="stamp-center-heart">★</span>
            </div>

            <div className="hero-photo-frame">
              <div className="hero-photo-blob" aria-hidden="true" />
              <img
                src={needaPhoto}
                alt="Needa V. Borkar at her desk"
                className="hero-photo-img"
              />
            </div>

            <button
              type="button"
              className="hero-quote-card"
              onClick={() => onOpenWhatsApp('Creator / Campaign Collaboration')}
              title="Click to message Needa on WhatsApp"
            >
              <span className="hero-quote-mark">“</span>
              On-camera brand creator &amp; production manager for 10–20+ person film crews.
            </button>

            <div className="hero-pill-cluster">
              {HERO_PILLS.map((pill) => (
                <span key={pill.label} className={`skill-chip skill-chip--${pill.variant}`}>
                  {pill.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
