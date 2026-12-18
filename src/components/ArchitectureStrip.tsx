import { ArrowRight, Cpu, Layout, Rocket, ShieldCheck } from 'lucide-react'

const ARCHITECTURE_NODES = [
  {
    step: '01',
    icon: Layout,
    title: 'UI',
    detail: 'React, Next.js & Tailwind responsive screens',
  },
  {
    step: '02',
    icon: ShieldCheck,
    title: 'Auth / Roles',
    detail: 'Email, PIN & dual-role access control',
  },
  {
    step: '03',
    icon: Cpu,
    title: 'AI / API',
    detail: 'Python FastAPI, LLM & ATS scoring logic',
  },
  {
    step: '04',
    icon: Rocket,
    title: 'Deploy & Export',
    detail: 'Vercel, GitHub handoff & PDF receipts',
  },
] as const

/** Compact 4-stage architecture flow strip showing how every MVP is structured end-to-end. */
export function ArchitectureStrip() {
  return (
    <section
      id="architecture"
      aria-label="Architecture in 1 Glance"
      className="border-t border-slate-800/70 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              System Blueprint
            </p>
            <h2 className="mt-1.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
              Architecture in 1 Glance
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-400">
            UI &rarr; Auth/Roles &rarr; AI/API &rarr; Deploy &amp; Export
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ARCHITECTURE_NODES.map(({ step, icon: Icon, title, detail }, index) => (
            <div
              key={title}
              className="relative flex items-start gap-3 rounded-2xl border border-slate-800/90 bg-[#0B1120] p-4 transition hover:border-cyan-400/40"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                <Icon className="h-4 w-4" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-cyan-300">
                    {step}
                  </span>
                  {index < ARCHITECTURE_NODES.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden h-3.5 w-3.5 text-slate-600 lg:block"
                    />
                  )}
                </div>
                <h3 className="mt-0.5 text-sm font-bold text-white">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
