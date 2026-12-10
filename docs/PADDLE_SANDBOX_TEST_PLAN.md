# Paddle Sandbox Test Plan

**Acceptance bar for the HijiBusy commerce Worker** (`docs/paddle-worker/src/index.ts`).

This plan covers testing in the Paddle Sandbox environment before any live sale.
No real money. No production deploys. All work happens in the sandbox.

Worker under test:

- `POST /webhooks/paddle` — signature verification, idempotency, order creation
- `GET /download/:token` — token validity, expiry, download limit, file delivery

---

## 1. Sandbox account setup

1. Sign up at [Paddle sandbox](https://sandbox-login.paddle.com/signup) (separate from the live account).
2. Enter personal and business details. Sandbox needs no website approval.
3. Sandbox credentials are different from live:
   - API key contains `_sdbx`
   - Client-side token prefixed `test_`
   - Sandbox API base: `https://sandbox-api.paddle.com`
4. Sandbox email delivery: only addresses on the account's registered domain
   receive mail; everything else is forwarded to the main account address.
   Free addresses (gmail, hotmail) always forward.
   Source: [Paddle sandbox docs](https://developer.paddle.com/sdks/sandbox)

## 2. Sandbox product and price creation

1. In the sandbox dashboard: **Catalog → Products → New product**.
2. Product: "HijiBusy AI Automation Starter Kit" (digital product).
3. Add a price: one-time, USD, e.g. $29.
4. Note the IDs:
   - `pro_...` product id — map to the R2 file key in the Worker's
     `getFileKey()` before download tests.
   - `pri_...` price id — used by the checkout button.
5. Upload the Starter Kit zip to the Cloudflare R2 bucket and set the
   product-id → file-key entry in `getFileKey()`.

## 3. Webhook endpoint configuration

1. In the sandbox dashboard: **Developer Tools → Notifications → New destination**.
2. URL: `https://api.hijibusy.com.bd/webhooks/paddle` (the deployed Worker),
   or `http://localhost:8787/webhooks/paddle` for a local `wrangler dev` run.
3. Subscribe at least to: `transaction.completed`, `transaction.updated`,
   `adjustment.created` (refunds).
4. Copy the **webhook secret** from the destination's settings and set it as
   the Worker's `PADDLE_WEBHOOK_SECRET`.
5. Sandbox retries a failed webhook 3 times within ~2 minutes — the endpoint
   must answer 2xx within 5 seconds.

## 4. Test cards (Paddle sandbox)

Sandbox rejects real card numbers. Use these ([source](https://developer.paddle.com/sdks/sandbox)):

| Card | Number |
|---|---|
| Valid Visa debit | 4000 0566 5566 5556 |
| Valid, no 3DS | 4242 4242 4242 4242 |
| Valid, with 3DS | 4000 0038 0000 0446 |
| Declined | 4000 0000 0000 0002 |
| Success then decline | 4000 0027 6000 3184 |

Any cardholder name; any future expiry. Test cards never work in live.

## 5. Local unit test (no Paddle needed)

The Worker's HMAC verification is mirrored in
`test/worker/verify-signature.js` and tested by
`test/worker/verify-signature.test.js` (plain Node, no dependencies).

```powershell
node test\worker\verify-signature.test.js
```

Covers: valid signature passes, tampered body fails, tampered signature fails,
missing timestamp fails, missing h1 fails, wrong secret fails.

## 6. Local Worker run (wrangler dev) — procedure

Prerequisites: Node 18+, `wrangler` available via `npx` in
`docs/paddle-worker/`.

1. Create `docs/paddle-worker/.dev.vars` (never commit real secrets; test
   values only — see `.dev.vars.example` in the same directory):

   ```
   PADDLE_WEBHOOK_SECRET=<any test string, e.g. paddle_sandbox_test_secret>
   PADDLE_API_KEY=test_sdbx_placeholder
   RESEND_API_KEY=test_placeholder
   EMAIL_FROM=noreply@hijibusy.com.bd
   ```

2. Ensure `wrangler.toml` binds a local D1 database. `wrangler dev` runs D1
   in local mode by default (Miniflare); apply the schema first:

   ```powershell
   npx wrangler d1 execute hijibusy-orders --local --file=schema.sql
   ```

3. Start the dev server from `docs/paddle-worker/`:

   ```powershell
   npx wrangler dev
   ```

4. Send a mock signed webhook:

   ```powershell
   node ..\..\test\worker\send-webhook.mjs --url http://localhost:8787/webhooks/paddle --secret paddle_sandbox_test_secret
   ```

5. Expected: HTTP 200, order row in local D1, "Order created" log line.
6. Send the same event again (same `txn_...` id): expect HTTP 200 and a
   "Duplicate webhook" log, with only one order row (idempotency).
7. Send with a wrong secret (`--secret wrong`): expect HTTP 401.
8. Inspect D1: `npx wrangler d1 execute hijibusy-orders --local
   --command "SELECT transaction_id, customer_email, download_count FROM orders"`.

If the download file map is empty (no R2 product entries yet), expect the
order/email steps to work and the download to 404 on file mapping — that is
correct until `getFileKey()` is filled.

If `wrangler dev` cannot run (memory, install), the unit test plus this
documented procedure is the fallback; run the same cases against the
deployed sandbox Worker once it is live.

## 7. End-to-end sandbox test cases

Run after the Worker is deployed and the sandbox destination points at it.

### 7.1 Signature verification

| # | Case | Steps | Expected |
|---|------|-------|----------|
| S1 | Valid signature | Sandbox checkout with card 4242 4242 4242 4242 fires a real signed webhook | HTTP 200; order created |
| S2 | Tampered body | `send-webhook.mjs --tamper` (body changed after signing) | HTTP 401 |
| S3 | Missing signature | POST the same body with no `paddle-signature` header | HTTP 401 |
| S4 | Wrong secret | `send-webhook.mjs --secret wrong` against the deployed URL | HTTP 401 |

### 7.2 Idempotency

| # | Case | Steps | Expected |
|---|------|-------|----------|
| I1 | Duplicate transaction | Send the same signed `transaction.completed` twice (same `txn_` id) | First: order created. Second: 200, no new order |
| I2 | Paddle retry | Sandbox retries the webhook after a 5xx; fix before 3rd retry | Exactly one order |

### 7.3 Order record creation

| # | Case | Steps | Expected |
|---|------|-------|----------|
| O1 | Fields stored | Complete a sandbox checkout; query D1 | transaction_id, customer_email, product_id/name, amount, currency, paddle_status='completed', download_token (64 hex), download_count=0, download_limit=3, download_expiry ≈ +72h |
| O2 | Amount conversion | Choose a $29.00 price | `amount_usd` = 29 (cents/100) |
| O3 | No customer email | `send-webhook.mjs --no-email` | HTTP 400, no order |

### 7.4 Digital delivery

| # | Case | Steps | Expected |
|---|------|-------|----------|
| D1 | Valid download | GET `/download/<token>` with count < limit, not expired | 200, zip file, count +1 |
| D2 | Download limit | GET the token 4 times | 4th: HTTP 403 "limit reached" |
| D3 | Token expiry | Manually set `download_expiry` in D1 to a past time; GET | HTTP 410 "expired" |
| D4 | Unknown token | GET `/download/<random 64 hex>` | HTTP 404 |
| D5 | Short token | GET `/download/abc` | HTTP 400 |
| D6 | Delivery email | After a sandbox purchase | Resend email with download URL; sandbox forwards non-domain addresses to the main account email |

### 7.5 Refund path (follow-up)

| # | Case | Steps | Expected |
|---|------|-------|----------|
| R1 | Refund | Sandbox refunds are auto-approved every ~10 min; trigger from dashboard | `adjustment.created` arrives; Worker acks (200) — status update is a future enhancement |

## 8. Go-live gate (out of scope here)

Unit + sandbox cases all green → founder sign-off → swap `_sdbx`/`test_`
credentials for live ones, recreate catalog and notification destination in
the live account, re-run S1/I1/O1/D1 against production with a real card.

---

Sources: [Paddle sandbox](https://developer.paddle.com/sdks/sandbox),
[webhook signature verification](https://developer.paddle.com/webhooks/signature-verification).
