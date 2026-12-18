import { TECH_GROUPS } from '../data/portfolioData'

/** Categorized tech stack tags highlighting AI, Python, and Full-Stack Web expertise. */
export function TechStackSection() {
  return (
    <section id="tech-stack" className="border-t border-slate-800/70 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Capabilities & Tooling
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Tech Stack Built for Rapid MVPs
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Focused stack for shipping reliable AI features, Python backends, and responsive web
            interfaces without unnecessary bloat.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {TECH_GROUPS.map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-slate-800/90 bg-[#0B1120] p-5"
            >
              <h3 className="text-sm font-semibold text-white">{group.label}</h3>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
