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
Paddle fires webhook → POST /api/webhooks/paddle
  - Event: transaction.completed
  - Payload: transaction ID, customer email, product ID, price, status
        │
        ▼
HijiBusy webhook handler (server-side)
  1. Verify Paddle webhook signature (REQUIRED — never skip)
  2. Check idempotency: has this transaction_id been processed?
  3. Create order record in database
  4. Generate signed download URL (time-limited, single-use or N-use)
  5. Send delivery email with download link
  6. Return HTTP 200 to Paddle
        │
        ▼
Customer receives email → clicks download link → receives files
```

---

## Files to create (when integration begins)

### 1. Paddle checkout button — client component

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

### 2. Server-side webhook handler

**Path:** `app/api/webhooks/paddle/route.ts`

```ts
// POST /api/webhooks/paddle
// Receives Paddle webhook events
// MUST verify signature before processing
//
// Required server env vars:
// PADDLE_WEBHOOK_SECRET=    # from Paddle dashboard > Notifications > Webhook
// PADDLE_API_KEY=           # from Paddle dashboard > Developer Tools > Authentication (server-side key)
//
// Paddle webhook signature verification:
// https://developer.paddle.com/webhooks/signature-verification
//
// Key logic:
// 1. Read raw request body (not parsed JSON — needed for signature verification)
// 2. Verify HMAC-SHA256 signature using PADDLE_WEBHOOK_SECRET
// 3. Parse event type and data
// 4. For transaction.completed: create order, generate download URL, send email
// 5. Return 200 immediately — Paddle will retry on non-200
// 6. Use idempotency check on transaction.id to prevent duplicate delivery
```

### 3. Download link generation

**Path:** `lib/download.ts`

```ts
// Generate a time-limited signed URL for digital product delivery
// Options:
//   A. Cloudflare R2 + signed URL (recommended — integrates with existing Cloudflare setup)
//   B. AWS S3 presigned URL (if AWS is used)
//   C. Custom HMAC-signed URL to a Next.js route handler
//
// Recommended: Cloudflare R2 (zero egress fees, same Cloudflare account)
// Files stored in R2 bucket, served via signed URL with 24-72 hour expiry
// Customer gets N download attempts (e.g. 3) tracked in database
```

### 4. Order database schema (Supabase / PostgreSQL)

```sql
-- Orders table
CREATE TABLE orders (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_id  TEXT UNIQUE NOT NULL,     -- Paddle transaction ID (idempotency key)
  customer_email  TEXT NOT NULL,
  product_id      TEXT NOT NULL,            -- Paddle price/product ID
  product_name    TEXT NOT NULL,
  amount_usd      NUMERIC(10,2),
  currency        TEXT,
  paddle_status   TEXT,                     -- completed | refunded | disputed
  download_token  TEXT UNIQUE,              -- random token for download URL
  download_count  INTEGER DEFAULT 0,
  download_limit  INTEGER DEFAULT 3,
  download_expiry TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT now(),
  updated_at      TIMESTAMPTZ DEFAULT now()
);

-- Index for download link lookup
CREATE INDEX orders_download_token_idx ON orders (download_token);
```

---

## Environment variables — full list

```
# Paddle (server-side — never expose to browser)
PADDLE_API_KEY=
PADDLE_WEBHOOK_SECRET=
PADDLE_ENVIRONMENT=sandbox   # change to production when live

# Paddle (client-side — safe to expose)
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=
NEXT_PUBLIC_PADDLE_PRICE_ID=         # Starter Kit price ID

# Storage (for download files)
# Option A: Cloudflare R2
CLOUDFLARE_R2_ACCOUNT_ID=
CLOUDFLARE_R2_ACCESS_KEY_ID=
CLOUDFLARE_R2_SECRET_ACCESS_KEY=
CLOUDFLARE_R2_BUCKET_NAME=

# Database
DATABASE_URL=                         # Supabase / PostgreSQL connection string

# Email delivery (transactional)
RESEND_API_KEY=                       # or POSTMARK_API_TOKEN=
EMAIL_FROM=noreply@hijibusy.com.bd
```

---

## Security requirements (non-negotiable)

1. **Always verify Paddle webhook signatures.** Never process a webhook without signature verification — an attacker can POST fake `transaction.completed` events to grant free downloads.
2. **Never grant access on browser redirect alone.** Only the server-side webhook creates an order. The checkout success page shows a "check your email" message — it does not deliver files directly.
3. **Idempotency.** Check `transaction_id` before creating an order. Paddle may retry webhooks — processing twice must not deliver twice.
4. **Download URL security.** Tokens must be cryptographically random (at least 32 bytes). URLs must expire. Limit download attempts (e.g. 3).
5. **Never log customer payment details.** Log order IDs and statuses only.
6. **Use Paddle Sandbox** for all testing — never test against the production environment with real cards.

---

## Steps to activate integration

1. ☐ Sign up for a Paddle account at [paddle.com](https://www.paddle.com/)
2. ☐ Complete KYB (Know Your Business) verification — have trade licence ready
3. ☐ Create a Product in Paddle Catalog → add price (USD one-time)
4. ☐ Set up Cloudflare R2 bucket for file storage
5. ☐ Set up Supabase (or PostgreSQL) database
6. ☐ Choose transactional email provider (Resend or Postmark)
7. ☐ Set all environment variables in Cloudflare Pages dashboard
8. ☐ Implement and test webhook handler in Paddle Sandbox
9. ☐ Upload Starter Kit files to R2 bucket
10. ☐ Test full purchase flow end-to-end in Sandbox
11. ☐ Switch PADDLE_ENVIRONMENT to production
12. ☐ Founder approval before going live

---

## Resources

- [Paddle getting started](https://developer.paddle.com/get-started/overview)
- [Paddle.js checkout overlay](https://developer.paddle.com/paddlejs/overview)
- [Webhook signature verification](https://developer.paddle.com/webhooks/signature-verification)
- [Paddle sandbox testing](https://developer.paddle.com/concepts/sandbox)
- [Cloudflare R2 documentation](https://developers.cloudflare.com/r2/)
- [Resend transactional email](https://resend.com/docs)
