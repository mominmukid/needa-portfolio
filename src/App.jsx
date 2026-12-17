import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import MarqueeBanner from './components/MarqueeBanner'
import ServicesSection from './components/ServicesSection'
import AboutSection from './components/AboutSection'
import CredentialsSection from './components/CredentialsSection'
import ProjectsSection from './components/ProjectsSection'
import FooterSection from './components/FooterSection'
import BookingModal from './components/BookingModal'
import ResumeModal from './components/ResumeModal'

export default function App() {
  const [waTopic, setWaTopic] = useState(null)
  const [showResume, setShowResume] = useState(false)

  return (
    <div className="page-shell">
      <div className="bg-blob bg-blob--left" aria-hidden="true" />
      <div className="bg-blob bg-blob--right" aria-hidden="true" />

      <main className="portfolio-canvas">
        <Navbar onOpenWhatsApp={(topic) => setWaTopic(topic)} />
        <HeroSection onOpenWhatsApp={(topic) => setWaTopic(topic)} />
        <MarqueeBanner />
        <ServicesSection onOpenWhatsApp={(topic) => setWaTopic(topic)} />
        <AboutSection
          onOpenResume={() => setShowResume(true)}
          onOpenWhatsApp={(topic) => setWaTopic(topic)}
        />
        <CredentialsSection />
        <ProjectsSection onOpenWhatsApp={(topic) => setWaTopic(topic)} />
        <FooterSection onOpenWhatsApp={(topic) => setWaTopic(topic)} />
      </main>

      {waTopic !== null && (
        <BookingModal
          initialTopic={waTopic}
          onClose={() => setWaTopic(null)}
        />
      )}

      {showResume && (
        <ResumeModal
          onClose={() => setShowResume(false)}
          onOpenWhatsApp={(topic) => setWaTopic(topic)}
        />
      )}
    </div>
  )
}
