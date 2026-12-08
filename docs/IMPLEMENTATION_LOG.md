# Implementation Log
**Project:** HijiBusy Website Improvements  
**Started:** 2026-12-08

---

## Phase 1 — Fixes & Foundation

### Status: In Progress

### 1.1 Sitemap fix
- **Action:** Replace stale routes in `public/sitemap.xml`
- **Files:** `public/sitemap.xml`
- **Date:** 2026-12-08

### 1.2 Homepage messaging
- **Action:** Update headline, CTAs, remove false claims and stats strip
- **Files:** `components/HomePageClient.tsx`, `data/siteData.ts`
- **Date:** 2026-12-08

### 1.3 Nav order
- **Action:** Move Automation Lab before Academy
- **Files:** `data/siteData.ts`
- **Date:** 2026-12-08

### 1.4 OG image
- **Action:** Generate 1200×630 PNG, update layout metadata
- **Files:** `public/og-image.png`, `app/layout.tsx`
- **Date:** 2026-12-08

### 1.5 Per-page canonicals
- **Action:** Add canonical to each page's metadata
- **Files:** per-page `page.tsx`
- **Date:** 2026-12-08

---

## Decisions Required from Founder

| # | Decision | Why It Blocks Work |
|---|---|---|
| 1 | Confirm founder name and bio for About page | Phase 7 — About page needs a real person |
| 2 | Confirm payment provider eligibility research | Phase 8 — Commerce architecture |
| 3 | Confirm first Automation Lab product to launch | Phase 3 — which product gets a real page first |
| 4 | Approve legal page content (ToS, Privacy, Refund) | Phase 8 — legal stubs need real content |
| 5 | Confirm whether `/resources` goes live with 0 articles or stays hidden | Phase 6 |

---

## Deployment Notes

- Branch: `feat/website-improvements`
- Deploy target: `main` → Cloudflare Pages
- Build command: `npm run build`
- Output: `out/`
- Do not merge to `main` without founder review of homepage changes
