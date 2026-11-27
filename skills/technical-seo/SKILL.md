---
name: technical-seo
description: Technical SEO architecture, semantic metadata, JSON-LD structured data, sitemap, robots.txt, and form backend standards.
---

# Skill: Technical SEO & Full-Stack Wiring

Use this skill during **Stage 3** to make the site discoverable, fast, and operationally functional.

## 1. Per-Route Metadata Checklist
Every route MUST output:
- `<title>`: Unique, primary keyword + brand name, `50–60` characters.
- `<meta name="description">`: Action-oriented summary, `140–160` characters.
- `<link rel="canonical" href="...">`: Clean canonical URL.
- Open Graph tags: `og:title`, `og:description`, `og:type`, `og:url`, `og:image`.
- Twitter card: `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:description`.
- `<html lang="en">` (or appropriate bilingual attribute where needed).

## 2. JSON-LD Structured Data Templates
Embed valid JSON inside `<script type="application/ld+json">`. Pick the matching schema(s):

### A. Local Business / Studio (`ProfessionalService` / `LocalBusiness`)
```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Brand Name",
  "url": "https://example-domain.com",
  "description": "Concise service description.",
  "areaServed": "City, Region, Country",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Your City",
    "addressRegion": "Your Region",
    "addressCountry": "US"
  }
}
```

### B. SaaS Product (`SoftwareApplication`)
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Product Name",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "description": "Concise SaaS product description."
}
```

### C. FAQ Section (`FAQPage`)
Include `FAQPage` JSON-LD whenever the site has a visible FAQ accordion (questions and answers must match the visible DOM verbatim).

## 3. Crawlability Files
- **`public/robots.txt`:**
  ```text
  User-agent: *
  Allow: /
  Sitemap: https://<production-domain>/sitemap.xml
  ```
- **`public/sitemap.xml`:** List every indexable route with `<loc>` and `<lastmod>`.

## 4. Production Form & Lead Capture Rules
- Validate all required fields on client AND server (name, email/phone format, message length).
- Include a hidden honeypot input (e.g., `company_website`) to block basic bots without annoying CAPTCHAs.
- Show explicit UI states: `idle` -> `submitting` (disabled button + spinner) -> `success` (clear next-step confirmation) or `error` (actionable fallback like direct WhatsApp/email link).
- Document all required environment variables in `.env.example` — never commit real secrets.
