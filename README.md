# HijiBusy (হিজিবিজি) — Official Website

> **Technology, Learning & Digital Solutions**  
> Bangladesh's integrated Business & Technology Center.  
> **Website:** [https://hijibusy.com.bd](https://hijibusy.com.bd)  
> **Hotline:** +880 1608-567339 | **WhatsApp:** [+8801608567339](https://wa.me/8801608567339)

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, static export) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 |
| Icons | lucide-react |
| Fonts | next/font/google (Plus Jakarta Sans + Hind Siliguri) |
| Hosting | Cloudflare Pages (free tier) |
| CI/CD | GitHub Actions |
| Domain | hijibusy.com.bd (Cloudflare DNS) |

---

## Project Structure

```
hijibusy/
├── app/
│   ├── layout.tsx                # Root layout — fonts, metadata, skip-nav, Navbar, Footer
│   ├── globals.css               # Tailwind base + reduced-motion rules
│   ├── page.tsx                  # Homepage
│   ├── about/page.tsx
│   ├── products/layout.tsx       # Per-route metadata (SEO)
│   ├── products/page.tsx         # Filterable product catalog
│   ├── services/layout.tsx
│   ├── services/page.tsx         # Repair estimator + booking form
│   ├── training/layout.tsx
��   ├── training/page.tsx         # Course list + enrollment form
│   ├── digital-services/page.tsx
│   └── contact/page.tsx
├── components/                   # Shared UI (Navbar, Footer, Logo, …)
├── context/
│   └── LanguageContext.tsx       # EN/BN bilingual switcher
├── data/
│   └── siteData.ts               # Single source of truth for all site data
├── public/
│   ├── logo.svg
│   ├── favicon.svg
│   ├── _headers                  # Cloudflare Pages security headers
│   └── _redirects                # Cloudflare Pages redirect rules
├── .github/workflows/
│   └── deploy.yml                # GitHub Actions → Cloudflare Pages CI/CD
├── .env.example                  # Environment variable template
├── next.config.js                # output: 'export', trailingSlash: true
├── tailwind.config.ts
└── tsconfig.json
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Copy env template
cp .env.example .env.local
# Fill in NEXT_PUBLIC_WHATSAPP_NUMBER (digits only, no +)

# 3. Start dev server
npm run dev
# → http://localhost:3000

# 4. Type-check
npm run typecheck

# 5. Production build (outputs to out/)
npm run build
```

---

## Deployment — Cloudflare Pages (free)

### One-time setup

1. **Push repo to GitHub** (create a new repo, then `git push`).

2. **Connect to Cloudflare Pages:**
   - Go to [dash.cloudflare.com](https://dash.cloudflare.com) → Pages → Create a project → Connect to Git
   - Select your GitHub repo
   - Build command: `npm run build`
   - Build output directory: `out`
   - Root directory: `/` (leave blank)

3. **Add environment variables** in Cloudflare Pages dashboard:
   | Variable | Value |
   |---|---|
   | `NEXT_PUBLIC_WHATSAPP_NUMBER` | `8801608567339` |
   | `NEXT_PUBLIC_SITE_URL` | `https://hijibusy.com.bd` |

4. **Connect custom domain:**
   - In Cloudflare Pages → your project → Custom domains → Add `hijibusy.com.bd`
   - Cloudflare will add a CNAME record automatically (since you manage DNS on Cloudflare)
   - HTTPS is provisioned automatically — no certificate to manage

### Automatic deploys (GitHub Actions)

After the one-time setup, every push to `main` triggers `.github/workflows/deploy.yml`.

Add these three secrets to your GitHub repo (**Settings → Secrets → Actions**):

| Secret | Where to get it |
|---|---|
| `CLOUDFLARE_API_TOKEN` | [Cloudflare dash → Profile → API Tokens](https://dash.cloudflare.com/profile/api-tokens) → Create token with "Cloudflare Pages: Edit" |
| `CLOUDFLARE_ACCOUNT_ID` | Shown on the right sidebar of your Cloudflare dashboard |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `8801608567339` |

---

## Four Business Pillars

| # | Pillar | Route |
|---|---|---|
| 1 | Computer & Technology Store | `/products` |
| 2 | Sales & Service Center | `/services` |
| 3 | Training & Technology Center | `/training` |
| 4 | Digital Services & Assistance | `/digital-services` |

---

## Design Tokens

| Token | Value | Use |
|---|---|---|
| `navy-800` | `#101B35` | Headers, footer background |
| `electric-600` | `#2563EB` | Primary buttons, active states |
| `cyan-accent` | `#06B6D4` | Badges, highlights |
| `surface-light` | `#F5F7FB` | Page background |

---

## Contact

- **Phone:** `+880 1608-567339`
- **Email:** `contact@hijibusy.com.bd`
- **WhatsApp:** [wa.me/8801608567339](https://wa.me/8801608567339)
- **Location:** Bangladesh (exact address to be added on center launch)
