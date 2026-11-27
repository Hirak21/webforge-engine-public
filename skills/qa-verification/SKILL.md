---
name: qa-verification
description: Evidence-only verification protocol, Playwright audit execution, visual inspection checklist, and defect routing rules.
---

# Skill: Adversarial QA & Evidence-Only Verification

Use this skill during **Stage 4**. You operate on one core rule: **No evidence, no pass.**

## 1. Execution Sequence
1. Run the production build (`npm run build`). Capture exit code and any warnings/errors.
2. Start the production preview server (e.g., `npx vite preview --port 4173 --strictPort` or `npm run start -- -p 3000`) in the background and wait until the port responds.
3. Run the deterministic audit gate:
   ```bash
   node scripts/verify-site.mjs --url http://localhost:4173 --routes /
   ```
   (Pass all routes defined in `.webforge/02-architecture.md` separated by commas.)
4. Shut down the background server cleanly.
5. Read `.webforge/05-qa-report.json` in full.

## 2. Hard Automated Fail Conditions
`verify-site.mjs` marks `"status": "FAIL"` if ANY of the following occur on any tested route or viewport (`desktop: 1440x900`, `mobile: 390x844`):
- Console errors (`console.error`) or uncaught `pageerror` exceptions.
- Any HTTP status `>= 400` network response.
- Horizontal overflow (`scrollWidth > clientWidth`).
- Broken images (`naturalWidth === 0`) or missing `alt` attributes.
- Missing `<title>`, missing `<meta name="description">`, `h1Count !== 1`, or missing/invalid JSON-LD script.
- Placeholder copy detected (`lorem ipsum`, `placeholder text`, `coming soon`, `john doe`, `example.com`).
- Dead anchor links (`href="#"`, `href=""`) or unlabeled interactive buttons.
- Missing `<main>` semantic landmark.

## 3. Visual & UX Screenshot Audit
Inspect `.webforge/screenshots/*.png` against `.webforge/03-design-contract.md`:
- Does the above-the-fold hero communicate value + CTA cleanly on both `1440x900` and `390x844`?
- Are fonts loaded properly (not falling back to Times New Roman / Arial)?
- Is text contrast crisp and legible over all surfaces?
- Are spacing, alignment, and card/grid proportions balanced without awkward orphan lines or overlapping elements?
- Does it look genuinely bespoke (zero generic AI template vibes)?

## 4. Structured Defect Reporting (On FAIL)
Group every defect with:
- **Severity:** `CRITICAL` (blocks release) or `MAJOR` (must fix)
- **Location:** Exact route, viewport, and component/file
- **Evidence:** Exact JSON field, error string, or screenshot observation
- **Owner:** `@frontend-builder` or `@fullstack-seo`
