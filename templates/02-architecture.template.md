# 02 — Technical & SEO Architecture

## 1. Stack Selection & Rationale
- **Framework:**
- **Styling:**
- **Motion / 3D Decision:** (Approved / Forbidden + rationale)
- **Backend / Form Wiring:**
- **Deployment Target:**

## 2. Sitemap & Route Inventory
| Route | Purpose | Primary Keyword | JSON-LD Schema Type |
| :--- | :--- | :--- | :--- |
| `/` | Home / Primary conversion | | |

## 3. Component & File Structure
```text
src/
```

## 4. Data Flow & Form Handling
- **Form Endpoint / Action:**
- **Validation Rules:**
- **Spam Protection:**
- **Environment Variables (`.env.example`):**

## 5. Performance & Verification Budget
- **Target JS Bundle (gzipped):**
- **Target LCP (4G Mobile):** `< 2.5s`
- **Playwright QA Command:** `node scripts/verify-site.mjs --url http://localhost:4173 --routes /`
