# Adrián Batista Beringer implementation plan

Status: planning baseline · 2026-11-29. This is a build plan, not finished portfolio copy. The supplied brief stops during the Experience module, so later experience details and any unspecified modules need Adrián's input before publication.

Implementation update · 2026-11-29: The portfolio now uses one continuous page per language. Internal navigation targets anchored sections; project cards jump to their case studies. The shell includes reduced-motion-aware reveal animations. Content remains a draft for Adrián’s review. Indexing stays disabled until publication approval. Browser visual QA remains outstanding.

SEO update · 2026-11-30: The locale pages now allow indexing and include localized sharing metadata. Canonical URLs, language alternates, and sitemap entries use `SITE_URL` or Vercel's production URL when available. This prepares the code for search audits; publication and content review still require Adrián's approval.

Name-search update · 2026-12-01: The locale homepages use Adrián's full name in the visible primary heading and localized page titles. The root URL permanently redirects to `/en`; person structured data lists the approved short name, unaccented search variants, GitHub, and LinkedIn. The sitemap includes an English `x-default` alternate. Configure the final public domain and verify indexing through Search Console after deployment.

Structure update · 2026-11-30: Legacy multi-page redirect routes were removed. Each localized page is composed from section components; Technologies has separate carousel and card components. Only the three locale home routes remain.

GitHub update · 2026-12-03: Add a localized GitHub section after Technologies with public profile counts and five recent public authored commits. Fetch server-side with hourly revalidation and show a direct profile link when GitHub is unavailable. The counts are a snapshot of GitHub's public API, not a measure of total professional work.

GitHub history update · 2026-12-03: Show searchable public authored commit count, created pull request count, and merged pull requests authored by Adrián. These GitHub search totals have no date filter; commit search covers default branches only. Public access, search indexing, and query completeness also limit the totals. Omit a total when GitHub reports incomplete results or an error. Do not equate merged PRs with every merge commit or with PRs merged by Adrián as a maintainer.

GitHub visual update · 2026-12-03: Present the commit total as a large animated number, compare pull request counts with data-scaled bars, display profile counts in a quiet strip, and show recent commits on a timeline. Animate once in view, respect reduced motion, keep final numbers in server-rendered HTML, and retain the public-data scope note.

Identity update · 2026-11-30: The initial abstract hub and WebGL sculpture were superseded by the lambda logo direction below.

Brand update · 2026-11-30: Adrián selected **Adrián Batista Beringer** as the public name and rejected the operating-system presentation. The header, footer, and metadata use his name; the terminal is removed from the live layout. Retain the graphite/lime palette and the engineering/product identity without OS language or controls.

Logo update · 2026-11-30: Adrián chose **Adrián Batista** for the compact logo. Use the Java lambda expression lockup in the header, the lambda symbol lockup in the footer, and the lambda symbol for the small icon and static identity fallback. Keep his full name in the page copy, metadata, and copyright.

Motion update · 2026-11-30: Replace the WebGL hero sculpture with a flat lambda logo that draws in once and stays static for reduced-motion visitors. Explain the mark in the hero as a path from problem to code to a product people use, localized in EN/DE/ES. Remove the extra identity visual from Technologies. Its carousels scroll automatically, pause only for horizontal scrolling or dragging, and resume after interaction; reduced-motion visitors get a stationary, manually scrollable list.

Lambda story update · 2026-12-12: Explain the mark through Adrián's confirmed Java experience and a short static problem → code → useful product sequence in a section after the hero, localized in EN/DE/ES. Keep the hero's initial view focused on the introduction and mark.

Sequence refinement · 2026-12-12: Show the problem → code → useful product sequence only in the section after the hero. The hero visual contains the mark alone, and the story paragraph explains the symbol without repeating the three steps.

Outcome wording update · 2026-12-12: Use “Practical solution” / “Praktische Lösung” / “Solución práctica” as the final step in the lambda story.

Portrait update · 2026-12-26: Show Adrián's portrait in About as a grid of clearly separate dots, not a photorealistic halftone, in the foreground color with a lime outline. `public/portrait/adrian-dots.svg` is both the static image and the particle data. The dots assemble once when the section scrolls into view and scatter away from a mouse pointer or finger and spring back. A one-finger drag that starts on the portrait moves the dots instead of scrolling the page. Reduced-motion visitors and visitors without JavaScript get the static SVG. The lambda remains the only hero visual.

Content update · 2026-11-29: Adrián supplied his birth date, 23 March 2005, for the About section. Age is calculated from that date in the browser. The Experience timeline uses the month and year dates from his approved profile; details without evidence remain omitted.

Stack update · 2026-11-30: Adrián confirmed GitHub for ErasmusCompass and ApplAI and GitLab for job experience. The professional stack remains unassigned to an individual employer or role.

## 1. Product rules

**Purpose.** Present Adrián Batista Beringer as a software developer and Business Information Systems student who connects engineering, business, and product thinking. The portfolio should remain useful to recruiters on desktop and mobile.

**Primary audiences.** Recruiters and hiring managers; engineering and product teams; potential collaborators. Their main tasks are to understand Adrián quickly, examine credible work, see his role in team projects, and contact him.

**Content standard.** The [evidence ledger](content-evidence.md) is the source of truth for factual copy. Never turn a proposed component into an invented claim. Label team work, distinguish product facts from personal contributions, and omit unverified dates, metrics, technologies, results, and availability.

**Experience standard.** Make core information accessible without 3D, animations, JavaScript-heavy effects, or recruiter mode. The visual identity supports the content; it does not obscure it.

## 2. Scope and page flow

`/en`, `/de`, and `/es` each render the same one-page sequence with localized copy:

| Anchor | Visitor task |
| --- | --- |
| `#top` | Understand Adrián’s identity and reach the work quickly |
| `#about` | Read the concise profile and approved language information |
| `#experience` | Review career and education chronology |
| `#projects` | Compare ErasmusCompass and ApplAI |
| `#erasmuscompass`, `#applai` | Read each project’s problem, product, Adrián’s role, and stack where known |
| `#stack` | See technologies in project context |
| `#github` | Inspect recent public commits and profile counts |
| `#contact` | Contact Adrián through approved links |

The header and internal CTAs scroll to page positions. Language switching keeps the current anchor.

## 3. Architecture

The repository uses Next.js 16.4.6 App Router, React 19.3, TypeScript, and Tailwind 4. Read the installed `node_modules/next/dist/docs/` guides for Next.js changes. The implementation keeps content server-rendered and limits client components to the language switcher, active section navigation, and reveal behavior.

The page is composed in `app/[locale]/page.tsx` from `components/sections/`. The Technologies section uses components in `components/technologies/`; reusable navigation, project cards, contact, identity, and animation components also live in `components/`. Locale copy and project records are in `lib/content.ts`. Structured content remains the default; a database or live API is unnecessary for the current visitor experience.

- Keep GitHub data optional. If live activity is added, fetch server-side with caching and a static fallback; never make the home page depend on the GitHub API being available. Avoid meaningless vanity counts.
- Do not introduce a database, auth system, analytics, or contact backend without a specific product requirement.

## 4. Design system and interaction

| Token | Value | Intended use |
| --- | --- | --- |
| Background | `#101317` | Main canvas |
| Surface | `#191F24` | Cards and panels |
| Accent | `#B6F36A` | Focused highlights and primary interactions |
| Foreground | `#E9EDF0` | Primary text |
| Muted | `#89939C` | Secondary text |
| Border | `#303941` | Quiet dividers |

Use Space Grotesk for headings, Inter for body/interface, and JetBrains Mono for technical labels. Define semantic CSS variables for color, type, spacing, radius, shadows, and motion duration before building page variants. Check actual text and interactive contrast; adjust usage where the initial palette fails.

Create a small design prototype for the desktop and mobile home page, then use its decisions across the site. Establish a readable editorial hierarchy, restrained bento cards, and a clear primary CTA. Hover, focus, loading, and empty states should be intentional. Avoid generic neon, glass-heavy panels, and motion that competes with reading.

**Logo motion.** Draw the lambda mark once in the hero. Keep the same mark visible without animation for reduced-motion visitors. Technology carousels pause during visitor scrolling and resume after a short delay.

**Other interactions.** Section links and project cards should scroll to meaningful positions on the page. Reveal and identity animations should respect reduced motion. Avoid fabricated availability indicators.

## 5. Delivery phases

Each phase ends with the stated reviewable artifact and checks. A phase can be split into smaller prompts without changing its acceptance criteria.

### Phase 0 — Evidence and product decisions

**Tasks:** inspect the selected project sources; inspect ErasmusCompass flows and approved assets; request a safe ApplAI README/export or PR list to corroborate Adrián's account; clarify encoway duties by role and project, verify further project details, collect approved personal details and translation preferences. The profile PDF supplies chronology, and Adrián has approved the working-student, apprenticeship, internship, and hospitality roles, contact details, and self-reported languages. ErasmusCompass and ApplAI are the selected featured projects. Record claims and sources in the evidence ledger. Decide which facts can ship in v1.

**Deliverable:** approved content inventory, source links, redacted media list, and outstanding questions. **Gate:** no detailed career entry or personal contribution is published without evidence or Adrián's confirmation. ApplAI's source repository currently returns 404 without authentication, so its technical account is attributed to Adrián until it can be corroborated; do not present the 10-PR count as independently verified.

### Phase 1 — Foundation and visual system

**Tasks:** install only required dependencies; establish locale routing, design tokens, fonts, layout shell, responsive navigation, footer, metadata defaults, basic UI primitives, content types, and static media conventions. Replace starter branding.

**Deliverable:** functional three-locale shell with a polished static home layout. **Gate:** navigation and locale switching work on mobile and keyboard; pages retain meaningful content if optional effects fail; lint, typecheck, and production build pass.

### Phase 2 — Core portfolio pages

**Tasks:** build and refine the Overview, About, Experience, Projects, Stack, and Contact sections on one localized page. Keep reusable project cards, case-study blocks, timeline entries, and contact components. Render only verified records and omit unavailable details.

**Deliverable:** a continuous path from introduction to project evidence and contact. **Gate:** ApplAI and ErasmusCompass have distinct cards and anchored case-study sections; each separates product facts, team context, and Adrián's verified role. Internal links target real sections, and external links resolve.

### Phase 3 — Signature experience

**Tasks:** refine active section navigation, reveal animations, and the logo motion. Consider GitHub activity only if it improves the experience and meets performance and content checks. Recharts is optional and only useful for meaningful verified data.

**Deliverable:** a clear design that improves exploration without hiding core content. **Gate:** reduced-motion mode works, keyboard and touch paths are complete, and optional effects or third-party failures do not remove essential information.

### Phase 4 — Localization, quality, and release

**Tasks:** complete reviewed EN/DE/ES copy and metadata; add locale-aware `lang`, canonical and alternate URLs, Open Graph images, sitemap, and robots rules; check responsive layouts, accessibility, bundle weight, image loading, and form behavior if a form exists. Deploy to a preview and review real devices before production.

**Deliverable:** Vercel-compatible release candidate. **Gate:** all locales have complete sections and anchor navigation; no broken redirects or unverified claims; lint, typecheck, build, accessibility review, and manual mobile/desktop journeys pass. Publish only after Adrián approves content and public destinations.

## 6. Component and feature priorities

| Priority | Components/features | Reason |
| --- | --- | --- |
| Required for v1 | Anchor navigation, LanguageSwitcher, hero, SectionHeading, ProjectCard/Grid, anchored case studies, Experience timeline, Contact, footer | Supports core audience tasks |
| Build when used | Button, Card, Badge, Sheet, Tabs, Tooltip, Accordion, Separator, Skeleton, Avatar, Progress, Input/Textarea/Select | Avoids unused shadcn/ui boilerplate |
| Enhanced experience | Active section navigation, reduced-motion-aware reveals, hero logo motion | Adds product identity after core content works |
| Conditional | GitHubActivity, Recharts, contact form | Requires clear user value, verified content, or operational need |

## 7. Quality gates and verification

- **Content:** compare each biographical, career, and project statement to the evidence ledger; validate team versus individual wording and source/asset permissions.
- **Function:** test every locale, anchor navigation, language switching that preserves the section, project links, and technology carousel pause/resume behavior.
- **Accessibility:** semantic headings and landmarks; visible focus; keyboard-operable menus and controls; sufficient contrast; useful alt text; screen-reader labels; reduced-motion handling.
- **Performance:** server-render main content; avoid heavy client code for decorative effects; optimize images/fonts; check mobile loading and interaction responsiveness on a production build.
- **Release:** run `npm run lint`, TypeScript validation (`npx tsc --noEmit`), and `npm run build`; fix concrete failures. Inspect a preview deployment before making it public.

## 8. Remaining work

1. Review EN/DE/ES copy with Adrián and confirm any project details still missing from the evidence ledger.
2. Complete browser QA on desktop and mobile when local preview access is available, including anchor offsets, language switching, logo motion, and reduced motion.
3. Add release metadata and enable indexing only after content and destination approval.
4. Verify the GitHub section against a live API response in preview, including its unavailable state and mobile layout.
