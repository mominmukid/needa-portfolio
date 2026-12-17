import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS } from '../data/resume'

export default function ResumeModal({ onClose, onOpenWhatsApp }) {
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Needa V. Borkar Resume"
      onClick={onClose}
    >
      <div className="modal-box modal-box--wide" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Close resume preview"
          onClick={onClose}
        >
          ×
        </button>

        <div style={{ borderBottom: '2px solid var(--espresso)', paddingBottom: '14px', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
            {PROFILE.fullName}
          </h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--espresso-muted)', marginTop: '4px' }}>
            {PROFILE.location} · {PROFILE.email} · WhatsApp: {PROFILE.whatsappDisplay}
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--orange-deep)', marginTop: '4px', fontWeight: 700 }}>
            LinkedIn · Instagram (@needa__15) · YouTube Showreel
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.85rem' }}>
          <div>
            <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--orange-deep)', marginBottom: '6px' }}>
              Profile
            </h4>
            <p style={{ color: 'var(--espresso-muted)', lineHeight: 1.6 }}>
              {PROFILE.subtitle} Passionate about storytelling and brand communication, eager to
              contribute to dynamic marketing or media teams.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--orange-deep)', marginBottom: '6px' }}>
              Professional Experience
            </h4>
            {EXPERIENCE.map((job) => (
              <div key={job.role}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
                  <span>
                    {job.role} — {job.org} ({job.location})
                  </span>
                  <span>{job.period}</span>
                </div>
                <ul className="cred-bullets" style={{ marginTop: '6px' }}>
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--orange-deep)', marginBottom: '6px' }}>
              Education
            </h4>
            {EDUCATION.map((edu) => (
              <div key={edu.degree} style={{ marginBottom: '8px' }}>
                <strong>{edu.degree}</strong> — {edu.school} ({edu.period}) ·{' '}
                <span style={{ color: 'var(--orange-deep)', fontWeight: 700 }}>{edu.score}</span>
              </div>
            ))}
          </div>

          <div>
            <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--orange-deep)', marginBottom: '6px' }}>
              Project Experience
            </h4>
            {PROJECTS.slice(0, 3).map((p) => (
              <div key={p.id} style={{ marginBottom: '6px' }}>
                <strong>{p.title}</strong> — {p.role} ({p.year}): {p.summary}
              </div>
            ))}
          </div>

          <div>
            <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--orange-deep)', marginBottom: '6px' }}>
              Skills &amp; Languages
            </h4>
            <p>
              <strong>Technical:</strong> {PROFILE.technicalSkills.join(', ')}
            </p>
            <p style={{ marginTop: '4px' }}>
              <strong>Soft Skills:</strong> {PROFILE.softSkills.join(', ')}
            </p>
            <p style={{ marginTop: '4px' }}>
              <strong>Languages:</strong>{' '}
              {PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '22px' }}>
          <button
            type="button"
            className="btn-pill btn-pill--dark"
            onClick={() => window.print()}
          >
            Print / Save as PDF
          </button>
          <button
            type="button"
            className="btn-pill btn-pill--orange"
            onClick={() => {
              onClose()
              onOpenWhatsApp('Hiring / Resume Inquiry')
            }}
          >
            Message on WhatsApp →
          </button>
        </div>
      </div>
    </div>
  )
}
