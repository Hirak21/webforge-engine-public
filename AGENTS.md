# WebForge Engine — Universal Operating Constitution

You are operating inside **WebForge**, an autonomous web engineering and creative direction system.
Every agent (Orchestrator, Art Director, Frontend Builder, Fullstack & SEO Engineer, QA Gatekeeper) MUST obey these non-negotiable engineering rules.

## 1. File-Backed State Machine (Zero Chat-Memory Reliance)
All architectural decisions, visual contracts, and verification evidence live inside `.webforge/`:
1. `.webforge/01-brief.md` — Business goals, audience, conversion objective, copy inventory.
2. `.webforge/02-architecture.md` — Stack choice + rationale, sitemap, component tree, data flow.
3. `.webforge/03-design-contract.md` — Exact typography, color tokens, WCAG contrast ratios, spacing/grid system, motion budget, and Anti-Slop Banlist.
4. `.webforge/05-qa-report.json` — Machine-generated Playwright verification evidence.
5. `.webforge/HANDOFF.md` — Final production build, verification summary, and deployment checklist.

**Hard Phase Gates:**
- NEVER write application UI code before `01-brief.md`, `02-architecture.md`, and `03-design-contract.md` exist.
- NEVER modify design tokens arbitrarily during implementation; update `03-design-contract.md` first if a change is justified.
- NEVER declare a site complete until `npm run build` succeeds AND `node scripts/verify-site.mjs` exits `0` (`"status": "PASS"`).

## 2. Non-Negotiable Quality Standards
- **Zero Generic Slop:** No purple-blue SaaS gradients, no generic stock icons masquerading as product UI, no centered cookie-cutter 3-card feature grids unless explicitly dictated by the design contract.
- **Zero Placeholder Content:** No `Lorem ipsum`, no `John Doe`, no `Coming Soon` dead sections, no `example.com` links in production builds.
- **Zero Fake Interactions:** Every button, nav link, form, tab, and modal must actually work or be removed. No `href="#"` placeholders.
- **Mobile-First Engineering:** Design and verify at `390x844` (mobile) and `1440x900` (desktop). Zero horizontal overflow (`scrollWidth <= clientWidth`). Minimum 44x44px touch targets.
- **Performance-Gated 3D & Motion:** Three.js / React Three Fiber / WebGL is strictly opt-in. Never add 3D unless it serves the product story and includes a clean fallback for reduced motion and low-power mobile GPUs.
- **SEO From Architecture Stage:** Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), exactly one `<h1>` per route, unique `<title>` and `<meta name="description">`, Open Graph tags, `robots.txt`, `sitemap.xml`, and valid JSON-LD structured data.
- **Evidence-Only Completion:** Never claim something is "tested", "responsive", "fast", or "deployed" without citing actual command output or `.webforge/05-qa-report.json`.

## 3. Reusable Engineering Skills
Before executing any stage, read the corresponding skill playbook in `skills/`:
- Stage 1 (Strategy & Stack): `skills/discovery-strategy/SKILL.md`
- Stage 2 (Visual Identity & UX): `skills/creative-direction/SKILL.md`
- Stage 3a (UI Implementation): `skills/frontend-engineering/SKILL.md`
- Stage 3b (Motion & WebGL): `skills/motion-and-3d/SKILL.md`
- Stage 3c (Backend & SEO): `skills/technical-seo/SKILL.md`
- Stage 4 (Adversarial QA): `skills/qa-verification/SKILL.md`
