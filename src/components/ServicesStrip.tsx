import { ArrowUpRight, Bot, LayoutDashboard, TerminalSquare } from 'lucide-react'

const SERVICE_CARDS = [
  {
    icon: Bot,
    title: 'AI / LLM MVP',
    description:
      'Custom AI workflows, ATS & document analyzers, and smart assistants wrapped in a fast web UI.',
    deliverable: 'LLM integration · Scoring UI · PDF export',
  },
  {
    icon: LayoutDashboard,
    title: 'SaaS Admin / Portal',
    description:
      'Role-based dashboards for admins, staff, and clients with clean auth, billing, and receipts.',
    deliverable: 'Dual-role auth · CRUD modules · Responsive UI',
  },
  {
    icon: TerminalSquare,
    title: 'Python API & Automation',
    description:
      'Reliable FastAPI backends, data-processing pipelines, and automated reporting scripts.',
    deliverable: 'FastAPI · REST endpoints · Clean docs',
  },
] as const

const FIVERR_URL = 'https://www.fiverr.com/users/janhvi_rat26'

/** Compact 3-card service strip placed above the Tech Stack section with a Fiverr CTA. */
export function ServicesStrip() {
  return (
    <section id="services" className="border-t border-slate-800/70 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Services
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              What I Can Build for You
            </h2>
          </div>

          <a
            href={FIVERR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/10 transition hover:bg-emerald-300 sm:text-sm"
          >
            Hire Me on Fiverr
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {SERVICE_CARDS.map(({ icon: Icon, title, description, deliverable }) => (
            <div
              key={title}
              className="flex flex-col rounded-2xl border border-slate-800/90 bg-[#0B1120] p-5 transition hover:border-cyan-400/40"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="text-base font-bold text-white">{title}</h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">{description}</p>

              <p className="mt-auto pt-4 font-mono text-[11px] text-slate-400">{deliverable}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
