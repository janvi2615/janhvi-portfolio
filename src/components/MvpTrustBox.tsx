import { CheckCircle2, FileCode2, KeyRound, LifeBuoy, MonitorSmartphone } from 'lucide-react'

const MVP_STANDARDS = [
  {
    icon: MonitorSmartphone,
    title: 'Responsive UI',
    description: 'Clean layouts tested for desktop, tablet, and mobile viewports.',
  },
  {
    icon: KeyRound,
    title: 'Role / Auth Structure',
    description: 'Structured access separation for admins, staff, and end-users.',
  },
  {
    icon: FileCode2,
    title: 'Clean Env Config',
    description: 'Secrets isolated from source code with a documented .env.example.',
  },
  {
    icon: LifeBuoy,
    title: 'Handoff Support',
    description: 'Setup README, repository walkthrough, and post-delivery guidance.',
  },
] as const

/** Trust box highlighting core engineering standards included in every MVP delivery. */
export function MvpTrustBox() {
  return (
    <section aria-labelledby="mvp-includes-heading" className="pb-12 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                Delivery Standard
              </p>
              <h2
                id="mvp-includes-heading"
                className="mt-1.5 text-xl font-bold tracking-tight text-white sm:text-2xl"
              >
                What Every MVP Includes
              </h2>
            </div>

            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Production-Ready Baseline
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MVP_STANDARDS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 transition hover:border-emerald-400/35"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="mt-3 text-sm font-bold text-white">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
