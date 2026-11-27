---
name: discovery-strategy
description: Business discovery, conversion architecture, and rule-based technology stack selection for WebForge Stage 1.
---

# Skill: Discovery, Strategy & Stack Intelligence

Use this skill during **Stage 1** to produce `.webforge/01-brief.md` and `.webforge/02-architecture.md`.

## 1. Business & Conversion Extraction
Before picking a single library, answer these 5 questions cleanly in `01-brief.md`:
1. **Business Outcome:** What single action makes this website financially or strategically successful? (e.g., book a demo, WhatsApp inquiry, trial signup, waitlist join)
2. **Ideal Customer Profile (ICP):** Who visits this site, what device are they on (often mobile in India/local SMBs), and what skepticism do they arrive with?
3. **Proof Architecture:** What concrete evidence builds immediate trust? (live product walkthroughs, real client results, metrics, clear pricing, local presence)
4. **Information Hierarchy:** Order sections by buyer decision flow:
   - *Hero:* Sharp value proposition + concrete proof + primary CTA (above the fold)
   - *Problem / Tension:* Name the exact operational pain without buzzwords
   - *Product / Craft Showcase:* Visual, concrete demonstration of how it works
   - *Credibility / Proof:* Real numbers, case studies, or deployment evidence
   - *Objection Handling / FAQ:* Direct answers to buyer hesitations
   - *Final Conversion Section:* High-contrast, frictionless CTA
5. **Real Copy Inventory:** Draft concise, sharp, domain-authentic copy now. Ban corporate filler ("revolutionize", "seamless synergy", "unleash the power of").

## 2. Technology Stack Selection Matrix
Choose the **simplest stack that fulfills the architectural need** — never over-engineer.

| Project Profile | Recommended Stack | When to Choose |
| :--- | :--- | :--- |
| **Studio / Agency / Local Business / High-Speed Landing Page** | **Vite + React + TypeScript + Tailwind CSS** (or **Astro + Tailwind**) | Fast delivery, ultra-small JS bundle, minimal server overhead, static/edge hosting (Vercel/Cloudflare/GitHub Pages). |
| **Multi-Page SaaS / Blog / Programmatic SEO / Dynamic SSR** | **Next.js (App Router) + TypeScript + Tailwind CSS** | Needs SSR/SSG per route, dynamic OG images, server actions/API routes, or multi-route SEO scale. |
| **Form / Lead Capture Backend** | **Serverless API Route / Node.js / Express / Cloudflare Worker / Webhook** | Match hosting target. Include validation + honeypot + fallback contact link (WhatsApp/mailto). |
| **Interactive Product Data / Auth / Dashboard** | **Node.js / FastAPI + PostgreSQL or MongoDB** | Only when persistent multi-user state is explicitly required. |
| **Motion** | **CSS Transitions + IntersectionObserver** (Default) -> **Framer Motion or GSAP** (Editorial/Complex Choreographed) | Never install GSAP + Framer Motion together. Pick one if CSS isn't enough. |
| **3D / WebGL** | **Three.js / React Three Fiber** (Strictly Opt-In) | ONLY when spatial product inspection or interactive storytelling genuinely increases comprehension or brand authority, AND mobile fallback is budgeted. |

## 3. Performance Budget (Record in `02-architecture.md`)
- First-load JS (gzipped): `< 150 KB` for marketing sites, `< 250 KB` for interactive/3D sites.
- LCP target: `< 2.5s` on simulated 4G mobile.
- Zero layout shift (`CLS < 0.1`): explicit image dimensions and `font-display: swap`.
