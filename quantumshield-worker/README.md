# QuantumShield Scanner — Cloudflare Worker

Passive TLS inspection Worker for the QuantumShield prototype on hijibusy.com.bd.

## What it does

Accepts `POST /scan` with `{"domain": "example.com"}`, makes a HEAD request to
`https://<domain>` via Cloudflare's Workers runtime, reads the TLS metadata
available from the `cf.tlsVersion` and `cf.tlsCipher` response properties, and
returns a graded JSON result.

## Known runtime limitations

- `cf.tlsVersion` and `cf.tlsCipher` reflect the TLS session **between the
  Worker and the origin** — not between the end-user's browser and the origin.
- Certificate details (subject, expiry, public-key algorithm) are **not
  available** from Workers `fetch()`. The Worker returns
  `"Not available (Workers runtime limitation)"` for `cert_expiry`.
  A production upgrade should call the [crt.sh API](https://crt.sh) or a
  dedicated certificate-inspection service.
- In-memory rate limiting resets on Worker isolate restarts. Use Cloudflare KV
  or Durable Objects for persistent rate limiting in production.

## Deployment (founder step — do not deploy from PR review)

1. Install dependencies:
   ```
   npm install
   ```

2. Authenticate wrangler:
   ```
   npx wrangler login
   ```

3. Deploy to Cloudflare:
   ```
   npx wrangler deploy
   ```
   Wrangler will print the Worker URL, e.g.:
   `https://quantumshield-scanner.<your-account>.workers.dev`

4. Update the `WORKER_URL` constant in
   `app/quantumshield/QuantumShieldClient.tsx` with the deployed URL.

5. Add the production origin `https://hijibusy.com.bd` to `ALLOWED_ORIGINS`
   in `src/index.ts` (already there by default).

## Local development

```
npm install
npx wrangler dev
```

The Worker listens on `http://localhost:8787` by default.

Test with curl:
```bash
curl -X POST http://localhost:8787/scan \
  -H "Content-Type: application/json" \
  -d '{"domain": "cloudflare.com"}'
```

## API

### POST /scan

**Request body:**
```json
{ "domain": "example.com" }
```
Protocols (`https://`), paths, and ports are stripped automatically.

**Response (200):**
```json
{
  "domain": "example.com",
  "tls_version": "TLSv1.3",
  "cipher": "TLS_AES_256_GCM_SHA384",
  "cert_algorithm": "Unknown (TLS 1.3 cipher suite does not encode auth algorithm)",
  "key_exchange": "Ephemeral (TLS 1.3 — exact algorithm not encoded in suite name)",
  "signature_algorithm": "Unknown",
  "cert_expiry": "Not available (Workers runtime limitation)",
  "grade": "B",
  "grade_label": "PQC-Upgradeable",
  "explanation": "Your site uses TLS 1.3 ...",
  "scanned_at": "2026-12-16T17:00:00.000Z"
}
```

**Grades:**
| Grade | Meaning |
|-------|---------|
| A | TLS 1.3 + hybrid PQC key exchange (X25519+ML-KEM-768) |
| B | TLS 1.3 + ECDHE/X25519 — PQC-upgradeable by provider |
| C | TLS 1.3 + classical-only (RSA/DHE) key exchange |
| D | TLS 1.2 |
| F | TLS 1.1 or below, or connection failed |

**Error responses:** 400 (bad input), 404 (wrong path), 429 (rate limited).

## CORS

Allowed origins: `https://hijibusy.com.bd`, `http://localhost:3000`.
