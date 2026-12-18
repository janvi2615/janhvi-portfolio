import { ArrowUpRight, CheckCircle2, Copy, Mail, Send } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { CONTACT_EMAIL, FIVERR_URL, INQUIRY_SCOPES, INQUIRY_TIMELINES } from '../data/portfolioData'

/** Concise Fiverr & freelance inquiry CTA with scope selector and instant brief builder. */
export function FreelanceCTA() {
  const [selectedScope, setSelectedScope] = useState<string>(INQUIRY_SCOPES[0])
  const [selectedTimeline, setSelectedTimeline] = useState<string>(INQUIRY_TIMELINES[0])
  const [clientName, setClientName] = useState('')
  const [projectIdea, setProjectIdea] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copiedBrief, setCopiedBrief] = useState(false)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!clientName.trim() || !projectIdea.trim()) {
      setError('Please enter your name and a short 1-2 line project idea.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  const briefText = `Hi Janhvi! I'm ${clientName.trim() || 'a client'} looking for a ${selectedScope} (Timeline: ${selectedTimeline}). Project summary: ${projectIdea.trim()}`

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefText)
      setCopiedBrief(true)
      setTimeout(() => setCopiedBrief(false), 2000)
    } catch {
      // Ignore clipboard failure in restricted environments.
    }
  }

  return (
    <section id="inquiry" className="border-t border-slate-800/70 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#0E1629] via-[#0B1120] to-[#0D1322] p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl"
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Open for Fiverr & Freelance MVPs
              </span>

              <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Need an AI or Full-Stack MVP shipped fast?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                From dual-role SaaS dashboards to Python AI engines, I turn ideas into clean,
                deployable products. Pick a scope and send a quick brief to get started.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={FIVERR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-300 sm:text-sm"
                >
                  Message on Fiverr
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={CONTACT_EMAIL}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-300 sm:text-sm"
                >
                  <Mail className="h-4 w-4" />
                  Email Me
                </a>
                <a
                  href="https://github.com/janvi2615"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-slate-500 sm:text-sm"
                >
                  GitHub Profile
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Interactive Quick Inquiry */}
            <div className="lg:col-span-6">
              {submitted ? (
                <div className="rounded-2xl border border-emerald-400/30 bg-slate-950/70 p-6">
                  <div className="flex items-center gap-2.5 text-emerald-300">
                    <CheckCircle2 className="h-5 w-5" />
                    <h3 className="text-base font-bold text-white">Inquiry Brief Ready!</h3>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">
                    Thanks, <span className="font-semibold text-white">{clientName}</span>. Your{' '}
                    <span className="text-cyan-300">{selectedScope}</span> (
                    <span className="text-cyan-300">{selectedTimeline}</span>) brief is ready to
                    paste directly into Fiverr chat.
                  </p>
                  <p className="mt-3 rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-xs leading-relaxed text-slate-200">
                    {briefText}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-cyan-300"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copiedBrief ? 'Brief Copied!' : 'Copy Brief for Fiverr'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setProjectIdea('')
                      }}
                      className="rounded-xl border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:text-white"
                    >
                      Edit Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-5"
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-300">
                      1. Select MVP Scope
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {INQUIRY_SCOPES.map((scope) => (
                        <button
                          key={scope}
                          type="button"
                          onClick={() => setSelectedScope(scope)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                            selectedScope === scope
                              ? 'border-cyan-400 bg-cyan-400/15 text-cyan-200'
                              : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                          }`}
                        >
                          {scope}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300">
                      2. Target Timeline
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {INQUIRY_TIMELINES.map((timeline) => (
                        <button
                          key={timeline}
                          type="button"
                          onClick={() => setSelectedTimeline(timeline)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                            selectedTimeline === timeline
                              ? 'border-cyan-400 bg-cyan-400/15 text-cyan-200'
                              : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                          }`}
                        >
                          {timeline}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="client-name" className="block text-xs font-semibold text-slate-300">
                      3. Your Name
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Rohan Verma"
                      className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="project-idea" className="block text-xs font-semibold text-slate-300">
                      4. What are we building?
                    </label>
                    <textarea
                      id="project-idea"
                      rows={2}
                      value={projectIdea}
                      onChange={(e) => setProjectIdea(e.target.value)}
                      placeholder="e.g. AI resume screener with role-based dashboard & PDF reports..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  {error && <p className="text-xs font-medium text-rose-400">{error}</p>}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
                  >
                    <Send className="h-4 w-4" />
                    Prepare Quick Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
