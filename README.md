# WebForge Engine

**Autonomous Web Engineering & Creative Direction Harness for AI Coding Agents**

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)
[![Agents: OpenCode | Claude Code | Codex | Hermes](https://img.shields.io/badge/Agents-OpenCode%20%7C%20Claude%20Code%20%7C%20Codex%20%7C%20Hermes-111111.svg)](#compatibility)
[![QA Gate: Playwright](https://img.shields.io/badge/QA%20Gate-Playwright%20Chromium-0f766e.svg)](#deterministic-qa-gate)

WebForge replaces chaotic "chat-box vibe coding" with a **file-backed engineering pipeline**. Instead of letting an LLM jump straight into generic Tailwind templates and hallucinate *"tested on mobile, looks great!"*, WebForge enforces strategy, explicit visual design contracts, technical SEO, and a deterministic Playwright browser audit before anything can be declared complete.

---

## System Architecture

WebForge runs as a **5-stage file-backed state machine** inside `.webforge/`, isolating permissions across **5 specialist agents** backed by **6 reusable engineering skills**.

```mermaid
flowchart TD
    U[User Brief / Prompt] --> S1

    subgraph STATE[File-Backed State Machine .webforge/]
        direction TB
        F1[01-brief.md & 02-architecture.md]
        F2[03-design-contract.md & tokens.css]
        F3[src/ + API + Technical SEO]
        F4[05-qa-report.json + Screenshots]
        F5[HANDOFF.md]
    end

    subgraph PIPELINE[WebForge 5-Stage Execution Pipeline]
        S1["Stage 1: @orchestrator<br/>Discovery, Conversion & Stack Selection<br/><i>Skill: discovery-strategy</i>"]
        S2["Stage 2: @art-director (No Shell)<br/>Typography, WCAG Tokens & Anti-Slop Banlist<br/><i>Skill: creative-direction</i>"]
        S3A["Stage 3a: @frontend-builder<br/>Mobile-First UI & Gated Motion/3D<br/><i>Skills: frontend-engineering, motion-and-3d</i>"]
        S3B["Stage 3b: @fullstack-seo<br/>Forms, APIs, JSON-LD, Sitemap & OG<br/><i>Skill: technical-seo</i>"]
        S4["Stage 4: @qa-gatekeeper (Read-Only)<br/>npm run build + scripts/verify-site.mjs<br/><i>Skill: qa-verification</i>"]
        G{{"Playwright QA Gate<br/>PASS?"}}
        S5["Stage 5: @orchestrator<br/>Verified Release Handoff"]
    end

    S1 -->|Gate 1| F1 --> S2
    S2 -->|Gate 2| F2 --> S3A & S3B
    S3A & S3B --> F3 --> S4
    S4 --> F4 --> G
    G -- "FAIL (Max 3 Fix Loops)" --> S3A
    G -- "FAIL (SEO / Form Defects)" --> S3B
    G -- "PASS (Exit 0)" --> S5 --> F5
```

---

## Why WebForge Exists

Most AI website workflows fail for three structural reasons:
1. **Context Rot:** Passing a build across 9 overlapping personas in chat memory produces conflicting CSS and bloated tokens. WebForge uses **5 sharp specialists** synchronized through disk files inside `.webforge/`.
2. **Design Drift & AI Slop:** Without a locked visual contract, models default to generic purple-blue gradients and cookie-cutter 3-card icon grids. `@art-director` locks exact typography, WCAG-verified tokens, layout cadence, and an explicit Anti-Slop Banlist before UI code begins.
3. **Hallucinated QA:** Roleplaying a "QA Engineer" does not prove a site works. `@qa-gatekeeper` has **read-only permissions on source code** and must execute `scripts/verify-site.mjs` against a real production preview server.

---

## Specialist Agents & Permission Isolation

| Agent | Role & Scope | Permissions (`opencode.json`) | Primary Deliverable |
| :--- | :--- | :--- | :--- |
| **`orchestrator`** | Chief Architect, stack selection, phase gating, release sign-off | `read`, `write`, `edit`, `bash` | `.webforge/01-brief.md`, `02-architecture.md`, `HANDOFF.md` |
| **`art-director`** | Brand identity, typography, WCAG color tokens, layout rhythm, anti-slop rules | `read`, `write`, `edit` *(no `bash`)* | `.webforge/03-design-contract.md`, `tokens.css` |
| **`frontend-builder`** | Production React/Next/Astro/Vite UI, mobile-first ergonomics, gated motion/3D | `read`, `write`, `edit`, `bash` | Application UI (`src/`) |
| **`fullstack-seo`** | Forms, APIs, validation, Open Graph, JSON-LD schema, `sitemap.xml`, `robots.txt` | `read`, `write`, `edit`, `bash` | Backend routes + SEO layer |
| **`qa-gatekeeper`** | Adversarial verification via Playwright + desktop/mobile screenshot audit | `read`, `bash` *(no `write`/`edit`)* | `.webforge/05-qa-report.json` + screenshots |

---

## Deterministic QA Gate

`scripts/verify-site.mjs` launches headless Chromium via Playwright across both **desktop (`1440x900`)** and **mobile (`390x844`)** viewports for every specified route, saving full-page screenshots and `.webforge/05-qa-report.json`.

A build automatically exits **`1` (`FAIL`)** if any route exhibits:
* Console errors (`console.error`) or uncaught runtime exceptions (`pageerror`)
* Failed network responses (`HTTP >= 400`)
* Horizontal viewport overflow (`scrollWidth > clientWidth`)
* Broken images (`naturalWidth === 0`) or missing `alt` attributes
* Missing `<title>`, `<meta name="description">`, `<main>` landmark, or `h1Count !== 1`
* Missing or syntactically invalid JSON-LD (`application/ld+json`)
* Leftover placeholder copy (`Lorem ipsum`, `Coming Soon`, `John Doe`, `example.com`)
* Dead anchor links (`href="#"`, `href=""`) or unlabeled interactive buttons

---

## Compatibility

WebForge is built **OpenCode-first** and works portably across modern coding agents:
* **OpenCode:** Native `opencode.json` + `.opencode/agents/*.md`
* **Claude Code:** Root `CLAUDE.md` pointing to `AGENTS.md` + `skills/*/SKILL.md`
* **Codex & Hermes Agent:** Standard `AGENTS.md` constitution + modular `SKILL.md` playbooks

---

## Quick Start

### 1. Clone & Install Playwright (One-Time)
```bash
git clone https://github.com/<your-username>/webforge-engine.git
cd webforge-engine
npm install
npx playwright install chromium
```

### 2. Initialize WebForge Inside Any Target Project
From your target website repository (or a fresh folder):
```bash
bash /path/to/webforge-engine/scripts/init-webforge.sh .
```
This installs `AGENTS.md`, `CLAUDE.md`, `opencode.json`, `.opencode/`, `skills/`, `scripts/verify-site.mjs`, and scaffolds `.webforge/` templates without overwriting existing files.

### 3. Add Your Brief & Run the Pipeline
Fill in `.webforge/01-brief.md` (or copy a starter brief from `examples/`), launch OpenCode / Claude Code / Codex in your project directory, and instruct `@orchestrator`:

```text
Read .webforge/01-brief.md and run the full WebForge pipeline from Stage 1 to Stage 5.
Do not write UI code until 02-architecture.md and 03-design-contract.md are complete.
Do not declare completion until scripts/verify-site.mjs exits PASS.
```

### 4. Run the Quality Gate Manually
Start your built production preview server and execute:
```bash
node scripts/verify-site.mjs --url http://localhost:4173 --routes /
```
Multi-route example:
```bash
node scripts/verify-site.mjs --url http://localhost:3000 --routes /,/pricing,/contact
```

---

## Repository Structure

```text
webforge/
├── AGENTS.md                           # Universal operating constitution
├── CLAUDE.md                           # Claude Code entry point
├── LICENSE                             # MIT License
├── opencode.json                       # Agent definitions & tool isolation
├── package.json                        # Playwright QA gate runner config
├── .opencode/
│   └── agents/                         # 5 isolated specialist agent prompts
├── skills/                             # 6 portable engineering playbooks
│   ├── discovery-strategy/SKILL.md
│   ├── creative-direction/SKILL.md
│   ├── frontend-engineering/SKILL.md
│   ├── motion-and-3d/SKILL.md
│   ├── technical-seo/SKILL.md
│   └── qa-verification/SKILL.md
├── scripts/
│   ├── init-webforge.sh                # Installs WebForge into any repo
│   └── verify-site.mjs                 # Deterministic Playwright QA gate
├── templates/                          # .webforge/ state machine templates
└── examples/                           # Ready-to-run reference project briefs
```

---

## Contributing

Improvements to the deterministic QA checks (`scripts/verify-site.mjs`), accessibility gates, and reusable `skills/*/SKILL.md` playbooks are welcome. Open an issue or submit a pull request with concrete examples of defects prevented.

---

## License

Licensed under the [MIT License](LICENSE).
# webforge-engine
# webforge-engine
