import needaPhoto from '../assets/needa-photo.jpg'
import { PROFILE } from '../data/resume'

export default function AboutSection({ onOpenResume, onOpenWhatsApp }) {
  return (
    <section id="about" className="about-band">
      <div className="section-inner">
        <div className="about-grid">
          {/* Left Portrait Composition */}
          <div className="about-portrait-stage">
            <div className="about-photo-frame">
              <div className="about-photo-orange-bg" aria-hidden="true" />
              <img
                src={needaPhoto}
                alt="Needa V. Borkar"
                className="about-photo-img"
              />
            </div>

            <span className="about-floating-tag about-floating-tag--1">
              Influencer Marketing
            </span>
            <span className="about-floating-tag about-floating-tag--2">
              Scriptwriting
            </span>
            <span className="about-floating-tag about-floating-tag--3">
              Media Production
            </span>

            <div className="about-stat-card">
              <div className="stat-icon-circle" aria-hidden="true">
                ✦
              </div>
              <div>
                <strong>20+ Crew</strong>
                <span>Productions &amp; Campaigns Led</span>
              </div>
            </div>
          </div>

          {/* Right Bio & Resume Snapshot */}
          <div>
            <div className="eyebrow-dot eyebrow-dot--light">
              <span className="eyebrow-circles eyebrow-circles--light" aria-hidden="true">
                <span />
                <span />
              </span>
              <span>About Me</span>
            </div>

            <h2 className="section-title section-title--light">
              Who is <span className="accent-word">Needa?</span>
            </h2>

            <p className="about-bio">
              Hey there, I&apos;m <strong>{PROFILE.fullName}</strong> — a creative and
              results-driven Media &amp; Communication graduate from Fergusson College,
              Pune. With hands-on experience in influencer marketing at Foto Owl.ai,
              short-form video strategy, scriptwriting, and leading 10–20+ person film
              crews, I love turning brand stories into engaging digital experiences.
            </p>

            <div className="about-meta-pills">
              <span className="about-meta-pill">📍 {PROFILE.location}</span>
              {PROFILE.languages.map((lang) => (
                <span className="about-meta-pill" key={lang.name}>
                  {lang.name} · {lang.level}
                </span>
              ))}
            </div>

            <div className="about-cta-group">
              <button
                type="button"
                className="btn-pill btn-pill--light"
                onClick={onOpenResume}
              >
                View / Download CV <span aria-hidden="true">→</span>
              </button>

              <button
                type="button"
                className="btn-pill btn-pill--orange"
                onClick={() => onOpenWhatsApp('Hiring / Collaboration')}
              >
                WhatsApp Needa <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
