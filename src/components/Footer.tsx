const CURRENT_YEAR = new Date().getFullYear()

/** Minimal portfolio footer. */
export function Footer() {
  return (
    <footer className="border-t border-slate-800/70 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-400 sm:flex-row sm:px-6">
        <p>© {CURRENT_YEAR} Janhvi Rathore. Built with React, TypeScript & Tailwind CSS.</p>
        <div className="flex items-center gap-5">
          <a
            href="https://coachingdesk-plum.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-cyan-300"
          >
            CoachingDesk Live
          </a>
          <a
            href="https://github.com/janvi2615/careerai-platform-app.git"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-cyan-300"
          >
            CareerAI GitHub
          </a>
          <a
            href="https://www.fiverr.com/users/janhvi_rat26"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-cyan-300"
          >
            Fiverr
          </a>
          <a
            href="mailto:janvirathore2603@gmail.com"
            className="transition hover:text-cyan-300"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
