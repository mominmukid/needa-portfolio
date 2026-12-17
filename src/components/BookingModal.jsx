import { useState } from 'react'
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/resume'

const TOPICS = [
  'General Inquiry',
  'Influencer Marketing',
  'Content Creation & Strategy',
  'Scriptwriting & Creative Direction',
  'Media & Film Production',
  'Video Editing & Digital Presence',
  'Hiring / Full-Time Role',
]

export default function BookingModal({ initialTopic = 'General Inquiry', onClose }) {
  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')
  const [topic, setTopic] = useState(
    TOPICS.includes(initialTopic) ? initialTopic : 'General Inquiry',
  )
  const [notes, setNotes] = useState(
    TOPICS.includes(initialTopic) ? '' : initialTopic,
  )

  const composedMessage = [
    `Hi Needa, I'm ${name.trim() || 'reaching out from your portfolio'}${brand.trim() ? ` (${brand.trim()})` : ''}.`,
    `Topic: ${topic}`,
    notes.trim() ? `Details: ${notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  const whatsappUrl = buildWhatsAppUrl(composedMessage)

  const handleSubmit = (e) => {
    e.preventDefault()
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Send message to Needa on WhatsApp"
      onClick={onClose}
    >
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Close modal"
          onClick={onClose}
        >
          ×
        </button>

        <h3 style={{ fontSize: '1.35rem', fontWeight: 800, paddingRight: '34px' }}>
          Send a Message to Needa
        </h3>

        <div className="wa-banner">
          <span>💬</span>
          <span>
            Delivers directly via WhatsApp to <strong>{WHATSAPP_DISPLAY}</strong>
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="wa-name">Your Name</label>
            <input
              id="wa-name"
              type="text"
              required
              placeholder="e.g. Aarav Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="wa-brand">Brand / Company (optional)</label>
            <input
              id="wa-brand"
              type="text"
              placeholder="e.g. Studio / Agency / Brand name"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="wa-topic">What would you like to collaborate on?</label>
            <select
              id="wa-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              {TOPICS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="wa-notes">Message</label>
            <textarea
              id="wa-notes"
              required
              placeholder="Tell Needa about your campaign, video shoot, or role..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <button type="submit" className="wa-send-btn">
            Send on WhatsApp ({WHATSAPP_DISPLAY}) →
          </button>
        </form>
      </div>
    </div>
  )
}
