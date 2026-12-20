# QuantumShield Validation Prototype — Specification

**Version:** 1.0.0-prototype  
**Branch:** feat/quantumshield-prototype  
**Date:** 2026-12-16  
**Status:** Round 1 — Validate demand before full build

---

## Purpose

This document defines the scope, behaviour, and acceptance criteria for the QuantumShield
validation prototype. The prototype exists to answer one question:

> Do real visitors to hijibusy.com.bd want a tool that shows them their TLS/PQC posture?

It is **not** the product. It is the smallest thing that proves demand. Nothing in this
prototype should be taken as a commitment to a particular technical approach for the
full six-module SaaS.

---

## What the prototype does

| Capability | Detail |
|---|---|
| Domain scan | User enters a domain; a Cloudflare Worker makes a passive HEAD/GET request to `https://<domain>` and reads TLS metadata from the `cf` properties on the response |
| TLS metadata | TLS version (`cf.tlsVersion`), cipher suite (`cf.tlsCipher`) from Cloudflare Workers runtime |
| PQC grade | A–F computed from TLS version and cipher string; see grading table below |
| Result card | Displays domain, timestamp, TLS version, cipher, inferred certificate/key exchange type, grade badge, plain-English explanation |
| Email capture | FormSubmit.co form — zero-infrastructure, no database, forwards submission to hello@hijibusy.com.bd |
| Resources link | Links to existing /resources page |

### PQC Grading Table

| Grade | Label | Condition |
|---|---|---|
| A | Hybrid PQC Active | TLS 1.3 + cipher contains X25519Kyber768, MLKEM, or X25519+MLKEM |
| B | PQC-Ready | TLS 1.3 + cipher is ECDHE or X25519-based |
| C | Upgrade Needed | TLS 1.3 + cipher is RSA or DHE |
| D | Vulnerable | TLS 1.2 |
| F | Critical Risk | TLS 1.1 or below, or connection fails |

---

## What the prototype deliberately does NOT do

| Deferred item | Why |
|---|---|
| Raw TCP/TLS socket inspection (full cert chain, SANs, OCSP, CT logs) | Workers runtime has no raw socket API; would require a separate always-on service |
| Certificate expiry via OCSP/CT | Not exposed through Workers `cf` properties; deferred to Phase 1 paid tier |
| Authentication / user accounts | No demand signal yet |
| Database (scan history, user records) | Not needed to prove demand |
| Paid tiers / billing | Paddle or Stripe integration deferred until demand is confirmed |
| AI-powered recommendations | Deferred to Phase 1 |
| Six-module SaaS architecture | Architecture doc covers this; prototype only proves one module (passive scan) |
| Deploying the Cloudflare Worker | Founder deploys after reviewing this PR |
| Bengali localisation of the QuantumShield page | Deferred; target audience is global/technical, English-first |

---

## Technical approach

### Site integration
- The `/quantumshield` page lives inside the existing Next.js 15.5.29 static-export site at `app/quantumshield/page.tsx`.
- It follows the existing pattern: a server component (`page.tsx`) that exports metadata and renders a client component (`QuantumShieldClient.tsx`).
- No new dependencies are added to the Next.js app.
- The page is fully static; interactivity is in the client component via React state.

### Scan backend: Cloudflare Worker
- Lives in `quantumshield-worker/` — a **separate directory**, not part of the Next.js app.
- Accepts `POST /scan` with `{"domain": "example.com"}`.
- Uses `fetch()` from the Workers runtime to make a HEAD request to `https://<domain>`.
- Reads `response.cf.tlsVersion` and `response.cf.tlsCipher` (available in Cloudflare Workers runtime; not available in Node.js or other runtimes).
- Returns JSON: `{domain, tls_version, cipher, cert_algorithm, key_exchange, grade, grade_label, explanation, scanned_at}`.
- CORS allows `https://hijibusy.com.bd` and `http://localhost:3000`.
- Rate limiting: simple in-memory per-IP counter (10 req/hour). Note: in-memory state resets on Worker restarts and does not share across Worker instances. Cloudflare's paid Rate Limiting product is needed for production-grade limiting.

### Email capture
- Uses [FormSubmit.co](https://formsubmit.co) — a free service that forwards HTML form POSTs to an email address.
- No database, no server, no credentials required.
- The form action is `https://formsubmit.co/hello@hijibusy.com.bd`.
- FormSubmit sends a one-time activation email on first submission; the founder confirms it.

### Worker `cf` property limitations
The Cloudflare Workers `fetch()` response exposes `cf.tlsVersion` and `cf.tlsCipher` for
the **outbound connection the Worker makes to the target domain**. This reflects what
Cloudflare's edge negotiated with the target, which is a good proxy for the target's
TLS capabilities but is not identical to what a browser client would negotiate.
Certificate-level metadata (issuer, expiry, public key algorithm) is **not** exposed by
the Workers runtime; the prototype infers the certificate algorithm from the cipher suite
string as a best-effort approximation and documents this clearly in the result card.

---

## File layout

```
app/quantumshield/
  page.tsx                   Next.js route + metadata
  QuantumShieldClient.tsx    Interactive client component

quantumshield-worker/
  src/index.ts               Worker source
  wrangler.toml              Worker config (name, routes, vars)
  package.json
  tsconfig.json
  README.md                  Deployment instructions for founder

docs/quantumshield/
  PROTOTYPE_SPEC.md          This file
```

---

## Definition of done (this PR)

1. `docs/quantumshield/PROTOTYPE_SPEC.md` exists (this file).
2. `app/quantumshield/page.tsx` and `QuantumShieldClient.tsx` compile without TypeScript errors.
3. `npx next build` passes with zero errors.
4. `quantumshield-worker/` directory exists with all four source files.
5. A non-draft PR is open on GitHub titled "feat: QuantumShield validation prototype".

**Not included in this PR's definition of done:**
- Worker deployed (founder deploys after review)
- Live end-to-end scan working (requires Worker deployment)
- FormSubmit activation (requires first real submission)

---

## Success criteria for validation (post-deployment)

The founder should consider demand validated if, within 30 days of deployment:

- ≥ 50 unique domains scanned
- ≥ 10 email captures on the notification form
- ≥ 1 inbound message via WhatsApp or email referencing QuantumShield

If those thresholds are not met, pivot or defer before building Phase 1.

---

## Next steps (if demand validated)

Refer to `docs/quantumshield/ARCHITECTURE.md` (branch `feat/quantumshield-architecture`)
for the full six-module SaaS design.

Immediate Phase 1 priorities:
1. Deploy Worker to `api.hijibusy.com.bd/quantumshield/scan`
2. Add certificate expiry via a separate HTTPS cert-info endpoint
3. Implement scan history with Cloudflare KV (no database needed for MVP tier)
4. Add Paddle Billing for a Pro tier with deeper scan reports
