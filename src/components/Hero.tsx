import { ArrowDownRight, ArrowUpRight, Code2, Cpu, Layers, Rocket, ShieldCheck, Zap } from 'lucide-react'
import { FIVERR_URL } from '../data/portfolioData'

const PROOF_PILLS = [
  { icon: Rocket, label: 'Live Deployed MVPs' },
  { icon: ShieldCheck, label: 'Role-Based Auth & PDFs' },
  { icon: Zap, label: 'Fast Turnaround' },
]

const PROOF_ITEMS = [
  {
    icon: Cpu,
    title: 'AI & Python MVPs',
    detail: 'LLM workflows, ATS scoring & smart automation',
  },
  {
    icon: Layers,
    title: 'Full-Stack Web Apps',
    detail: 'Dual-role auth, PDF engines & multi-module UIs',
  },
  {
    icon: Code2,
    title: 'Production Shipped',
    detail: 'Clean TypeScript, responsive UI & fast delivery',
  },
]

/** Above-the-fold hero introducing Janhvi Rathore and her MVP focus. */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-800/70 bg-grid-pattern">
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-cyan-500/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            AI, Python & Full-Stack Web Developer
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
            Ship a{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
              live AI &amp; Full-Stack MVP
            </span>{' '}
            that users can test and pay for—fast.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            I&apos;m <strong className="font-semibold text-white">Janhvi Rathore</strong>. I build
            production-ready web products—from dual-role portals with automated PDF receipts to
            Python AI scoring engines—delivered with clean code and a live URL.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-300"
            >
              Hire on Fiverr
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#case-studies"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:bg-slate-800 hover:text-cyan-300"
            >
              Explore Live Demos
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </div>

          {/* 3 compact proof pills below CTA buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {PROOF_PILLS.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-xs font-medium text-slate-300"
              >
                <Icon className="h-3.5 w-3.5 text-cyan-400" />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Compact 3-column proof strip */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {PROOF_ITEMS.map(({ icon: Icon, title, detail }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-4 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-cyan-300">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-white">{title}</h2>
                  <p className="text-xs text-slate-400">{detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
