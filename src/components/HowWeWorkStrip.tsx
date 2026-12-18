import { ArrowRight, Compass, Eye, Rocket } from 'lucide-react'

const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: Compass,
    title: 'Scope',
    description:
      'Align on core user flows, role permissions, and MVP deliverables before writing code.',
  },
  {
    step: '02',
    icon: Eye,
    title: 'MVP Preview',
    description:
      'Build and share a live preview URL so you can test key screens and workflows early.',
  },
  {
    step: '03',
    icon: Rocket,
    title: 'Deploy & Handoff',
    description:
      'Ship to production with clean env configuration, repository access, and handoff notes.',
  },
] as const

/** Compact 3-step workflow strip placed above the inquiry form. */
export function HowWeWorkStrip() {
  return (
    <section id="how-we-work" className="border-t border-slate-800/70 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Process
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            How We Work
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            A clear, milestone-driven workflow from initial brief to production handoff.
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {WORKFLOW_STEPS.map(({ step, icon: Icon, title, description }, index) => (
            <div
              key={title}
              className="relative flex flex-col rounded-2xl border border-slate-800/90 bg-[#0B1120] p-5 transition hover:border-cyan-400/40"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-cyan-300">
                    Step {step}
                  </span>
                </div>

                {index < WORKFLOW_STEPS.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden h-4 w-4 text-slate-600 md:block"
                  />
                )}
              </div>

              <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
