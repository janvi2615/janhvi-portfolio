import {
  CheckCircle2,
  Copy,
  ExternalLink,
  GitBranch,
  Globe,
  Images,
  Check,
} from 'lucide-react'
import { useState } from 'react'
import type { CaseStudy } from '../data/portfolioData'

interface CaseStudyCardProps {
  project: CaseStudy
  onOpenGallery: (project: CaseStudy, startIndex?: number) => void
}

/** Primary case-study card with clean device-framed preview and consistent cyan accent. */
export function CaseStudyCard({ project, onOpenGallery }: CaseStudyCardProps) {
  const [copiedClone, setCopiedClone] = useState(false)
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})

  const badgeClasses = 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
  const accentBorderHover = 'hover:border-cyan-400/40'

  const primaryShot = project.screenshots[0]
  const showFallback = !primaryShot || Boolean(failedImages[primaryShot.src])
  const fallbackHref = project.liveUrl ?? project.githubUrl ?? '#'
  const fallbackLabel = project.liveUrl ? 'Live Demo' : 'GitHub Repo'
  const browserHost = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `${project.id}.app`

  const handleImageError = (src: string) => {
    setFailedImages((prev) => ({ ...prev, [src]: true }))
  }

  const handleCopyClone = async () => {
    if (!project.gitCloneUrl) return
    try {
      await navigator.clipboard.writeText(`git clone ${project.gitCloneUrl}`)
      setCopiedClone(true)
      setTimeout(() => setCopiedClone(false), 2000)
    } catch {
      // Clipboard may be unavailable in restricted contexts; ignore silently.
    }
  }

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B1120] transition-all duration-300 ${accentBorderHover}`}
    >
      {/* Clean device-framed preview: uniform aspect-[16/10] browser bezel */}
      <div className="border-b border-slate-800/80 bg-[#070B14] p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-slate-950 shadow-lg shadow-cyan-950/10 transition-colors group-hover:border-cyan-400/30">
          {/* Minimal browser chrome bar */}
          <div className="flex items-center justify-between gap-3 border-b border-slate-800/80 bg-slate-900/90 px-3 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-slate-600" />
              <span className="h-2 w-2 rounded-full bg-slate-600" />
              <span className="h-2 w-2 rounded-full bg-slate-600" />
            </div>
            <span className="truncate rounded-md border border-slate-800 bg-slate-950/90 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
              {browserHost}
            </span>
            <span className="w-8 shrink-0" aria-hidden="true" />
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070B14]">
            {showFallback ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0B1120] to-slate-950 p-6 text-center">
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                  {project.liveUrl ? (
                    <Globe className="h-5 w-5" />
                  ) : (
                    <GitBranch className="h-5 w-5" />
                  )}
                </div>
                <p className="text-sm font-semibold text-white">{project.title}</p>
                <p className="mt-1 max-w-sm text-xs text-slate-400">{project.subtitle}</p>
                <a
                  href={fallbackHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  {fallbackLabel}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onOpenGallery(project, 0)}
                className="relative block h-full w-full overflow-hidden text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                aria-label={`Open ${project.title} screenshot gallery`}
              >
                <img
                  src={primaryShot.src}
                  alt={primaryShot.title}
                  loading="lazy"
                  onError={() => handleImageError(primaryShot.src)}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeClasses}`}
          >
            {project.badge}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-0.5 text-sm font-medium text-slate-400">{project.subtitle}</p>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>

        {/* Role Owned + 30-Second Buyer Walkthrough */}
        <div className="mt-4 space-y-2.5 rounded-xl border border-slate-800/90 bg-slate-950/70 p-3.5">
          <p className="text-xs leading-relaxed text-slate-300">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-cyan-300">
              Role Owned:{' '}
            </span>
            {project.roleOwned}
          </p>
          <p className="border-t border-slate-800/80 pt-2.5 text-xs leading-relaxed text-slate-300">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-emerald-300">
              30-Second Buyer Walkthrough:{' '}
            </span>
            {project.buyerWalkthrough}
          </p>
        </div>

        {/* Key features (max 3) */}
        <ul className="mt-4 space-y-2">
          {project.highlights.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Tech stack tags (max 4) */}
        <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action footer: clear primary actions + compact secondary GitHub links */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenGallery(project, 0)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Images className="h-3.5 w-3.5" />
              View Gallery ({project.screenshots.length})
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          {(project.githubUrl || project.gitCloneUrl) && (
            <div className="flex items-center gap-1.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1.5 text-[11px] font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
                >
                  <GitBranch className="h-3 w-3" />
                  GitHub
                </a>
              )}

              {project.gitCloneUrl && (
                <button
                  type="button"
                  onClick={handleCopyClone}
                  title={`Copy git clone ${project.gitCloneUrl}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-800/90 bg-slate-950 px-2.5 py-1.5 font-mono text-[11px] text-slate-400 transition hover:border-slate-700 hover:text-slate-200"
                >
                  {copiedClone ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      clone
                    </>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
