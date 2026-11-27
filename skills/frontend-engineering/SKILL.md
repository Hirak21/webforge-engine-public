---
name: frontend-engineering
description: Production React/Next/Vite/Tailwind component architecture, mobile-first ergonomics, and accessibility standards for WebForge Stage 3.
---

# Skill: Production Frontend Engineering

Use this skill when building UI code in **Stage 3**.

## 1. Design Token Integration
- Define all tokens from `.webforge/03-design-contract.md` in a single source of truth (`src/styles/tokens.css` or Tailwind v4 `@theme` block).
- Reference semantic tokens (`var(--bg-canvas)`, `var(--text-primary)`, `var(--accent)`) instead of scattering arbitrary hex codes across components.

## 2. Mobile-First & Native-Feeling Web Ergonomics
- **Viewport Height:** Use `min-h-dvh` (not `100vh`) for full-screen heroes so mobile browser address bars never clip CTAs.
- **Zero Overflow:** Audit long words, tables, horizontal carousels, and absolute decorations so `document.documentElement.scrollWidth <= document.documentElement.clientWidth` at `390px` width.
- **Touch Targets:** Every clickable button, link, nav item, and toggle must be at least `44x44px` (via padding or min dimensions).
- **Inputs on iOS/Android:** Keep `<input>`, `<textarea>`, and `<select>` font size `>= 16px` on mobile to prevent involuntary iOS viewport zoom.
- **Sticky Hover Guard:** Scope aggressive hover transforms inside `@media (hover: hover)` so touch taps don't leave buttons stuck in hover state.
- **Safe Areas:** Respect `env(safe-area-inset-bottom)` on fixed mobile bottom bars or sticky CTA strips.

## 3. Clean Component Structure
```text
src/
├── styles/          # tokens.css, globals.css
├── components/
│   ├── ui/          # Primitives: Button, Container, Badge, SectionHeader
│   ├── layout/      # Navbar, MobileDrawer, Footer
│   └── sections/    # Hero, Showcase, Proof, Pricing, FAQ, ContactCTA
├── data/            # Structured copy, navigation links, FAQ items, JSON-LD objects
└── lib/             # Utilities, validators, API helpers
```

## 4. Accessibility Non-Negotiables
- Exactly **one `<h1>`** per page; never skip heading levels (`h1` -> `h2` -> `h3`).
- Use `<button type="button">` for actions and `<a href="...">` for navigation. Never attach `onClick` to a `<div>` for interactive controls.
- Every icon-only button requires an explicit `aria-label`.
- Mobile navigation drawers must close on `Escape`, close on route/anchor click, and lock body scroll cleanly without shifting layout.
- All interactive elements need a clearly visible `:focus-visible` outline.

## 5. Image & Media Discipline
- Provide explicit `width` and `height` (or CSS `aspect-ratio`) on every image/media container to eliminate CLS.
- Hero LCP image: `loading="eager"` and `fetchPriority="high"`.
- Below-the-fold images: `loading="lazy"` and `decoding="async"`.
- Never rely on external hotlinked URLs that might 403/404. Use local assets, crisp bespoke inline SVGs, or interactive coded product mockups (which look sharper and load faster than blurry screenshots).
