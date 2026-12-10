# HijiBusy Website — Final Quality Review

**Date:** 2026-12-10
**Reviewed branch:** `feat/quality-review` (from `origin/main` @ `800aa12`)
**Live site:** https://hijibusy.com.bd
**Scope:** Review only. No code changes made by this review.

## Summary Verdict

| # | Area | Verdict |
|---|------|---------|
| 1 | Responsive (320px / desktop) | **PASS** |
| 2 | English/Bengali consistency | **PASS** |
| 3 | Navigation & internal links | **PASS** |
| 4 | SEO | **FAIL** |
| 5 | Accessibility | **FAIL** |
| 6 | Security & privacy disclosures | **PASS** |
| 7 | Availability claims | **FAIL** |

**Launch blockers: 3** (see bottom).

---

## 1. Responsive — PASS

Read all layout-bearing components (`components/Navbar.tsx`, `components/Footer.tsx`, `components/Logo.tsx`, `components/HomePageClient.tsx`, all `app/**/*Client.tsx`).

- No fixed pixel widths anywhere (`w-[Npx]`/`min-w-[Npx]` grep: 0 hits). All widths come from `max-w-*` containers plus `px-4 sm:px-6 lg:px-8`.
- Mobile nav drawer (`components/Navbar.tsx`, `#mobile-nav-drawer`) with `lg:hidden`/`hidden lg:flex` split; language toggle + hamburger visible below `sm`.
- Footer collapses `grid-cols-1 md:grid-cols-2 lg:grid-cols-6`.
- Code blocks in the article use `overflow-x-auto` (`app/resources/article/n8n-vs-langgraph/ArticleClient.tsx:180`) — correct overflow containment.

Findings (all minor):

- **Minor** — `whitespace-nowrap` chips with `flex-shrink-0` at `app/academy/AcademyClient.tsx:110` and `app/academy/courses/CoursesClient.tsx:262` crowd at 320px when labels run long; they sit inside wrap containers so no page-level overflow, just tight chips.
- **Minor** — `grid grid-cols-2` strips without a base-cols-1 fallback (`app/automation/AutomationClient.tsx` planned-categories grid, `app/automation/starter-kit/StarterKitClient.tsx` "what's included" strip) are tight at 320px but readable at `text-xs`.

## 2. English/Bengali consistency — PASS

Scanned `data/siteData.ts` (107 Bengali field references) and every client component.

- `siteData.ts`: 0 empty Bengali fields, 0 cases where a `bengali*` field duplicates the English value. Course/specialization/program/product data all carry full `bengaliTitle`/`bengaliDescription`/`bengaliLevel`/etc. pairs (e.g. `data/siteData.ts:52-68`, `:784-786`).
- Components consistently switch via `t(en, bn)` + `font-bengali` class; `context/LanguageContext.tsx` persists choice in `localStorage` and updates `document.documentElement.lang` — correct.
- Bengali strings verified intact in source (PowerShell console shows mojibake only; files read clean, e.g. `app/academy/courses/CoursesClient.tsx:202` "শীঘ্রই আসছে").

Findings:

- **Minor** — `app/automation/starter-kit/StarterKitClient.tsx`: 6 FAQ Q&A pairs (lines ~90-112), all 21 workflow `steps` strings, `tech` tags and the requirements table labels (lines ~320-340) are hardcoded English with no `t()` pair — they stay English in Bengali mode.
- **Minor (accepted)** — the four legal pages (`app/legal/*/…Client.tsx`) are English-only, with no Bengali counterpart. Reasonable for legal text, but the language switch gives no indication of that on those pages.
- **Minor** — tech tags ("n8n", "OpenAI", "Gmail / IMAP") in `app/automation/AutomationClient.tsx` are unswitched; acceptable as proper nouns.

## 3. Navigation & internal links — PASS

- Navbar (`navigationLinks`, `data/siteData.ts:38-46`): 7 hrefs — `/`, `/automation`, `/academy`, `/digital-products`, `/software`, `/resources`, `/about` — all resolve.
- Footer (`components/Footer.tsx`): Divisions (5), Academy (4), Company (2), Legal (4) + bottom-bar links — 15 unique hrefs, all resolve to existing routes.
- HomePageClient: `/automation`, `/academy`, `/digital-products`, `/resources`, `/software` — all resolve.
- Every declared app route HEAD-checked live: all 17 return 200 (`/`, `/about/`, `/academy/`, `/academy/courses/`, `/academy/programs/`, `/academy/learning-paths/`, `/automation/`, `/automation/starter-kit/`, `/contact/`, `/digital-products/`, `/legal/{terms,privacy,refund,license}/`, `/resources/`, `/resources/article/n8n-vs-langgraph/`, `/software/`).
- No dead or stale internal links found.

Findings:

- **Minor** — `public/_redirects` catch-all `/*  /404/index.html  404` points at a page that does not exist (no `app/404` route; static export emits no `404.html`). Verified live: `https://hijibusy.com.bd/nonexistent-page-xyz` returns 404 with Cloudflare's default page and **no HijiBusy branding/navigation**. Fix: add a branded 404 page or drop the rule.

## 4. SEO — FAIL

Per-page metadata: all 17 `page.tsx` files export `metadata` with title + description; `metadataBase`, canonical and JSON-LD `EducationalOrganization` present in `app/layout.tsx:23-73`. `robots.txt` correct (allow all + sitemap). These pass.

Failures:

- **Major (blocker)** — `public/sitemap.xml` is stale: 8 URLs, missing 9 live routes — `/software/`, `/resources/`, `/resources/article/n8n-vs-langgraph/`, `/academy/learning-paths/`, `/automation/starter-kit/`, and all four `/legal/*` pages. Confirmed live: `https://hijibusy.com.bd/sitemap.xml` contains no `/software` entry while the page is live and indexed.
- **Major (blocker)** — OG image is SVG: `public/og-image.svg` (1,887 bytes, `image/svg+xml` confirmed live). Facebook, LinkedIn and WhatsApp do not render SVG og:images — the site effectively has no share card image on any platform. Needs a 1200×630 PNG.
- **Major (blocker)** — the homepage has **no `og:image` at all**: `app/page.tsx:8-12` defines a page-level `openGraph` object which overrides (does not merge with) the layout's, dropping `images`. Confirmed live: `og:image` present on `/software/` and `/automation/` but missing on `/`.
- **Minor** — title duplication: every page title already ends in "- HijiBusy" while the layout template appends "| HijiBusy", producing e.g. live `<title>Terms of Service - HijiBusy | HijiBusy</title>`. Strip the suffix from per-page titles or change the template.
- **Info** — no `hreflang`: acceptable as long as EN/BN are client-side switched on one URL set; if separate BN URLs are ever added, add `alternates.languages`.

## 5. Accessibility — FAIL

Passing: skip-to-main link (`app/layout.tsx:79-85`), exactly one `<h1>` per page (17/17 files), `aria-label` on icon-only links and the logo (`components/Logo.tsx:44`, `components/Footer.tsx`), `aria-pressed` on language buttons, `aria-expanded` on the mobile drawer, `document.documentElement.lang` switched to `bn` on language change, `prefers-reduced-motion` respected in `app/globals.css:11`, no `<img>` elements so no alt-text debt (logo SVG is `aria-hidden` inside a labelled link).

Failure:

- **Major** — low-contrast gray-on-gray text, 66 usages of `text-gray-500`/`text-gray-600`:
  - `text-gray-600` on `bg-gray-950` (footer bottom-bar links, `components/Footer.tsx:203-209`): ≈2.6:1 — far below WCAG AA 4.5:1.
  - `text-gray-500` on `bg-gray-900` cards (requirements labels `app/automation/starter-kit/StarterKitClient.tsx`, tagline italics `app/software/SoftwareClient.tsx`, section captions): ≈3.9:1 — below AA for small text.
  - `text-gray-500` on `bg-gray-800` tech chips (`app/automation/AutomationClient.tsx:89`, others): ≈2.9:1 — below AA.
  Fix: lift small-text grays to at least `text-gray-400` on 900/950 surfaces.

- **Minor** — decorative step-number `text-gray-600` (`StarterKitClient.tsx` workflow lists) and `text-gray-500 italic` taglines rely on color alone for de-emphasis; same contrast class as above.

## 6. Security & privacy disclosures — PASS

- All four legal pages live and 200: `/legal/terms/`, `/legal/privacy/`, `/legal/refund/`, `/legal/license/`.
- Draft banners intact on all four (`TermsClient.tsx:26-32`, `PrivacyClient.tsx:24-31`, `RefundClient.tsx:24-31`, `LicenseClient.tsx:24-31`): "Draft — not yet in effect … Do not publish until explicitly approved." Verified present in live HTML too.
- Founder notes in place: registration/trade-licence placeholder (`TermsClient.tsx:41-45`), VAT confirmation (`TermsClient.tsx` payments section), 20%-refund-threshold note (`RefundClient.tsx:93`).
- No payment availability claims: Terms §3 explicitly states in-development/coming-soon products are not purchasable; no checkout is reachable (see area 7).

Findings:

- **Minor** — `app/automation/starter-kit/PaddleCheckout.tsx` is dead code: imported nowhere (grep: only self-references). Its "Buy Now" branch can never render while unimported, which is good for the claims bar, but the component should be deleted or wired deliberately when Paddle goes live. The WhatsApp waitlist fallback text it contains is also unswitched EN-only.
- **Minor** — `app/legal/terms/TermsClient.tsx` still states "HijiBusy Biz & Tech Center is a business registered in Bangladesh" — covered by the draft banner, but must be verified before the draft flag is lifted.

## 7. Availability claims — FAIL

Consistency checks that pass:

- All 15 courses in `data/siteData.ts` are `status: "upcoming"` (lines 252-517); all 5 professional programs `"upcoming"` (581-733); all automation and digital products `"preview"` — rendered as "Coming Soon"/"শীঘ্রই আসছে" badges with "Pre-launch" copy (`AcademyClient.tsx:147-151`, `CoursesClient.tsx:198-202`, `ProgramsClient.tsx:70`).
- `/automation` starter kit: "In Development — Join Waitlist" everywhere, WhatsApp waitlist form only (`StarterKitClient.tsx` hero + final section).
- `/software`: "No products available yet" + concept/validation stage labels — clean.
- `/digital-products`: "Launching soon" / "Coming Soon" — clean.
- No course/product/enrollment purchase flow reachable from any live page.

Failure:

- **Major (blocker)** — the Automation Lab hero copy asserts a downloadable catalogue that does not exist:
  - `app/automation/AutomationClient.tsx:39-41` — "Built, tested, documented. Download, adapt, deploy to your environment."
  - `components/HomePageClient.tsx:105` — "…designed for production use. Download, adapt, deploy to your environment."
  - Live homepage repeats it: "Download, adapt, deploy to your environment." while every product on that page is marked Planned/In Development and no file can be downloaded anywhere on the site. Contradicts the Terms §3 rule the site itself relies on. Reword to future tense or gate the sentence on an `available` status existing.

- **Minor** — homepage hero: "Explore Automation Lab" sits directly under copy implying available products; once the hero copy above is fixed this resolves.
- **Minor** — footer line "Certificates issued by HijiBusy are certificates of course completion." implies issued certificates exist; no course has run. Covered by the same rewording pass.

---

## Launch blockers

1. **Stale sitemap** — `public/sitemap.xml` missing 9 live routes (incl. `/software/`, `/resources/`, all `/legal/*`). [SEO]
2. **Broken social share image** — OG image is SVG (unsupported by major platforms) **and** the homepage has no `og:image` at all (`app/page.tsx` page-level openGraph drops layout images). Needs 1200×630 PNG + metadata fix. [SEO]
3. **False availability copy** — "Built, tested, documented. Download, adapt, deploy" (`AutomationClient.tsx:39-41`, `HomePageClient.tsx:105`, live homepage) claims downloadable products while every product is Planned/In Development. [Availability]

Major (non-blocking, fix soon): gray-on-gray contrast below WCAG AA (area 5); title template duplication "… | HijiBusy | HijiBusy" (area 4).

Minor backlog: branded 404 page (`public/_redirects` dead catch-all), StarterKitClient FAQ/steps/requirements unswitched English, legal pages Bengali absence, dead `PaddleCheckout.tsx`, "registered in Bangladesh" verification before draft lift.

*Review only — no source files were modified by this work item other than this document.*
