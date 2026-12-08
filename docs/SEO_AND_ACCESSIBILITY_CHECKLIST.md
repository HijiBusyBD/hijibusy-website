# SEO & Accessibility Checklist
**Date:** 2026-12-08

---

## SEO

### Technical SEO
- [x] `robots.txt` present and correct
- [ ] `sitemap.xml` — **STALE** (lists deleted routes) → fix in Phase 1
- [x] `metadataBase` set in layout.tsx
- [x] `canonical` on root
- [ ] Per-page canonical URLs on inner routes
- [ ] `hreflang` alternate links for EN / Bengali
- [ ] OG image: must be PNG/JPEG 1200×630 (currently SVG — fix)
- [x] `og:title`, `og:description`, `og:url` on root
- [ ] Per-page Open Graph tags
- [x] Twitter card metadata on root
- [ ] Twitter card metadata on inner pages
- [ ] `schema.org/Course` structured data on course pages
- [ ] `schema.org/Product` structured data on product pages
- [ ] `schema.org/Article` structured data on Knowledge Hub articles
- [x] `EducationalOrganization` JSON-LD in layout.tsx
- [ ] `BreadcrumbList` on deep pages (/academy/courses, /academy/programs)
- [x] `trailingSlash: true` in next.config.js (Cloudflare Pages compatible)
- [x] Security headers in `_headers`

### Content SEO
- [ ] Homepage: headline must include primary keyword ("AI automation" or "AI engineering")
- [ ] Each page: unique `<h1>` with target keyword
- [ ] Internal linking: Automation Lab ↔ Academy ↔ Digital Foundry
- [ ] No thin pages: `/academy/learning-paths` and `/resources` are thin — fix or remove from sitemap
- [ ] No keyword stuffing in metadata

---

## Accessibility

### Must Fix
- [x] Skip-to-content link
- [x] `lang` attribute on `<html>` (server-side default = "en")
- [x] Focus ring defined (`focus-visible` in globals.css)
- [ ] Color contrast: `text-gray-400` (#9ca3af) on `bg-gray-950` (#030712) — ratio ~7:1 ✅ at 14px+ — verify at 12px
- [ ] Language-switched pages: `lang` attribute updates client-side only; server HTML always says `lang="en"`
- [x] Logo `<Link>` has `aria-label`
- [x] Mobile nav has `aria-expanded`, `aria-controls`, `aria-hidden`
- [ ] Course and product cards: add `role="article"` or use `<article>` element for screen readers
- [ ] Form inputs in `/contact`: all have `<label>` elements ✅ — verify `for`/`id` linkage

### Should Fix
- [ ] All icon-only buttons: verify `aria-label` is present
- [ ] Language switcher buttons: `aria-pressed` is set ✅
- [ ] Motion: `prefers-reduced-motion` rule in globals.css ✅

---

## Performance
- [x] Google Fonts loaded via `next/font` (no render-blocking)
- [x] `display: swap` on both fonts
- [ ] No `<Image>` components used (all logos are SVG inline or `<img>`) — add Next.js `<Image>` when product screenshots are added
- [x] Tailwind CSS — purged at build time, minimal CSS
- [ ] Add `<link rel="preconnect" href="https://fonts.gstatic.com">` for font performance
- [ ] Cloudflare CDN: static assets cached with `Cache-Control: immutable` ✅ (in `_headers`)
