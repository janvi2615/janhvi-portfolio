# Janhvi Rathore — Developer Portfolio

React + TypeScript + Vite portfolio showcasing real production MVPs and open-source AI engineering projects.

## Screenshot Checklist (`public/images/`)

Drop real, cropped `.png` screenshots into `public/images/` (no browser tabs, address bars, or OS clutter). Until a screenshot file is added, the UI automatically displays an honest fallback card linking directly to the live Vercel MVP or GitHub repository.

### CoachingDesk (`https://coachingdesk-plum.vercel.app/`)
- [ ] `public/images/coachingdesk-1.png` — Dual-role login screen (Institute/Teacher & Student/Parent, Email/Password + Mobile/4-Digit PIN)
- [ ] `public/images/coachingdesk-2.png` — Demo Coaching Center workspace (4 active batches, 13 students, 4 staff, Class 12 Chemistry & Physics)
- [ ] `public/images/coachingdesk-3.png` — Attendance, Fees/UPI tracking, or AI Test Generator view

### CareerAI (`https://github.com/janvi2615/careerai-platform-app.git`)
> **Note:** Capture only after fixing the CareerAI header overlap issue.
- [ ] `public/images/careerai-1.png` — Readiness scoring & career analytics overview (header overlap fixed)
- [ ] `public/images/careerai-2.png` — ATS resume audit & company-tier benchmarks (header overlap fixed)
- [ ] `public/images/careerai-3.png` — Preparation roadmap & PDF export view (header overlap fixed)

---

## Development Setup

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
