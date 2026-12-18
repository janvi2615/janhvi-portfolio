import { useState } from 'react'
import { ArchitectureStrip } from './components/ArchitectureStrip'
import { CaseStudyCard } from './components/CaseStudyCard'
import { FaqAccordion } from './components/FaqAccordion'
import { Footer } from './components/Footer'
import { FreelanceCTA } from './components/FreelanceCTA'
import { Hero } from './components/Hero'
import { HowWeWorkStrip } from './components/HowWeWorkStrip'
import { MvpTrustBox } from './components/MvpTrustBox'
import { Navbar } from './components/Navbar'
import { ScopeGuideSection } from './components/ScopeGuideSection'
import { ScreenshotModal } from './components/ScreenshotModal'
import { ServicesStrip } from './components/ServicesStrip'
import { TechStackSection } from './components/TechStackSection'
import { CASE_STUDIES, type CaseStudy } from './data/portfolioData'

export function App() {
  const [modalState, setModalState] = useState<{
    project: CaseStudy | null
    initialIndex: number
  }>({
    project: null,
    initialIndex: 0,
  })

  const handleOpenGallery = (project: CaseStudy, startIndex = 0) => {
    setModalState({ project, initialIndex: startIndex })
  }

  const handleCloseGallery = () => {
    setModalState({ project: null, initialIndex: 0 })
  }

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100">
      <Navbar />

      <main>
        <Hero />

        {/* Featured Case Studies */}
        <section id="case-studies" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Selected Work
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Featured MVP Case Studies
              </h2>
              <p className="mt-2 text-sm text-slate-400 sm:text-base">
                Click any preview or &ldquo;View Gallery&rdquo; to inspect the full UI walkthrough.
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {CASE_STUDIES.map((project) => (
                <CaseStudyCard
                  key={project.id}
                  project={project}
                  onOpenGallery={handleOpenGallery}
                />
              ))}
            </div>
          </div>
        </section>

        <ServicesStrip />
        <ScopeGuideSection />
        <TechStackSection />
        <ArchitectureStrip />
        <HowWeWorkStrip />
        <MvpTrustBox />
        <FreelanceCTA />
        <FaqAccordion />
      </main>

      <Footer />

      <ScreenshotModal
        key={`${modalState.project?.id ?? 'closed'}-${modalState.initialIndex}`}
        project={modalState.project}
        initialIndex={modalState.initialIndex}
        onClose={handleCloseGallery}
      />
    </div>
  )
}

export default App
