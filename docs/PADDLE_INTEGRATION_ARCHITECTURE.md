# Paddle Integration Architecture
**HijiBusy — AI Automation Starter Kit commerce**
Status: Architecture only — no credentials, no live integration yet.
Requires: Paddle account approval + founder sign-off before implementation.

---

## Overview

Paddle acts as Merchant of Record (MoR). It:
- Collects payment from the customer
- Calculates and remits tax (VAT, GST, US sales tax) on your behalf
- Handles refunds and chargebacks
- Pays HijiBusy the net amount (transaction amount minus Paddle fee minus any applicable SWIFT fee)

HijiBusy's responsibilities:
- Build a product in the Paddle dashboard
- Expose a **checkout link or Paddle.js overlay** on the product page
- Implement a **server-side webhook handler** to receive `transaction.completed` events
- On `transaction.completed`: generate a secure download link and email it to the customer
- Keep an **order record** in the database for support and re-download

**Storage and data stack (final):** Cloudflare only —
- **Cloudflare D1** (SQLite at the edge) for the `orders` and `products` tables. There is no Supabase/PostgreSQL and no `DATABASE_URL`; D1 is a Worker binding (`DB`).
- **Cloudflare R2** for the product zip files, read directly by the Worker through the `ASSETS` binding. There are no signed R2 URLs and no site-side download route; `lib/download.ts` does not exist — download tokens are D1 rows served by `GET /download/:token` on the Worker.

---

## Flow diagram

```
Customer clicks "Buy Now"
        │
        ▼
Paddle Checkout (hosted or overlay)
  - Customer enters payment details
  - Paddle collects payment
  - Paddle calculates and collects tax
        │
        ▼
Paddle fires webhook → POST https://api.hijibusy.com.bd/webhooks/paddle
  - Event: transaction.completed
  - Payload: transaction ID, customer email, product ID, price, status
        │
        ▼
Commerce Worker (worker/src/index.ts)
  1. Verify Paddle webhook signature (HMAC-SHA256 + 5-minute replay window, constant-time compare)
  2. Check idempotency: has this transaction_id been processed?
     - Order exists and email_sent = 0 → resend the delivery email, then 200
  3. Resolve customer email (payload, else Paddle API /transactions/{id})
  4. Look up product in D1 products table (unknown product_id → 404 + log)
  5. Create order row in D1 (email_sent = 0) with a random 64-char hex download token
  6. Send delivery email via Resend (try/catch: failure logged, still 200;
     email_sent stays 0 so the next Paddle retry resends)
  7. Return HTTP 200 to Paddle
        │
        ▼
Customer receives email → GET /download/:token (72h expiry, 3-use cap) → file streamed from R2
```

### Email retry path

The order row is written **before** the email is attempted, with `email_sent = 0`.
If the Resend call throws, the Worker still returns 200 (Paddle does not need to
know), but Paddle retries the same webhook on its own schedule anyway; the
idempotency branch sees an existing order with `email_sent = 0` and resends the
email, flipping the flag to 1. A delivery email is therefore retriable without
any queue.

---

## Files

### 1. Paddle checkout button — client component (in the site)

**Path:** `app/automation/starter-kit/PaddleCheckout.tsx`

```tsx
"use client";
// Initialize Paddle.js overlay or redirect to Paddle hosted checkout
// Requires NEXT_PUBLIC_PADDLE_CLIENT_TOKEN and NEXT_PUBLIC_PADDLE_PRICE_ID
// Environment: .env.local (never commit credentials)

// DEPENDENCY: npm install @paddle/paddle-js
// See: https://developer.paddle.com/paddlejs/overview
```

Paddle.js environment variables needed:
```
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=   # from Paddle dashboard > Developer Tools > Authentication
NEXT_PUBLIC_PADDLE_PRICE_ID=       # from Paddle dashboard > Catalog > Prices
```

### 2. Commerce Worker — the entire server side

**Path:** `worker/` (top-level directory of this repo)

**Critical constraint:** The HijiBusy website uses `output: "export"` in `next.config.js`, which produces a static site with no Node.js server. Next.js Route Handlers (`app/api/*/route.ts`) are **not supported** in static export — adding one causes the build to fail. All server-side commerce logic therefore runs as a standalone **Cloudflare Worker** at `api.hijibusy.com.bd`, deployed from `worker/` (not from inside the site build).

The Worker handles:
- `POST /webhooks/paddle` — signature verification (HMAC + 5-minute replay window), idempotency, customer-email resolution via the Paddle API when the payload lacks it, product lookup, order creation, delivery email with retry
- `GET /download/:token` — 72-hour, 3-use download of the R2 object mapped in the D1 `products` table

### 3. Database — Cloudflare D1 (`worker/schema.sql`)

Two tables, both in the `hijibusy-orders` D1 database:

```sql
-- Product catalogue: Paddle product_id -> R2 file key.
-- The download handler resolves r2_key from this table, so adding or
-- repairing a product is a data change, not a Worker redeploy.
CREATE TABLE products (
  product_id  TEXT PRIMARY KEY,     -- Paddle product ID (e.g. pro_xxxxxxxx)
  name        TEXT NOT NULL,         -- display name used in the delivery email
  r2_key      TEXT NOT NULL,         -- R2 object key, e.g. products/starter-kit-v1.0.0.zip
  active      INTEGER DEFAULT 1     -- 1 = sellable, 0 = hidden
);

CREATE TABLE orders (
  id              TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  transaction_id  TEXT UNIQUE NOT NULL,     -- Paddle transaction ID (idempotency key)
  customer_email  TEXT NOT NULL,
  product_id      TEXT NOT NULL,
  product_name    TEXT NOT NULL,
  amount_usd      REAL,
  currency        TEXT DEFAULT 'USD',
  paddle_status   TEXT DEFAULT 'completed',
  download_token  TEXT UNIQUE NOT NULL,    -- random 64-char hex token
  download_count  INTEGER DEFAULT 0,
  download_limit  INTEGER DEFAULT 3,
  download_expiry TEXT NOT NULL,           -- ISO 8601, 72h after purchase
  email_sent      INTEGER DEFAULT 0,       -- 1 after delivery email succeeds
  created_at      TEXT DEFAULT (datetime('now')),
  updated_at      TEXT DEFAULT (datetime('now'))
);
```

The seed row for the Starter Kit uses a **placeholder** `product_id`
(`pro_PLACEHOLDER_STARTER_KIT`) that must be replaced with the real Paddle
product ID when the product is created in the Catalog, and the `r2_key` must
match the uploaded zip.

---

## Environment / bindings — full list

**Worker secrets** (set via `wrangler secret put`, on the `hijibusy-commerce-api` Worker):
```
PADDLE_WEBHOOK_SECRET=          # from Paddle dashboard > Notifications > Webhook endpoint
PADDLE_API_KEY=                 # from Paddle dashboard > Developer Tools > Authentication
RESEND_API_KEY=                 # transactional email
EMAIL_FROM=noreply@hijibusy.com.bd
```

**Worker bindings** (`worker/wrangler.toml`):
```
DB       → D1 database hijibusy-orders
ASSETS   → R2 bucket  hijibusy-products
```

**Site (Cloudflare Pages) variables** — client-side only:
```
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=
NEXT_PUBLIC_PADDLE_PRICE_ID=    # Starter Kit price ID
```

There is no `DATABASE_URL` and no server-side storage credential anywhere in
the site: the static site holds only the Paddle.js client token, and all
server-side state is D1/R2 behind the Worker.

---

## Security requirements (non-negotiable)

1. **Always verify Paddle webhook signatures.** HMAC-SHA256 over `ts:body`, compared in constant time, and the `ts` is rejected when older than 5 minutes. Never process a webhook without this — an attacker can POST fake `transaction.completed` events to grant free downloads.
2. **Never grant access on browser redirect alone.** Only the Worker creates an order. The checkout success page shows a "check your email" message — it does not deliver files directly.
3. **Idempotency.** Check `transaction_id` before creating an order. Paddle may retry webhooks — processing twice must not deliver twice. The retry path is also the email recovery path (resend only while `email_sent = 0`).
4. **Download URL security.** Tokens are 32 random bytes (64 hex chars). URLs expire after 72 hours and allow 3 downloads.
5. **Never log customer payment details.** Log order IDs, product IDs and statuses only.
6. **Unknown product must 404 loudly.** A `transaction.completed` whose `product_id` has no active row in `products` is logged with the id and rejected — it never creates a dangling paid order.
7. **Use Paddle Sandbox** for all testing — never test against the production environment with real cards.

---

## Steps to activate integration

1. ☐ Sign up for a Paddle account at [paddle.com](https://www.paddle.com/)
2. ☐ Complete KYB (Know Your Business) verification — have trade licence ready
3. ☐ Create the Starter Kit product in Paddle Catalog → add price (USD one-time) → copy the real `pro_...` product ID
4. ☐ Create the Cloudflare D1 database and R2 bucket, fill `database_id` in `worker/wrangler.toml`, apply `worker/schema.sql`, replace the placeholder product row
5. ☐ Set the four Worker secrets (`wrangler secret put …`)
6. ☐ Upload the Starter Kit zip to R2 under the exact `r2_key` from the products row
7. ☐ Attach the `api.hijibusy.com.bd` custom domain to the Worker, configure the Paddle webhook endpoint
8. ☐ Set SPF/DKIM for the domain so the delivery email does not land in spam
9. ☐ Test the full purchase flow in Paddle Sandbox end to end
10. ☐ Founder approval before going live

---

## Resources

- [Paddle getting started](https://developer.paddle.com/get-started/overview)
- [Paddle.js checkout overlay](https://developer.paddle.com/paddlejs/overview)
- [Webhook signature verification](https://developer.paddle.com/webhooks/signature-verification)
- [Paddle sandbox testing](https://developer.paddle.com/concepts/sandbox)
- [Cloudflare D1 documentation](https://developers.cloudflare.com/d1/)
- [Cloudflare R2 documentation](https://developers.cloudflare.com/r2/)
- [Resend transactional email](https://resend.com/docs)
