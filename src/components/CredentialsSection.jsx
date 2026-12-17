import { EDUCATION, EXPERIENCE, PROFILE } from '../data/resume'

export default function CredentialsSection() {
  return (
    <section id="experience" className="credentials-band">
      <div className="section-inner">
        <div className="section-header-row">
          <div>
            <div className="eyebrow-dot">
              <span className="eyebrow-circles" aria-hidden="true">
                <span />
                <span />
              </span>
              <span>Resume Highlights</span>
            </div>
            <h2 className="section-title">
              Experience &amp; <span className="accent-word">Education</span>
            </h2>
          </div>
        </div>

        <div className="credentials-grid">
          {/* Left: Professional Experience + Skills */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {EXPERIENCE.map((job) => (
              <article className="cred-card" key={job.role}>
                <div className="cred-card-header">
                  <div>
                    <h3 className="cred-role">{job.role}</h3>
                    <p className="cred-org">
                      {job.org} · {job.location}
                    </p>
                  </div>
                  <span className="cred-period">{job.period}</span>
                </div>

                <ul className="cred-bullets">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}

            <article className="cred-card">
              <h3 className="cred-role">Core Skills &amp; Strengths</h3>
              <p className="edu-school">Technical Capabilities</p>
              <div className="skills-pill-row">
                {PROFILE.technicalSkills.map((skill) => (
                  <span className="skill-badge-soft" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
              <p className="edu-school" style={{ marginTop: '14px' }}>
                Leadership &amp; Soft Skills
              </p>
              <div className="skills-pill-row">
                {PROFILE.softSkills.map((skill) => (
                  <span className="skill-badge-soft" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          </div>

          {/* Right: Education */}
          <article className="cred-card">
            <h3 className="cred-role" style={{ marginBottom: '16px' }}>
              Academic Background
            </h3>
            <div className="edu-list">
              {EDUCATION.map((edu) => (
                <div className="edu-item" key={edu.degree}>
                  <div className="edu-top">
                    <span>{edu.degree}</span>
                    <span style={{ color: 'var(--orange-deep)', fontSize: '0.78rem' }}>
                      {edu.period}
                    </span>
                  </div>
                  <p className="edu-school">{edu.school}</p>
                  <span className="edu-score">{edu.score}</span>
                  {edu.note && <p className="edu-note">{edu.note}</p>}
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
