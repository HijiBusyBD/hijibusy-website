# Payment Provider Research
**HijiBusy Biz & Tech Center — Bangladesh-based digital products & education**
Research date: December 2024
Status: **For founder decision — do not integrate before approval**

---

## Summary verdict

| Provider | BD seller eligible? | International customers? | BD customers? | Tax/VAT handled? | Recommended use |
|---|---|---|---|---|---|
| **SSLCommerz** | ✅ Yes | ❌ No | ✅ Yes | ❌ Manual | BD-only checkout |
| **Paddle** | ✅ Yes (confirmed) | ✅ Yes (200+ countries) | ✅ Yes | ✅ Automatic (MoR) | International + BD |
| **Dodo Payments** | ⚠️ Grandfathered only | ✅ Yes | ✅ Yes | ✅ Automatic (MoR) | Do not onboard new |
| **Lemon Squeezy** | ❌ Shutting down | — | — | — | Do not use |

**Recommendation: Paddle for international, SSLCommerz for BD-only bKash/VISA/MFS payments, run both in parallel.**

---

## 1. SSLCommerz

**Bangladesh's largest payment gateway aggregator since 2010.**
Serves 18,000+ businesses in Bangladesh.

### Eligibility
- ✅ Bangladesh-registered businesses: eligible
- ❌ International customers: not supported — settlement is in BDT only
- Payment methods: VISA, Mastercard, bKash, Nagad, Rocket, DBBL Nexus, net banking, EMI

### Fees (from [sslcommerz.com/pricing](https://sslcommerz.com/pricing/))
- Setup: ৳25,500 one-time, non-refundable (Basic plan)
- Transaction: 2.5% per successful transaction
- AMEX: 3.5%
- No monthly subscription on Basic plan

### Settlement
- BDT to Bangladesh bank account
- Cannot settle in USD — international card payments are converted to BDT

### For digital products
- Supports e-commerce and digital goods
- No built-in digital delivery — HijiBusy must implement download link generation after payment
- No automatic tax calculation

### GDPR / international compliance
- Not applicable — Bangladesh-only service

### Verdict
Good for BD customers paying in BDT via bKash, Nagad, local cards. **Cannot serve international customers.** Required if Paddle does not support BDT checkout natively for BD customers.

---

## 2. Paddle

**Merchant of Record (MoR) for digital products and SaaS.**
Acts as the legal seller — handles all tax, VAT, compliance, refunds, chargebacks on your behalf.

### Eligibility
- ✅ Bangladesh confirmed eligible — Bangladesh is **not** on Paddle's unsupported countries list ([source](https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle))
- ✅ International customers: 200+ countries and territories
- Unsupported suppliers: Afghanistan, Belarus, Myanmar, Cuba, Iran, Russia, North Korea, Syria and ~25 others under sanctions

### Fees
- 5% + $0.50 per transaction (standard)
- No setup fee
- No monthly fee on standard plan
- $15 SWIFT fee may apply on certain payout countries — verify for Bangladesh specifically

### Settlement / payout
- Wire transfer or Payoneer
- Payouts in USD, EUR, GBP, AUD, CAD
- Bangladesh bank can receive USD wire transfers — **verify with your bank that USD SWIFT inward remittance is accepted for digital goods sales**

### What Paddle handles automatically
- Sales tax and VAT calculation per customer country (EU VAT, US sales tax, Australian GST, etc.)
- Tax filing and remittance — Paddle pays the tax to authorities, not you
- PCI compliance
- Refunds and chargebacks
- Fraud detection
- Digital product delivery (download links via Paddle Fulfillment or webhook)

### For digital products specifically
- One-time purchases: ✅ supported
- Subscriptions: ✅ supported
- Course enrollment: ✅ via webhook + your backend granting access
- Secure download links: ✅ via Paddle's fulfillment or your own webhook handler

### GDPR
- Paddle is GDPR-compliant as a processor
- DPA available
- Data primarily processed in EU/UK

### Verdict
**Best fit for HijiBusy's international ambitions.** Takes on tax complexity so the business does not need to register for VAT in every country. The MoR model is specifically designed for a Bangladesh-based digital product company selling globally. Confirm Bangladesh USD wire payout with your bank before signing up.

---

## 3. Dodo Payments

**MoR for SaaS and AI products, newer entrant.**

### Eligibility — critical issue
- ⚠️ Bangladesh is on Dodo Payments' **grandfathered list** as of their March 23, 2026 policy update
- Their documentation states: "Bangladesh... merchants who were receiving services before [the country] was added to the prohibited list may continue transacting under enhanced monitoring"
- **New Bangladesh merchants cannot currently onboard** — Bangladesh is on their prohibited list for new registrations
- Source: [docs.dodopayments.com/miscellaneous/accepted-countries-and-territories](https://docs.dodopayments.com/miscellaneous/accepted-countries-and-territories)

### Verdict
**Do not attempt to onboard.** Bangladesh eligibility is restricted to existing merchants only as of March 2026. This may change — check the documentation before integrating.

---

## 4. Lemon Squeezy

### Status: Shutting down
- Closed new sign-ups on 16 November 2026
- Stops processing payments on 31 March 2027
- Official migration path is Stripe Managed Payments, which does **not** support Bangladesh (only 37 countries)
- Sources: [dev.to Lemon Squeezy shutdown article](https://dev.to/getpaidatlas/lemon-squeezy-is-shutting-down-where-to-move-if-stripe-managed-payments-doesnt-cover-your-country-2gm3), [getpaidatlas.com](https://getpaidatlas.com)

### Verdict
**Do not use.** Platform is shutting down and the migration path excludes Bangladesh.

---

## Recommended architecture

### Phase 1 (immediate — when first product launches)
**Paddle only**
- One provider, one integration
- Covers all international customers automatically
- Handles all tax and compliance
- Accept that BD customers must pay by international card (VISA/Mastercard) — many have these
- If waitlist volume shows significant BD-local-payment demand, add SSLCommerz in Phase 2

### Phase 2 (if BD local payment volume justifies it)
**Paddle + SSLCommerz in parallel**
- SSLCommerz for BD customers wanting bKash, Nagad, Rocket, local bank
- Paddle for international customers
- Requires separate checkout flows and order management logic

### Integration readiness checklist (before any integration)
- [ ] Confirm Bangladesh bank accepts USD SWIFT inward remittance for digital goods (call your bank)
- [ ] Verify Paddle fee structure for Bangladesh payout specifically (contact Paddle support)
- [ ] Confirm SSLCommerz registration requirements (trade licence copy required for onboarding)
- [ ] Decide pricing currency: USD for international, BDT for BD customers
- [ ] Build server-side payment webhook handler (never grant access based on browser redirect alone)
- [ ] Implement idempotent order records to prevent duplicate access on webhook retry
- [ ] Implement secure download link generation (time-limited signed URLs)

---

## Sources
- [SSLCommerz pricing](https://sslcommerz.com/pricing/) — checked December 2024
- [Paddle supported countries](https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle) — Bangladesh not on blocked list
- [Paddle payout](https://www.paddle.com/help/manage/get-paid/when-and-how-do-i-get-paid) — wire or Payoneer
- [Dodo Payments accepted countries](https://docs.dodopayments.com/miscellaneous/accepted-countries-and-territories) — Bangladesh grandfathered/prohibited for new merchants
- [Lemon Squeezy shutdown](https://dev.to/getpaidatlas/lemon-squeezy-is-shutting-down-where-to-move-if-stripe-managed-payments-doesnt-cover-your-country-2gm3) — new sign-ups closed Nov 2026
- [GetPaidAtlas 2026](https://getpaidatlas.com/) — cross-country payment platform eligibility tracker

*Content was rephrased for compliance with licensing restrictions.*
