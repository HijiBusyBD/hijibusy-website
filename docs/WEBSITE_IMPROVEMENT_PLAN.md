# HijiBusy Website Improvement Plan
**Date:** 2026-12-08  
**Based on:** WEBSITE_AUDIT.md  

---

## Guiding Principle

Do not rebuild. Fix what is wrong, add what is missing, remove what is false. Every change must leave the site more trustworthy and more useful than before.

---

## Phase 1 — Fixes & Foundation (implement now)

### 1.1 Fix sitemap.xml
Replace stale routes with current live routes.  
**Files:** `public/sitemap.xml`

### 1.2 Fix homepage messaging
- Headline: "Build. Learn. Automate. Grow."
- Sub-headline: "Practical AI Engineering Products & Education"
- Primary CTA: "Explore Automation Lab"
- Secondary CTA: "Explore Academy"
- Remove stats strip ("78+ Courses Planned" etc.)
- Remove false "built, tested, and documented" claim

**Files:** `components/HomePageClient.tsx`, `data/siteData.ts`

### 1.3 Fix nav order
Move "Automation Lab" before "Academy" in navigation — revenue path first.  
**Files:** `data/siteData.ts`

### 1.4 Generate OG social image
Create a proper 1200×630 PNG for social sharing (no SVG OG images).  
**Files:** `public/og-image.png`, `app/layout.tsx`

### 1.5 Add missing page canonicals
Each page route should declare its own canonical URL.  
**Files:** per-page `page.tsx` metadata

---

## Phase 2 — Homepage Rework

Order of homepage sections (revised):
1. Hero — "Build. Learn. Automate. Grow." + correct CTAs
2. Featured Automation Lab product (single product, honest state)
3. Ecosystem overview (4 divisions: Automation Lab, Academy, Digital Foundry, Media)
4. Flagship Academy programs (3, not 8 specializations)
5. Engineering philosophy / differentiators
6. Newsletter / waitlist signup
7. Final CTA

**Remove from homepage:**
- 8-specialization grid
- 5 featured course cards
- 3 professional program cards
- Stats strip with planned counts
- "Production-ready" language about preview products

**Files:** `components/HomePageClient.tsx`

---

## Phase 3 — Automation Lab

### Product page template
Each product needs:
- Name + one-line description
- Problem it solves
- Target audience
- Feature list (honest, no fabricated screenshots)
- What's included (file list)
- Tech requirements
- License type
- Status badge: Available / In Development / Planned
- Pricing or waitlist CTA
- FAQ (3–5 questions)

### Product status taxonomy (use consistently)
- `available` — purchasable, delivery working
- `development` — being built, waitlist open
- `planned` — roadmap only, no commitment date

**Do not:** claim "tested" or "verified" for any product until there is evidence.

**Files:** `app/automation/`, `data/siteData.ts`

---

## Phase 4 — Digital Foundry

Same product template as Automation Lab.  
Add a preview section to each product (sample page, table of contents, or excerpt).  
Flag the "2025 ecosystem" wording in AI Engineering Field Guide for founder review.

**Files:** `app/digital-products/`, `data/siteData.ts`

---

## Phase 5 — Academy

Restructure to lead with 3 flagship programs:
1. Practical AI Automation Engineering
2. Professional Agentic AI Engineering  
3. Production RAG & LLM Engineering

Keep 8-specialization architecture as a roadmap section ("Full Curriculum Roadmap"), but do not lead with it.

Each program page needs:
- Learning outcomes
- Target audience
- Prerequisites
- Detailed syllabus (module-by-module)
- Projects and assessments description
- Duration
- Sample lesson description (not actual video)
- Delivery format
- Status: "Pre-launch — register interest"
- Certificate explanation

**Do not** imply any program is currently enrollable.

**Files:** `app/academy/`, `data/siteData.ts`

---

## Phase 6 — Knowledge Hub

Replace coming-soon placeholder with a minimal but functional content architecture:
- Article list page with categories
- Single article page template
- Author info component
- Reading time estimate
- Related articles (by category tag)
- Code block styling
- SEO metadata per article

Launch with at least 1 real article before making the page visible in nav.  
Until then, keep `/resources` as a draft (not linked in nav) or remove from sitemap.

**Files:** `app/resources/`, new `app/resources/[slug]/`

---

## Phase 7 — About & Contact

### About page
Add a "Founder" section:
- Name (founder to supply)
- Brief professional background
- Why HijiBusy was founded
- What they're building

Do not fabricate credentials. Leave a placeholder if founder details are not supplied.

### Contact page
Add separate contact pathways:
- Pre-sales: "Ask about a product or program"
- Support: "Help with an existing purchase"
- Partnership: "Collaboration and affiliate inquiries"
- General: "Everything else"

Each routes to the same WhatsApp but with a pre-filled subject line.  
Add `mailto:` fallback link.

---

## Phase 8 — Trust & Commerce Readiness

### Legal pages (create stubs, founder to populate)
- `/legal/terms` — Terms of Service
- `/legal/privacy` — Privacy Policy
- `/legal/refund` — Refund and Returns Policy
- `/legal/license` — Digital Product License
- `/legal/delivery` — Digital Delivery Policy

### Commerce architecture
- Research payment providers (do not implement until eligibility confirmed)
- Bangladesh: SSLCommerz, ShurjoPay, bKash merchant API
- International: Paddle, Lemon Squeezy (handle VAT/tax)
- Build order model in `data/` schema before choosing a backend

### Waitlist system (before payment)
- Simple form: email + product interest
- Stores to a third-party form backend (Formspree free tier, or Cloudflare Turnstile + Worker)
- No server required for static export

---

## Success Metrics

| Metric | Target |
|---|---|
| Zero false claims on live site | Phase 1 |
| Sitemap matches live routes | Phase 1 |
| OG image on all pages | Phase 1-2 |
| At least 1 Automation Lab product with waitlist | Phase 3 |
| 3 flagship Academy programs with full detail | Phase 5 |
| 1 published Knowledge Hub article | Phase 6 |
| Legal stubs linked in footer | Phase 8 |
