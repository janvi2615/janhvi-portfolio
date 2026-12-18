import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { FIVERR_URL, SCOPE_TIERS } from '../data/portfolioData'

/** Compact 3-tier scope guide with direct Fiverr request CTAs. */
export function ScopeGuideSection() {
  return (
    <section id="scope-guide" className="border-t border-slate-800/70 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Scope Guide
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Pick the Right MVP Scope
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Clear deliverables for every stage—from targeted fixes to full production sprints.
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {SCOPE_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col rounded-2xl border p-5 transition ${
                tier.featured
                  ? 'border-cyan-400/40 bg-gradient-to-b from-[#0E182D] to-[#0B1120] shadow-lg shadow-cyan-500/5'
                  : 'border-slate-800/90 bg-[#0B1120] hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide ${
                    tier.featured
                      ? 'border-cyan-400/40 bg-cyan-400/15 text-cyan-300'
                      : 'border-slate-800 bg-slate-900 text-slate-400'
                  }`}
                >
                  {tier.tag}
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{tier.summary}</p>

              <ul className="mt-4 space-y-2">
                {tier.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-5">
                <a
                  href={FIVERR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                    tier.featured
                      ? 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'
                      : 'border border-slate-700 bg-slate-900 text-slate-100 hover:border-emerald-400/50 hover:text-emerald-300'
                  }`}
                >
                  Request on Fiverr
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
