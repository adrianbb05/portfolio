---
name: adrian-os
description: Plan, build, research, localize, review, or release the ADRIAN.OS personal portfolio in this repository. Use for portfolio product requests; skip unrelated repository maintenance.
---

# ADRIAN.OS workflow

Use [the implementation plan](../../docs/implementation-plan.md) for scope, phase order, routes, and completion checks. Use [the evidence ledger](../../docs/content-evidence.md) before making factual public claims. Update both when a decision or verified fact changes.

## Route each request

| Request concerns | Read and apply |
| --- | --- |
| Product scope, priorities, or architecture | Plan: product rules, architecture, phases |
| Visual design or UI components | Plan: design system, experience, accessibility |
| Page or feature implementation | Plan: route map, phase containing the feature, acceptance checks |
| Biography, experience, projects, GitHub activity, or case studies | Evidence ledger first; then plan: content and project phases |
| Translation or language routing | Plan: localization and content rules |
| Performance, testing, or deployment | Plan: quality gates and release phase |

## Decisions that matter

- Inspect the relevant installed Next.js 16 guide in `node_modules/next/dist/docs/` before changing Next.js code. Check current package versions and documentation before adding a library.
- Keep most content and page rendering on the server. Add client components only for actual interaction or browser-only APIs. Lazy-load Three.js and supply a static fallback for mobile, reduced motion, and failed WebGL initialization.
- Start with typed, structured content files. Add an API, database, or live GitHub dependency only when a feature needs it and a fallback is defined.
- Apply the supplied graphite, lime, and typography tokens consistently. Favor legibility, keyboard support, and clear navigation over visual effects.
- Use `en`, `de`, and `es` locale routes. Translate navigation, UI, metadata, and published case studies together; do not silently mix languages or publish machine-generated personal claims without review.
- For each project, label its project type and cite the source of its product facts. State Adrián's role only when verified. A 404, inaccessible repository, or unavailable website is an unknown, not a basis for invention.
- Scope work to the user's prompt. The plan is a roadmap, not blanket authorization to implement every phase or publish the site.
