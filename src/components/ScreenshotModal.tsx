import { ChevronLeft, ChevronRight, ExternalLink, GitBranch, Globe, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { CaseStudy } from '../data/portfolioData'

interface ScreenshotModalProps {
  project: CaseStudy | null
  initialIndex?: number
  onClose: () => void
}

/** Accessible modal screenshot gallery with keyboard navigation, thumbnails, and honest fallbacks. */
export function ScreenshotModal({
  project,
  initialIndex = 0,
  onClose,
}: ScreenshotModalProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (!project) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % project.screenshots.length)
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex(
          (prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [project, onClose])

  if (!project) return null

  const currentSlide = project.screenshots[activeIndex] ?? project.screenshots[0]
  const totalSlides = project.screenshots.length

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
  const goNext = () => setActiveIndex((prev) => (prev + 1) % totalSlides)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} screenshot gallery`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1120] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-4 py-3.5 sm:px-6">
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="text-base font-bold text-white sm:text-lg">{project.title}</h3>
              <span className="rounded-full bg-slate-800 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                {activeIndex + 1} / {totalSlides}
              </span>
            </div>
            <p className="text-xs text-slate-400">{currentSlide.title}</p>
          </div>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-400"
              >
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-white"
              >
                <GitBranch className="h-3.5 w-3.5" />
                GitHub Repo
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close screenshot gallery"
              className="rounded-lg border border-slate-800 p-1.5 text-slate-400 transition hover:border-slate-700 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Main Image Viewer */}
        <div className="relative flex-1 overflow-y-auto bg-slate-950 p-3 sm:p-5">
          <div className="relative overflow-hidden rounded-xl border border-slate-800/90 bg-slate-900">
            {failedImages[currentSlide.src] ? (
              <div className="flex aspect-video w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0B1120] to-slate-950 p-6 text-center">
                <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-cyan-300">
                  {project.liveUrl ? (
                    <Globe className="h-6 w-6" />
                  ) : (
                    <GitBranch className="h-6 w-6" />
                  )}
                </div>
                <p className="text-base font-semibold text-white">{currentSlide.title}</p>
                <p className="mt-1.5 max-w-md text-xs text-slate-400 sm:text-sm">
                  {currentSlide.caption}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-400"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-white"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      GitHub Repo
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <img
                src={currentSlide.src}
                alt={currentSlide.title}
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [currentSlide.src]: true }))
                }
                className="aspect-video w-full object-cover"
              />
            )}

            {totalSlides > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous screenshot"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded-full border border-slate-700/80 bg-slate-950/80 p-2 text-white backdrop-blur-sm transition hover:border-cyan-400/60 hover:text-cyan-300"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next screenshot"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full border border-slate-700/80 bg-slate-950/80 p-2 text-white backdrop-blur-sm transition hover:border-cyan-400/60 hover:text-cyan-300"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {currentSlide.caption}
          </p>

          {/* Thumbnail Strip */}
          {totalSlides > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {project.screenshots.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  title={shot.title}
                  className={`relative shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    idx === activeIndex
                      ? 'border-cyan-400 shadow-md shadow-cyan-500/20'
                      : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  {failedImages[shot.src] ? (
                    <div className="flex h-14 w-28 items-center justify-center bg-gradient-to-br from-slate-900 to-slate-950 px-2.5 text-center text-[11px] font-medium leading-tight text-slate-300 sm:h-16 sm:w-32">
                      <span className="line-clamp-2">{shot.title}</span>
                    </div>
                  ) : (
                    <img
                      src={shot.src}
                      alt={shot.title}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [shot.src]: true }))
                      }
                      className="h-14 w-24 object-cover sm:h-16 sm:w-28"
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
