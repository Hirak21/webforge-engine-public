---
name: creative-direction
description: Art direction, typography, color systems, layout geometry, and strict anti-slop guardrails for WebForge Stage 2.
---

# Skill: Creative Direction & Anti-Slop System

Use this skill during **Stage 2** to produce `.webforge/03-design-contract.md`.

## 1. Establish an Unmistakable Visual Thesis
Every site needs a clear creative point of view in 2 sentences. Examples:
- *Precision Editorial Brutalism:* Warm bone paper canvas, ink-black typography, razor-sharp 1px architectural hairlines, generous negative space, and one surgical vermilion accent.
- *Obsidian Industrial Tech:* Deep matte charcoal surfaces (`#0B0C0E`), crisp off-white display type, subtle monochrome grid structure, subtle glassmorphic instrumentation panels, zero neon clutter.
- *Warm Architectural Hospitality:* Sunlit limestone tones, refined serif headlines paired with clean geometric sans body, tactile photography framing, calm rhythm.

## 2. The Anti-Slop Banlist (Hard Rules)
Unless the user explicitly requests otherwise, **NEVER** ship any of the following:
- Generic purple/indigo-to-cyan SaaS hero gradients (`from-indigo-500 via-purple-500 to-pink-500`).
- Floating neon glass blobs or glowing orb backgrounds behind text.
- Default `Inter` + `Roboto` monochrome SaaS card grids where every section is a centered H2 + 3 identical rounded-xl icon cards.
- Decorative "AI sparkle" emojis or generic Lucide icons blown up to 48px inside pastel circles as a substitute for real UI previews or photography.
- Cramped walls of text without generous negative space (aim for 35–45% open breathing room).
- Fake animated counters or fake 5-star testimonials from "Sarah J., CEO at TechCorp".
- Gratuitous 3D spinning cubes/spheres that obscure copy and melt mobile batteries.

## 3. Typography Rules
- **Display Font:** Expressive character (e.g., *Syne*, *Space Grotesk*, *Instrument Serif*, *Clash Display*, *Fraunces*, *Plus Jakarta Sans*, *Bricolage Grotesque*).
- **Body Font:** High-legibility workhorse (e.g., *DM Sans*, *IBM Plex Sans*, *Manrope*, *Geist*, *Inter* only when paired with a distinctive display face).
- **Mono / Metadata Font:** *JetBrains Mono* or *IBM Plex Mono* for technical labels, indices (`01 / 04`), metrics, and pricing tables.
- **Scale & Hierarchy:** Use fluid `clamp()` sizing. Hero `h1` must clearly dominate (`>= 2.5x` body size on desktop) with tight tracking (`-0.02em` to `-0.04em`) and tight leading (`1.0` to `1.12`). Body line-height `1.55–1.65`, measure capped at `60–72ch`.

## 4. Color & Contrast Discipline
Use the **60 / 30 / 10 rule**:
- **60% Canvas:** Dominant background surface.
- **30% Structural Surface & Ink:** Secondary panels, borders, primary typography.
- **10% Accent:** Reserved strictly for primary CTAs, active states, and focal highlights.
- **Contrast Gate:** Every text/background pair MUST meet **WCAG 2.1 AA** (`>= 4.5:1` normal text, `>= 3.0:1` large text >= 24px / bold >= 19px and interactive borders). Document the pairs explicitly in `03-design-contract.md`.

## 5. Layout Rhythm & Asymmetry
- Vary section cadence so no two adjacent sections share the exact same layout structure (e.g., Asymmetric Hero -> Full-bleed Marquee/Metrics Strip -> Editorial 2-Column Split -> Interactive Showcase -> Structured Grid -> High-Contrast CTA Footer).
- Anchor layouts to a visible or implied 12-column grid on desktop (`max-width: 1280px` or `1360px`) with clean 4-column mobile reflow.
- Prefer crisp hairline dividers (`1px solid var(--border-subtle)`) and tonal surface shifts over heavy muddy drop shadows.

## 6. Cultural & Domain Authenticity
When designing for regional or heritage-linked brands (e.g., local hospitality, craft studios, or heritage institutions), translate motifs subtly through geometry, proportion, palette, and restrained custom SVG hairlines — never drop cheesy clipart onto modern UI.
