# HijiBusy Website Audit
**Date:** 2026-12-08  
**Auditor:** Kiro (automated)  
**Site:** https://hijibusy.com.bd  
**Repo:** github.com/HijiBusyBD/hijibusy-website

---

## 1. Current Implementation

### Stack
| Item | Value |
|---|---|
| Framework | Next.js 15.5.29, static export (`output: "export"`) |
| Language | TypeScript |
| Styling | Tailwind CSS v3.4 |
| UI Library | lucide-react 1.77.0 |
| Fonts | Montserrat + Hind Siliguri (Google Fonts, next/font) |
| Deployment | Cloudflare Pages, git integration |
| Branch | `main` → production |

### Routes (live)
| Route | Purpose |
|---|---|
| `/` | Homepage |
| `/academy` | 8 specializations + featured courses + programs |
| `/academy/courses` | Full 78+ course catalog with filter |
| `/academy/programs` | 5 professional programs |
| `/academy/learning-paths` | Placeholder (empty) |
| `/automation` | Automation Lab product previews |
| `/digital-products` | Digital Foundry product previews |
| `/resources` | Knowledge Hub (empty coming-soon) |
| `/about` | Company about page |
| `/contact` | WhatsApp-prefill contact form |

### Components
- `Navbar.tsx` — sticky nav, language switcher, mobile drawer
- `Footer.tsx` — links, contact, bilingual
- `Logo.tsx` — SVG vector logo, bilingual tagline in SVG
- `HomePageClient.tsx` — full homepage
- `context/LanguageContext.tsx` — EN/Bengali switcher, localStorage persist

### Data
- Single source: `data/siteData.ts`
- Covers: siteConfig, navigation, 8 specializations, 6 featured courses, 5 programs, 4 automation products, 3 digital products, 4 whyHijiBusy items

---

## 2. What Works

- ✅ Build: 0 errors, 0 type errors, 11 static pages
- ✅ Cloudflare Pages deployment via git on `main`
- ✅ Bilingual EN/Bengali with localStorage persistence
- ✅ Logo: vector SVG, arc permanently aligned, bilingual tagline in SVG coordinate space
- ✅ Navbar: responsive, mobile drawer, language switcher
- ✅ Security headers in `public/_headers` (X-Frame-Options, CSP, HSTS-ready)
- ✅ robots.txt present
- ✅ Skip-to-content link for accessibility
- ✅ All old physical-business content removed
- ✅ No fake payment flows, no simulated enrollments
- ✅ "Coming Soon" badges on all products/courses — no false availability claims
- ✅ Certificate disclaimer: "certificates of course completion" stated

---

## 3. UX & Conversion Problems

### P0 — Critical
- **Wrong primary CTA.** Homepage leads with "Explore Academy" but Automation Lab is the first revenue path. Academy has no enrollable courses yet, so the CTA drives users to a dead end.
- **Stats strip is misleading.** "78+ Courses Planned" and "5 Pro Programs" look like social proof but are entirely unbuilt. First-time visitors can't distinguish planned from real.
- **Automation Lab has no first-party product.** All 4 products show "Preview" with zero purchase path. The page is a category listing with no way to convert.

### P1 — High
- **Hero headline mismatch.** "Build Your Digital Future" is generic. The brief specifies "Build. Learn. Automate. Grow." — more specific to what HijiBusy actually sells.
- **Academy leads over Automation Lab.** The nav order and homepage hierarchy both prioritise Academy, but the business priority is first revenue from Automation Lab.
- **No trust signals.** No founder name, no company registration, no credible "who built this" on About page. About page has philosophy lists but no human behind them.
- **No pricing information anywhere.** Visitors can't evaluate whether products are affordable. Even "starting from X" or "free tier" signals are missing.
- **Contact form does nothing server-side.** Form submits to WhatsApp only — no email fallback, no server record. Loses leads if WhatsApp is blocked or not installed.

### P2 — Medium
- **Resources page is empty.** A "coming soon" page with a topic list adds no value and wastes crawl budget.
- **Learning Paths page is a placeholder.** The route `/academy/learning-paths` renders only a "Coming Soon" notice with no content.
- **No newsletter/waitlist capture.** No mechanism to collect interested users for launch notifications.
- **No Open Graph image.** `og:image` points to `/logo.svg` — SVG is poorly supported as an OG image (should be PNG/JPEG, ideally 1200×630).
- **Automation products describe themselves as "built, tested, and documented"** in the homepage copy but are actually in preview state. This is a false claim.

### P3 — Low
- **Bengali tagline in SVG uses `textLength` to force-stretch text.** On narrow viewports this can cause uneven character spacing. Worth a visual check on mobile.
- **No 404 page.** Cloudflare Pages will serve a default 404 for missing routes.
- **Footer copyright year is dynamic** (`new Date().getFullYear()`) but static export bakes it at build time — will show the wrong year after a year passes without a rebuild.

---

## 4. Technical Issues

| Issue | Severity | Location |
|---|---|---|
| `sitemap.xml` lists old routes (`/products/`, `/services/`, `/training/`, `/digital-services/`) that return 404 | HIGH | `public/sitemap.xml` |
| OG image is an SVG — poorly supported by social scrapers (Facebook, LinkedIn, WhatsApp) | MEDIUM | `app/layout.tsx` |
| No `<link rel="alternate" hreflang>` tags for EN/Bengali versions | MEDIUM | `app/layout.tsx` |
| No canonical URL on inner pages (only set on root in layout) | MEDIUM | per-page metadata |
| `lang` attribute on `<html>` defaults to `"en"` and only changes client-side via LanguageContext — server-rendered HTML always has `lang="en"` | MEDIUM | `app/layout.tsx` |
| Contact form uses `window.open` — blocked by popup blockers on some browsers | LOW | `app/contact/ContactClient.tsx` |
| `_redirects` file not reviewed — may contain stale redirects for old routes | LOW | `public/_redirects` |
| No error boundary components | LOW | global |
| `README.md` not reviewed — likely describes old physical business | LOW | root |

---

## 5. SEO & Accessibility Gaps

- **Sitemap.xml is stale** — still lists `/products/`, `/services/`, `/training/`, `/digital-services/` (all deleted).
- **No structured data for courses** — `schema.org/Course` schema would help Google understand the Academy content.
- **No `hreflang` alternates** — search engines can't discover the Bengali language version.
- **Missing page-level canonical URLs** on `/academy`, `/automation`, `/digital-products`, `/about`, `/contact`.
- **Academy and course pages have no unique `<h1>` text in page metadata** beyond the section heading.
- **All images are SVG icons** — no `alt` text needed on decorative icons, but the logo Link has `aria-label` ✅.
- **Color contrast**: Dark gray text (`text-gray-400` = ~#9ca3af) on `bg-gray-950` (#030712) passes WCAG AA at large sizes but should be verified at small body text sizes.
- **Focus ring** is defined in globals.css (`focus-visible` → blue outline) ✅.
- **No ARIA roles on course cards** — they behave as content sections, not interactive, so this is acceptable.

---

## 6. Outdated / Unsupported Claims

| Location | Claim | Problem |
|---|---|---|
| Homepage Automation Lab section | "built, tested, and documented" | All products are in preview — not built |
| Academy homepage section | "78+ Courses Planned" presented as a stat | Implies social proof; zero courses are available |
| `siteData.ts` `automationProducts` | `priceNote: "Secure digital delivery — download after purchase"` | No purchase system exists |
| `app/layout.tsx` JSON-LD | `@type: EducationalOrganization` with no address | Fine for a digital-only company |
| `docs/` directory | Does not exist yet | Audit documents required by brief |

---

## 7. Recommended Changes (Priority Order)

### Immediate (Phase 1–2)
1. Fix `sitemap.xml` — replace stale routes with current routes
2. Fix homepage headline and CTAs to match brief ("Build. Learn. Automate. Grow." / primary CTA = Automation Lab)
3. Remove false "built, tested, documented" claim from homepage
4. Remove misleading stats strip ("78+ Courses Planned" etc.)
5. Create a real OG social preview image (PNG 1200×630)

### Phase 3 — Automation Lab
6. Build a proper product detail page template
7. Create the first real Automation Lab product page with honest "in development" state
8. Add a waitlist/notify form for the first product

### Phase 4 — Digital Foundry
9. Build product landing page template
10. Add preview content (table of contents, sample excerpt) to at least one product

### Phase 5 — Academy
11. Rewrite academy to focus on 3 flagship programs, not 8 specializations
12. Remove course count stats; replace with "courses launching [quarter]"
13. Add sample lesson concept (even a paragraph description of one lesson)

### Phase 6 — Knowledge Hub
14. Build a minimal article schema (even with one real article)
15. Remove the empty coming-soon placeholder

### Phase 7 — About + Contact
16. Add founder section to About page
17. Separate contact pathways (pre-sales / support / partnership)

### Phase 8 — Trust & Commerce Readiness
18. Add Terms of Service, Privacy Policy, Refund Policy pages
19. Add `/legal` route grouping these
20. Research payment provider eligibility (SSLCommerz for BD, Paddle/Lemon Squeezy for international)

---

## 8. Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Stale sitemap causes crawl errors | HIGH | MEDIUM | Fix in Phase 1 |
| False "tested" claim damages trust | MEDIUM | HIGH | Remove immediately |
| No OG image → poor social sharing | HIGH | MEDIUM | Generate PNG OG image |
| No leads captured before launch | HIGH | HIGH | Add waitlist form before any other commercial work |
| Payment provider ineligibility for Bangladesh | MEDIUM | HIGH | Research before building checkout |
| Academy with 0 available courses → visitor confusion | HIGH | MEDIUM | Clear "pre-launch" framing |
