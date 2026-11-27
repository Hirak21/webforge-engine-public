---
name: motion-and-3d
description: Performance-gated animation (CSS, Framer Motion, GSAP) and conditional WebGL/Three.js engineering rules.
---

# Skill: Performance-Gated Motion & 3D Engineering

Load this skill **ONLY** when motion choreography or 3D/WebGL is explicitly approved in `.webforge/02-architecture.md` and `.webforge/03-design-contract.md`.

## 1. Motion Philosophy
Motion must clarify spatial hierarchy, provide tactile feedback, or guide focus — never delay user interaction.
- **Duration Budget:** Micro-interactions `120–200ms`; section reveals `350–600ms`; page transitions `<= 400ms`.
- **Easing:** Prefer smooth deceleration (`cubic-bezier(0.22, 1, 0.36, 1)`) over bouncy cartoon springs for B2B/luxury/editorial work.
- **GPU-Only Properties:** Animate ONLY `transform` and `opacity` (and occasionally `clip-path`). Never animate `width`, `height`, `top`, `left`, or `margin`.
- **Reduced Motion:** Wrap all non-essential motion in `@media (prefers-reduced-motion: reduce)` or Framer Motion's `useReducedMotion()` so content renders immediately and statically when requested.

## 2. Library Selection Rules
- **Tier 1 (Default):** Pure CSS transitions + lightweight `IntersectionObserver` reveal hook (0 KB library overhead).
- **Tier 2 (UI Choreography / Shared Layout):** `framer-motion` (use `LazyMotion` + `domAnimation` to cut bundle weight).
- **Tier 3 (Scroll-Pinned Editorial Storytelling):** `gsap` + `ScrollTrigger` (always clean up timelines inside `gsap.context()` on React unmount).
- Never install both GSAP and Framer Motion in the same project.

## 3. Strict 3D / WebGL Rules (Three.js / React Three Fiber)
Before mounting a `<Canvas>`:
1. **Dynamic Import:** Lazy-load the 3D scene (`React.lazy` / `next/dynamic({ ssr: false })`) so it NEVER blocks First Contentful Paint or LCP.
2. **DPR Cap:** Cap pixel ratio (`dpr={[1, 1.5]}`) to prevent thermal throttling on high-DPI mobile screens.
3. **Pause Off-Screen:** Use `frameloop="demand"` or pause rendering when the canvas leaves the viewport via `IntersectionObserver`.
4. **Hardware / Reduced-Motion Fallback:** Detect `prefers-reduced-motion` and WebGL context failure (`ErrorBoundary`), rendering a crisp high-craft static graphic or SVG fallback instead of a black box or crash.
5. **Memory Cleanup:** Dispose geometries, materials, and textures on unmount.
