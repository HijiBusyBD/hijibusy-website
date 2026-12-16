# QuantumShield — Architecture Corrections and Blocker Resolutions

**Document:** ARCHITECTURE_CORRECTIONS  
**Round:** 0 → 1 transition  
**Status:** Accepted  
**Source:** PLAN_REVIEW_R0.md blockers B-1 through B-7  
**Date:** 2026-12-16

---

## Purpose

PLAN_REVIEW_R0.md identified seven blockers that must be resolved before Round 1 build work begins. This document records the decision for each blocker and supersedes any conflicting statements in the Phase 0 documents.

---

## Decisions

### B-1 — Tier Name Alignment

**Blocker:** ARCHITECTURE.md §3.4 rate-limit table uses "Professional" for the $99/mo tier, but COMMERCIALIZATION.md names that tier "Business." The $29/mo tier is named "Professional" in COMMERCIALIZATION.md but is absent from the architecture table.

**Decision:** Use the COMMERCIALIZATION.md tier names throughout all technical documents. The canonical four-tier lineup is:

| Tier | Price | Domains | Scan Cadence |
|---|---|---|---|
| Free | $0 | 3 | On-demand only |
| Professional | $29/mo | 5 | Weekly scheduled |
| Business | $99/mo | 25 | Daily scheduled |
| Enterprise | Custom | Unlimited | Custom |

**Action required:** Update ARCHITECTURE.md §3.4 rate-limit table to reflect the four tiers and domain/cadence columns above. The word "Professional" in that table currently maps to what is now "Business"; the new "Professional" tier ($29/mo, 5 domains, weekly scans) must be inserted between Free and Business.

---

### B-2 — PDF Export Tier

**Blocker:** ARCHITECTURE.md describes a PDF export feature but does not specify which tiers receive it or what format the Free tier gets.

**Decision:**

- **Free tier:** Receives a watermarked PDF. The watermark text is "DRAFT — Upgrade for full report" and is applied by WeasyPrint at render time.
- **Professional and above:** Receive a clean, unbranded PDF with no watermark.

**Implementation notes:**

- The report template is authored in HTML/CSS first. WeasyPrint consumes this HTML template to produce the PDF output.
- A separate Markdown renderer strips the HTML tags from the same template to produce the Markdown report output. This keeps a single source of truth for report content.
- The Jinja2 template receives a `tier` variable. When `tier == "free"`, the template injects a watermark `<div>` that WeasyPrint renders as a full-page overlay.

---

### B-3 — Paddle Billing Event Handler

**Blocker:** ARCHITECTURE.md does not include a webhook endpoint or a `subscriptions` table. Without them, Paddle payment events cannot update user tier state.

**Decision:** Add the following to the architecture:

**New endpoint:** `POST /api/v1/webhooks/paddle`

Responsibilities:
1. Verify the Paddle HMAC-SHA256 signature against `PADDLE_WEBHOOK_SECRET`.
2. Parse the event type (`subscription.created`, `subscription.updated`, `subscription.cancelled`, `subscription.past_due`).
3. Upsert the `subscriptions` row for the matching `paddle_subscription_id`.
4. Derive the tier from the `price_id` via the static `PADDLE_PRICE_TIER_MAP` config.
5. Set `organizations.tier` to the derived tier.
6. Return HTTP 200 on success; return HTTP 400 on signature failure (Paddle will retry).

**New table:** `subscriptions`

```sql
CREATE TABLE subscriptions (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    org_id                  UUID NOT NULL REFERENCES organizations(id),
    paddle_subscription_id  TEXT NOT NULL UNIQUE,
    paddle_customer_id      TEXT NOT NULL,
    price_id                TEXT NOT NULL,
    tier                    TEXT NOT NULL CHECK (tier IN ('free','professional','business','enterprise')),
    status                  TEXT NOT NULL CHECK (status IN ('active','cancelled','past_due','paused')),
    current_period_end      TIMESTAMPTZ,
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

The `price_id → tier` mapping is stored in application config (environment variable `PADDLE_PRICE_TIER_MAP` as a JSON object), not hardcoded in SQL, so it can be updated without a schema migration when Paddle prices change.

---

### B-4 — HNDL Sensitivity Label

**Blocker:** The HNDL (Handshake Non-Disclosure Level) score formula in ARCHITECTURE.md references a sensitivity label but does not define the default or the mechanism by which it is set.

**Decision:**

- **Default sensitivity label:** `general_business` (medium sensitivity). This default is applied automatically when no label has been configured for a domain. All Free tier scans use this default.
- **Override mechanism:** Professional and above can set a custom sensitivity label per domain in the domain settings UI. The label is stored in the `domains.sensitivity_label` column.
- **Allowed values:** `personal_data` | `financial` | `healthcare` | `general_business` | `public`
- **HNDL formula:** Uses the domain's effective sensitivity label (custom if set, otherwise default) as a multiplier weight. Higher-sensitivity labels increase the HNDL score for the same TLS configuration, reflecting the greater risk of exposure.

---

### B-5 — Validation Prototype vs. Full Architecture

**Blocker:** PLAN_REVIEW_R0.md presents two paths: Path A (validation prototype first) and Path B (full six-module SaaS build). The architecture as written assumes Path B scope.

**Decision:** **Path A — validation prototype first.**

Round 1 builds a lightweight validation prototype with the following scope:
- Passive TLS certificate inspection for a single domain (no login required).
- A result card showing the certificate summary and a basic HNDL score.
- An email capture form on the result card for lead generation.

The full six-module SaaS architecture (inventory, scheduler, alerting, billing, multi-tenant RBAC, PDF export) is **Phase 2 scope** and will not be built in Round 1. The Phase 0 architecture documents remain as the target-state design for Phase 2.

Round 1 deliverables will reference this document to confirm that prototype decisions are intentionally narrower than the full architecture.

---

### B-6 — Threat Model

**Blocker:** ARCHITECTURE.md does not include a threat model. For a security product, the absence of a documented threat model is a credibility and design risk.

**Decision:** A dedicated threat model document (`THREAT_MODEL.md`) will be produced as a parallel work item in Round 1. It will cover:
- Trust boundaries (public scanner endpoint, authenticated API, Paddle webhook, database).
- Attack surfaces (certificate data spoofing, webhook replay, tenant isolation, scan abuse).
- Mitigations (HMAC verification, rate limiting, input validation, row-level security).

Once merged, ARCHITECTURE.md will be updated to reference `THREAT_MODEL.md` in the Security section.

---

### B-7 — Free Scan vs. Ownership Verification

**Blocker:** ARCHITECTURE.md requires ownership verification (DNS TXT or `.well-known` file) before any scan. This creates friction for the public free scan, which is meant to be low-barrier.

**Decision:** Ownership verification is **not required** for the public free scan.

**Rationale:** The free scan is a passive, read-only TLS certificate inspection. It connects to port 443 of the target domain and reads the TLS certificate the server publicly presents to any client. This is equivalent to running `openssl s_client -connect domain:443`. No authentication, no crawling, no active probing. The certificate is public information by design.

**Verification requirements by action:**

| Action | Ownership verification required? |
|---|---|
| Single on-demand free scan | **No** |
| Adding a domain to persistent inventory | **Yes** |
| Enabling scheduled/recurring scans | **Yes** |
| Enabling alert notifications | **Yes** |

**Verification methods (when required):** DNS TXT record or `.well-known/quantumshield-verify.txt` file, consistent with ARCHITECTURE.md §4.2.

---

## Summary of Changes to Phase 0 Documents

| Document | Section | Change |
|---|---|---|
| ARCHITECTURE.md | §3.4 rate-limit table | Add Professional tier; rename "Professional" to "Business"; add domain counts and cadence |
| ARCHITECTURE.md | PDF export | Add Free watermark / paid clean PDF distinction |
| ARCHITECTURE.md | §4 or new §5 | Add `POST /api/v1/webhooks/paddle` endpoint and `subscriptions` table |
| ARCHITECTURE.md | HNDL formula | Document default sensitivity label and per-domain override |
| ARCHITECTURE.md | §4.2 ownership | Clarify free scan exemption; scope verification to recurring/inventory/alerts |
| ARCHITECTURE.md | Security | Add forward reference to THREAT_MODEL.md (once produced) |

Changes to ARCHITECTURE.md will be made in a subsequent PR. This document serves as the authoritative decision record until those edits are merged.

---

*End of ARCHITECTURE_CORRECTIONS.md*
