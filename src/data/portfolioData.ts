export interface ScreenshotItem {
  src: string
  title: string
  caption: string
}

export interface CaseStudy {
  id: string
  title: string
  subtitle: string
  badge: string
  accent: 'indigo' | 'cyan'
  description: string
  roleOwned: string
  buyerWalkthrough: string
  highlights: string[]
  techStack: string[]
  liveUrl?: string
  githubUrl?: string
  gitCloneUrl?: string
  screenshots: ScreenshotItem[]
}

export interface TechGroup {
  label: string
  items: string[]
}

export interface ScopeTier {
  id: string
  name: string
  tag: string
  summary: string
  deliverables: string[]
  featured?: boolean
}

export const FIVERR_URL = 'https://www.fiverr.com/users/janhvi_rat26'
export const CONTACT_EMAIL = 'mailto:janvirathore2603@gmail.com'

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'coachingdesk',
    title: 'CoachingDesk',
    subtitle: 'Coaching Management & AI Test App',
    badge: 'Live MVP',
    accent: 'cyan',
    description:
      'Dual-role EdTech platform with 10-sec attendance, UPI receipts, and batch control.',
    roleOwned:
      'End-to-End Full-Stack & UI Architecture (Dual-Role Auth, Batch Dashboard, UPI Receipts & AI Test Flow)',
    buyerWalkthrough:
      'Test Owner/Teacher & Student/Parent login (Email or Mobile + 4-digit PIN), mark 10-sec batch attendance, generate a UPI fee receipt, and run the AI Class 12 Test Generator.',
    highlights: [
      'Owner/Teacher & Student/Parent portals (PIN & password)',
      'Batch attendance, UPI fee receipts & admission actions',
      'AI Test Generator for instant Class 12 assessments',
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://coachingdesk-plum.vercel.app/',
    screenshots: [
      {
        src: '/images/coachingdesk-dashboard.jpg',
        title: 'Demo Coaching Center Workspace',
        caption:
          'Live workspace managing 4 active batches, 13 students, and 4 staff across Class 12 Chemistry & Physics with quick attendance, fee collection, and admission actions.',
      },
      {
        src: '/images/coachingdesk-1.png',
        title: 'Dual-Role Login & PIN Auth',
        caption:
          'Institute/Teacher and Student/Parent login supporting Email/Password and Mobile + 4-Digit PIN authentication.',
      },
    ],
  },
  {
    id: 'careerai',
    title: 'CareerAI',
    subtitle: 'AI Placement & ATS Analytics App',
    badge: 'Live AI Demo',
    accent: 'cyan',
    description:
      'Placement readiness scoring, ATS resume audit, skill benchmarks, and PDF reports.',
    roleOwned:
      'AI/NLP Scoring Pipeline, Analytics Dashboard & Downloadable PDF Audit Report Builder',
    buyerWalkthrough:
      'Inspect the 47% composite placement odds donut, compare Skill-Gap Radar vs. AI/ML Engineer targets, check the prep roadmap velocity, and export the PDF audit report.',
    highlights: [
      'Tier-wise placement readiness & CTC forecast',
      'ATS resume gap audit with skill radar benchmarks',
      'Personalized prep roadmap & downloadable PDF report',
    ],
    techStack: ['Python', 'AI / NLP', 'React', 'TypeScript'],
    liveUrl: 'https://careerai-smart-placement-career-intelligence-plat.ai.studio',
    githubUrl: 'https://github.com/janvi2615/careerai-platform-app.git',
    gitCloneUrl: 'https://github.com/janvi2615/careerai-platform-app.git',
    screenshots: [
      {
        src: '/images/careerai-1.jpg',
        title: 'Placement Analytics & Skill-Gap Dashboard',
        caption:
          'Tier-Wise Placement Likelihood (47% composite odds donut), Skill-Gap Benchmark radar vs. AI/ML Engineer targets, and Prep Roadmap velocity chart.',
      },
      {
        src: '/images/careerai-2.jpg',
        title: 'Placement & Skill Performance Audit Report',
        caption:
          'Predictive placement metrics, CTC forecast, campus tier conversion likelihood, high-priority skill-gap audit, and downloadable PDF report.',
      },
    ],
  },
]

export const TECH_GROUPS: TechGroup[] = [
  {
    label: 'AI & Python Engineering',
    items: ['Python', 'FastAPI', 'LLM Workflows', 'ATS & NLP Scoring'],
  },
  {
    label: 'Full-Stack Web',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    label: 'Shipping & Auth',
    items: ['Dual-Role Auth', 'PDF Generation', 'Vercel', 'GitHub'],
  },
]

export const SCOPE_TIERS: ScopeTier[] = [
  {
    id: 'quick-fix',
    name: 'Quick Fix',
    tag: 'Fast Turnaround',
    summary:
      'Targeted bug fixes, UI polish, API endpoint patches, or prompt tuning on an existing app.',
    deliverables: [
      'Root-cause fix in React, Next.js, or Python',
      'Clean diff / PR ready to merge',
      'Verified responsive & error-free build',
    ],
  },
  {
    id: 'role-based-portal',
    name: 'Role-Based Portal',
    tag: 'Most Requested',
    summary:
      'Multi-role dashboard for admins, staff, and clients with auth, CRUD flows, and PDF exports.',
    deliverables: [
      'Dual-role auth (Email / PIN / RBAC)',
      'Clean CRUD modules & receipt/PDF generation',
      'Live staging link + deployment handoff',
    ],
    featured: true,
  },
  {
    id: 'full-mvp-sprint',
    name: 'Full MVP Sprint',
    tag: 'End-to-End Launch',
    summary:
      'Complete AI/LLM or full-stack web product taken from rough brief to a live, testable v1.',
    deliverables: [
      'AI/Python backend + responsive frontend UI',
      'Analytics, scoring, or workflow automation',
      'Production deploy, env setup & repo handoff',
    ],
  },
]

export const INQUIRY_SCOPES = [
  'AI / LLM MVP',
  'Full-Stack SaaS Web App',
  'Python Automation / API',
] as const

export const INQUIRY_TIMELINES = ['3-5 days', '1-2 weeks', 'Flexible'] as const
