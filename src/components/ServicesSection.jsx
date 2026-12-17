import { useState } from 'react'
import { SERVICES } from '../data/resume'

export default function ServicesSection({ onOpenWhatsApp }) {
  const [activeId, setActiveId] = useState('content-strategy')
  const [expandAll, setExpandAll] = useState(false)

  return (
    <section id="services" className="services-band">
      <div className="section-inner">
        <div className="section-header-row">
          <div>
            <div className="eyebrow-dot">
              <span className="eyebrow-circles" aria-hidden="true">
                <span />
                <span />
              </span>
              <span>My Services</span>
            </div>
            <h2 className="section-title">
              How I Bring <span className="accent-word">Stories to Life</span>
            </h2>
          </div>

          <button
            type="button"
            className="btn-pill btn-pill--orange"
            onClick={() => setExpandAll((prev) => !prev)}
          >
            {expandAll ? 'Focus Highlight' : 'View All Services'}{' '}
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="services-stack">
          {SERVICES.map((service) => {
            const isOpen = expandAll || activeId === service.id
            return (
              <div
                key={service.id}
                className={`service-row ${isOpen ? 'is-active' : ''}`}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onClick={() => {
                  setExpandAll(false)
                  setActiveId(service.id)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setExpandAll(false)
                    setActiveId(service.id)
                  }
                }}
              >
                <div className="service-row-top">
                  <span className="service-num">{service.num}</span>
                  <h3 className="service-title">{service.title}</h3>
                  <button
                    type="button"
                    className="service-arrow-btn"
                    aria-label={`Inquire about ${service.title} on WhatsApp`}
                    onClick={(e) => {
                      e.stopPropagation()
                      onOpenWhatsApp(service.title)
                    }}
                  >
                    ↗
                  </button>
                </div>

                {isOpen && (
                  <div className="service-row-body">
                    <div className="service-tags">
                      {service.tags.map((tag) => (
                        <span className="service-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="service-desc">{service.description}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
