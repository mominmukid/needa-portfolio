import { useState } from 'react'
import { PROFILE, PROJECTS } from '../data/resume'
import { ProjectThumbnail } from './Artwork'

export default function ProjectsSection({ onOpenWhatsApp }) {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="projects-band">
      <div className="section-inner">
        <div className="section-header-row">
          <div>
            <div className="eyebrow-dot">
              <span className="eyebrow-circles" aria-hidden="true">
                <span />
                <span />
              </span>
              <span>Featured Projects</span>
            </div>
            <h2 className="section-title">
              Some of My <span className="accent-word">Latest Work.</span>
            </h2>
          </div>

          <a
            href={PROFILE.showreel}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-pill--outline"
          >
            Watch Showreel <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="project-card"
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelectedProject(project)
                }
              }}
            >
              <ProjectThumbnail theme={project.theme} />

              <div className="project-meta-row">
                <div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-sub">{project.subtitle}</p>
                </div>
                <span className="project-open-circle" aria-hidden="true">
                  ↗
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
            >
              ×
            </button>

            <p className="hero-kicker" style={{ marginBottom: '6px' }}>
              {selectedProject.category} · {selectedProject.year}
            </p>
            <h3 style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: '12px' }}>
              {selectedProject.title}
            </h3>

            <div style={{ marginBottom: '14px' }}>
              <ProjectThumbnail theme={selectedProject.theme} />
            </div>

            <p style={{ fontSize: '0.88rem', lineHeight: 1.62, color: 'var(--espresso-muted)', marginBottom: '14px' }}>
              {selectedProject.summary}
            </p>

            <div style={{ marginBottom: '18px' }}>
              <strong style={{ fontSize: '0.78rem', display: 'block', marginBottom: '8px' }}>
                Role: {selectedProject.role} ({selectedProject.crew})
              </strong>
              <ul className="cred-bullets">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {selectedProject.link && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill btn-pill--dark"
                >
                  {selectedProject.linkLabel} →
                </a>
              )}
              <button
                type="button"
                className="btn-pill btn-pill--orange"
                onClick={() => {
                  const title = selectedProject.title
                  setSelectedProject(null)
                  onOpenWhatsApp(`Project Inquiry: ${title}`)
                }}
              >
                Ask on WhatsApp →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
