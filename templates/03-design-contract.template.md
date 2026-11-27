# 03 — Creative Direction & Design Contract

## 1. Aesthetic Thesis
*(2 crisp sentences defining the visual identity and emotional tone.)*

## 2. Typography System
- **Display Font:** (Name, source URL, weights)
- **Body Font:** (Name, source URL, weights)
- **Mono / Metadata Font:** (Name, source URL, weights)
- **Fluid Scale:**
  - `h1`: `clamp(...)` | tracking: `...` | line-height: `...`
  - `h2`: `clamp(...)` | tracking: `...` | line-height: `...`
  - `body`: `1rem` | line-height: `1.6` | max-measure: `68ch`

## 3. Color & Surface Tokens (WCAG AA Verified)
| Token | Hex | Role | Contrast Check |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | | Primary background (60%) | — |
| `--bg-surface` | | Elevated cards/sections (30%) | — |
| `--text-primary` | | Headings & body ink | >= 7:1 vs canvas |
| `--text-muted` | | Secondary copy & captions | >= 4.5:1 vs canvas |
| `--accent` | | Primary CTA & focal highlight (10%) | >= 4.5:1 with CTA ink |
| `--border-subtle` | | 1px structural hairlines | — |

## 4. Grid, Spacing & Section Rhythm
- **Container Max-Width:**
- **Desktop Grid / Mobile Grid:**
- **Section Cadence (No Repeated Consecutive Layouts):**
  1. Hero:
  2. Section 2:
  3. Section 3:
  4. Section 4:
  5. Footer / CTA:

## 5. Interaction & Motion Rules
- **3D / WebGL Status:** `FORBIDDEN` or `APPROVED (with fallback)`
- **Allowed Motion:**
- **Focus & Touch Ergonomics:** `min-height: 44px`, crisp `:focus-visible`, `prefers-reduced-motion` compliant.

## 6. Project-Specific Anti-Slop Banlist
- [ ] No purple/blue SaaS gradients or glowing blobs
- [ ] No generic stock icon 3-card grids
- [ ] No placeholder copy or fake testimonials
- [ ] (Add domain-specific bans here)
