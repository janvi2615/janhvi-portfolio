import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

interface FaqItem {
  id: string
  question: string
  answer: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'existing-repo-ai',
    question: 'Can you integrate AI into my existing repository?',
    answer:
      'Yes. I can review your current codebase and integrate LLM workflows, scoring or document-analysis APIs, and prompt pipelines cleanly without disrupting your working features.',
  },
  {
    id: 'deployment-help',
    question: 'Do you help with deployment and environment setup?',
    answer:
      'Yes. Every delivery can include deployment setup (such as Vercel or your preferred host) along with a clean .env.example file so API keys and secrets remain properly separated.',
  },
  {
    id: 'code-ownership',
    question: 'Who owns the code after project handoff?',
    answer:
      'You receive full ownership of the source code and repository upon completion, along with setup documentation so your team can maintain or extend it anytime.',
  },
]

/** Short 3-item FAQ accordion covering existing-repo AI integration, deployment, and ownership. */
export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="faq" className="border-t border-slate-800/70 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            FAQ
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Common Questions
          </h2>
        </div>

        <div className="mt-7 space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id
            const panelId = `faq-panel-${item.id}`

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B1120] transition hover:border-slate-700"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-white sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-cyan-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="border-t border-slate-800/70 px-5 py-4 text-sm leading-relaxed text-slate-300"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
