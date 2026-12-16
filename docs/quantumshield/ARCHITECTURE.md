# HijiBusy QuantumShield — Phase 0 Technical Architecture

> **Document status**: Phase 0 — Design. No production systems exist yet.
> **Last updated**: 2026-12-16
> **Author**: Backend & Systems Architect, HijiBusy

---

## Table of Contents

1. [Product Overview](#1-product-overview)
2. [High-Level System Diagram](#2-high-level-system-diagram)
3. [Module A — Cryptographic Asset Discovery](#3-module-a--cryptographic-asset-discovery)
4. [Module B — PQC Readiness Assessment](#4-module-b--pqc-readiness-assessment)
5. [Module C — AI Cryptographic Intelligence](#5-module-c--ai-cryptographic-intelligence)
6. [Module D — PQC Laboratory](#6-module-d--pqc-laboratory)
7. [Module E — Migration Advisor](#7-module-e--migration-advisor)
8. [Module F — Monitoring and Reporting](#8-module-f--monitoring-and-reporting)
9. [Technology Stack Decisions](#9-technology-stack-decisions)
10. [Database Schema](#10-database-schema)
11. [API Contract](#11-api-contract)
12. [MVP Scope Boundary](#12-mvp-scope-boundary)
13. [Security Model](#13-security-model)
14. [Cost Estimate](#14-cost-estimate)

---

## 1. Product Overview

HijiBusy QuantumShield is a freemium SaaS platform that helps organizations understand and reduce their exposure to cryptographically-relevant quantum computers. It operates entirely in read and assessment mode — it never modifies a customer's production systems, and it does not issue certifications.

**What it does:**

| Capability | Description |
|---|---|
| Asset Discovery | TLS/certificate inventory of customer-submitted domains |
| PQC Readiness Assessment | Multi-dimension scoring against NIST FIPS 203/204/205 |
| AI Research Intelligence | Curated, sourced PQC research feed with LangGraph agent |
| PQC Laboratory | Sandboxed key-gen, sign, verify, and benchmarking for NIST algorithms |
| Migration Advisor | Prioritized migration plan from asset inventory + assessment |
| Monitoring | Continuous posture monitoring with configurable alerts |

**What it is NOT:**

- It does not scan domains the user does not own or control.
- It does not certify any organization as "quantum-safe."
- It does not modify production TLS configurations.
- It does not replace a qualified cryptographic auditor for regulated environments.

---

## 2. High-Level System Diagram

```mermaid
flowchart TD
    subgraph Client ["Client Layer"]
        UI["Next.js 15 Frontend\n(TypeScript + Tailwind)"]
    end

    subgraph API ["API Layer"]
        GW["FastAPI Gateway\n(auth, rate-limit, routing)"]
    end

    subgraph Workers ["Background Workers"]
        SW["Scanner Worker\n(Module A)"]
        AW["Assessment Worker\n(Module B)"]
        AI["AI Research Agent\n(Module C, LangGraph)"]
        LAB["Lab Worker\n(Module D, liboqs)"]
        MA["Migration Advisor\n(Module E)"]
    end

    subgraph Storage ["Storage Layer"]
        PG["PostgreSQL 16\n(pgvector extension)"]
        RD["Redis\n(job queue + rate-limit)"]
        FS["Object Storage\n(S3 / R2 — PDF reports)"]
    end

    subgraph External ["External Sources"]
        NIST["NIST CSRC API"]
        ARX["arXiv cs.CR"]
        IACR["IACR ePrint"]
        CVE["NVD CVE Feed"]
    end

    UI --> GW
    GW --> SW
    GW --> AW
    GW --> AI
    GW --> LAB
    GW --> MA
    SW --> PG
    AW --> PG
    AI --> PG
    LAB --> PG
    MA --> PG
    GW --> RD
    SW --> RD
    AI --> External
    GW --> FS
```

---

## 3. Module A — Cryptographic Asset Discovery

### 3.1 What to Check Per Domain Scan

Each TLS scan checks the following fields against the target domain on port 443 (and optionally other ports):

| Field | Detail |
|---|---|
| `tls_version` | TLSv1.2, TLSv1.3 (flag 1.0/1.1 as critical) |
| `cipher_suites` | Full negotiated suite + all advertised suites |
| `cert_algorithm` | RSA, ECDSA, Ed25519 — key size in bits |
| `key_exchange` | ECDHE curve (e.g. X25519), DHE group, or RSA key exchange |
| `signature_algorithm` | sha256WithRSAEncryption, ecdsa-with-SHA384, etc. |
| `san_list` | Subject Alternative Names |
| `cert_expiry` | Days until expiry; flag <30d as warning, <7d as critical |
| `issuer_cn` | Certificate issuer common name |
| `hsts_present` | Whether `Strict-Transport-Security` header is set |
| `hsts_max_age` | Max-age value in seconds |
| `ocsp_stapling` | Whether OCSP stapling is detected |
| `chain_depth` | Number of certificates in the chain |
| `chain_valid` | Whether chain verifies against system trust store |

### 3.2 Tool Selection: Python `ssl` vs `cryptography` vs `sslyze`

| Criterion | `ssl` (stdlib) | `cryptography` | `sslyze` |
|---|---|---|---|
| Cipher enumeration | No — only negotiated suite | No — parsing only | **Yes** — enumerates all supported suites |
| TLS version probing | No | No | **Yes** |
| OCSP stapling check | No | No | **Yes** |
| Certificate parsing | Basic | **Full** (extensions, SANs) | Good |
| Dependency footprint | Zero | Small | Larger (uses `nassl`) |
| Maintenance | Stdlib stable | Well-maintained | Active |
| Async support | No | No | Partial |

**Decision: `sslyze` as the primary scanner, `cryptography` for certificate parsing.**

Justification: `sslyze` is the only option that actively enumerates cipher suites and probes TLS version support — both required to assess classical algorithm exposure. The `cryptography` library parses the raw DER certificate to extract SANs, key sizes, and OID-mapped algorithm names with full fidelity. `ssl` alone cannot enumerate advertised suites and is insufficient for a readiness scanner.

### 3.3 Data Model — `scan_results` Table

See [Section 10.4](#104-scan_results) for the full schema. Key fields per scan record:

```
scan_id, domain_id, scanned_at, tls_version, cipher_suite_negotiated,
cipher_suites_supported (JSONB array), cert_algorithm, cert_key_bits,
key_exchange_method, key_exchange_curve, signature_algorithm,
san_list (JSONB), cert_expiry, cert_issuer, hsts_present, hsts_max_age,
ocsp_stapling, chain_depth, chain_valid, raw_cert_pem (TEXT),
scan_duration_ms, error (nullable TEXT)
```

### 3.4 Rate Limiting and Authorization Model

**Authorization rule:** Users may only scan domains that belong to their organization's verified domain list. Domain ownership verification is required before the first scan: a DNS TXT record (`quantumshield-verify=<token>`) or a file at `/.well-known/quantumshield-verify.txt`. This prevents unauthorized scanning of third-party domains.

**Rate limits (by tier):**

| Tier | Domains | Scans/domain/day | Concurrent scans |
|---|---|---|---|
| Free | 3 | 1 | 1 |
| Professional | 25 | 24 | 5 |
| Enterprise | Unlimited | Unlimited | 20 |

Limits are enforced at the API gateway using Redis sliding-window counters keyed by `org_id:resource:window`.

---

## 4. Module B — PQC Readiness Assessment

### 4.1 Scoring Dimensions

The assessment is **not** a single score. It reports five independent dimensions, each rated 0–100, plus a qualitative risk label (Critical / High / Medium / Low / Good).

| Dimension | What it measures | Weight in composite |
|---|---|---|
| Classical algorithm exposure | Presence of RSA/ECDSA key exchange and certificate algorithms vulnerable to Shor's algorithm | 30% |
| Hybrid TLS readiness | Whether TLS 1.3 is enforced and X25519MLKEM768 or similar hybrid KEMs are advertised | 20% |
| Certificate migration needed | Fraction of certificates using algorithms not in NIST PQC standards | 20% |
| Long-term confidentiality risk (HNDL) | Data sensitivity + TLS version + forward secrecy — does "harvest now, decrypt later" apply? | 20% |
| Cryptographic agility | Whether the system can be updated without full re-deployment (inferred from cipher suite diversity and cert renewal cadence) | 10% |

The composite (0–100) is computed as the weighted sum. It is displayed alongside all five dimension scores — never alone.

### 4.2 Scoring Logic

```
classical_exposure_score = f(cert_algorithm, key_exchange_method, cipher_suite_negotiated)
  RSA-2048 key exchange          -> 0   (critical)
  RSA-4096 key exchange          -> 20  (high)
  ECDH with NIST P-256           -> 40  (medium — Shor-vulnerable but harder)
  X25519 (no hybrid)             -> 60  (medium)
  X25519+ML-KEM-768 hybrid       -> 90  (low)
  Pure ML-KEM                    -> 100 (good, future)

hndl_score = f(data_sensitivity_label, tls_version, forward_secrecy)
  TLS 1.2 + no PFS               -> 0
  TLS 1.2 + PFS (ECDHE)          -> 40
  TLS 1.3 (always PFS)           -> 60
  TLS 1.3 + hybrid KEM           -> 90
```

### 4.3 Output Format

The assessment engine produces both JSON and Markdown.

**JSON (stored in `assessments.result_json`):**

```json
{
  "assessment_id": "uuid",
  "domain_id": "uuid",
  "scan_id": "uuid",
  "assessed_at": "ISO-8601",
  "composite_score": 47,
  "risk_label": "High",
  "dimensions": {
    "classical_exposure": { "score": 30, "label": "Critical", "detail": "RSA-2048 key exchange detected" },
    "hybrid_tls_readiness": { "score": 55, "label": "Medium", "detail": "TLS 1.3 present but no hybrid KEM" },
    "certificate_migration": { "score": 40, "label": "High", "detail": "RSA certificate, migration required" },
    "hndl_risk": { "score": 60, "label": "Medium", "detail": "TLS 1.3 with forward secrecy" },
    "crypto_agility": { "score": 50, "label": "Medium", "detail": "Single cipher suite advertised" }
  },
  "recommendations": [
    "Migrate key exchange to X25519+ML-KEM-768 hybrid",
    "Plan certificate algorithm migration to ML-DSA-65"
  ],
  "nist_references": ["FIPS 203", "FIPS 204", "SP 800-131A"]
}
```

**Markdown report**: generated from the JSON by a Jinja2 template, containing dimension tables, a plain-English summary of each finding, and the NIST references.

---

## 5. Module C — AI Cryptographic Intelligence

### 5.1 LangGraph Agent Workflow

```
research_ingestion -> extraction -> dedup_check -> embedding -> store
                                                               |
                              query_time:                      v
user_query -> retrieval -> comparison -> explanation -> recommendation -> response
```

**Nodes:**

| Node | Role |
|---|---|
| `research_ingestion` | Fetches new papers/advisories from NIST, arXiv, IACR, NVD on a schedule |
| `extraction` | Extracts title, abstract, algorithms mentioned, claim type, source URL, date |
| `dedup_check` | Checks pgvector for near-duplicate embeddings (cosine similarity > 0.97) |
| `embedding` | Embeds chunk with `text-embedding-3-small` (OpenAI) or `nomic-embed-text` (local) |
| `retrieval` | Retrieves top-k chunks by cosine similarity to user query |
| `comparison` | Compares retrieved claims across sources, flags conflicts |
| `explanation` | Generates plain-language summary of the retrieved evidence |
| `recommendation` | Maps evidence to actionable steps for the user's specific asset profile |

### 5.2 RAG Architecture

**Vector store selection:**

| Store | Pros | Cons | Decision |
|---|---|---|---|
| pgvector (PostgreSQL extension) | Same DB, no extra service, SQL joins with asset data | Slower ANN at scale (>1M vectors), limited index options | **Selected for MVP** |
| Chroma | Simple, embedded, no server | In-process only, no persistence guarantees across restarts | Ruled out |
| Qdrant | Fast, production-grade ANN, rich filtering | Extra service to run and maintain | Deferred to scale phase |

**Decision: pgvector for MVP.** The research corpus at MVP scale will be under 100k chunks. pgvector with an IVFFlat index (100 lists) is adequate. The join capability — linking article chunks directly to `assessments` and `domains` — is a significant advantage over a separate store.

**Embedding model:** `text-embedding-3-small` (1536 dims, OpenAI). Cost is approximately $0.02 per 1M tokens — negligible for a research corpus. Local fallback: `nomic-embed-text` via Ollama for cost-zero development.

**Chunking strategy:**
- Split by paragraph boundary first (preserving mathematical context).
- Max chunk size: 512 tokens, 50-token overlap.
- Each chunk stores: `article_id`, `chunk_index`, `section_heading`, `claim_type` (definition / result / recommendation / advisory).

### 5.3 Sources and Ingestion Schedule

| Source | Method | Schedule |
|---|---|---|
| NIST CSRC publications | NIST CSRC API (`/publications/search`) | Daily |
| arXiv cs.CR | arXiv API (`/query?search_query=cat:cs.CR`) | Daily |
| IACR ePrint | RSS feed (https://eprint.iacr.org/rss/) | Daily |
| NVD CVE feed | NVD REST API v2.0 (`/cves/2.0`) | Every 4 hours |
| Vendor advisories | Curated RSS list (OpenSSL, BoringSSL, AWS, Cloudflare) | Daily |

### 5.4 Mathematical Claim Handling

Claims from AI-generated summaries are tagged with a `verification_status` field:

| Status | Meaning |
|---|---|
| `verified_source` | Directly quoted or paraphrased from a retrieved source document with citation |
| `ai_inference` | AI-generated synthesis across multiple sources; not a direct quote |
| `unverified_claim` | No source retrieved — model generated from training data |

The UI renders `ai_inference` and `unverified_claim` with a visible badge. No mathematical claim is presented as fact without a `verified_source` citation. This is enforced at the response-assembly node in the LangGraph workflow by checking `citation_count > 0` before removing the badge.

### 5.5 Lean 4 / SageMath Integration (Experimental, Phase 2+)

For Phase 2, the extraction node may optionally pipe algorithm security reduction claims to a Lean 4 theorem-checker stub or a SageMath script for mechanical verification of concrete parameter claims (e.g., lattice dimension vs. estimated security level). This is deferred from MVP.

---

## 6. Module D — PQC Laboratory

### 6.1 Supported Algorithms

| Algorithm | NIST Standard | Parameter Sets |
|---|---|---|
| ML-KEM | FIPS 203 | 512, 768, 1024 |
| ML-DSA | FIPS 204 | 44, 65, 87 |
| SLH-DSA | FIPS 205 | sha2-128s, sha2-128f, sha2-192s, sha2-192f, sha2-256s, sha2-256f |
| X25519 | RFC 7748 | — (classical baseline) |
| X25519+ML-KEM-768 | IETF draft-ietf-tls-hybrid-design | Hybrid KEM |

### 6.2 Library Selection: liboqs vs. oqs-provider

| Criterion | liboqs Python bindings | oqs-provider for OpenSSL |
|---|---|---|
| Algorithm coverage | Full NIST PQC suite | Full NIST PQC suite |
| Integration effort | Python-native (`oqs-python` pip package) | Requires OpenSSL 3.x, provider registration |
| Hybrid KEM support | Manual composition required | Native via OpenSSL hybrid groups |
| Benchmarking | Direct Python timing, easy to instrument | Via `openssl speed` or custom harness |
| Sandboxing | Python process isolation | Shared OpenSSL state — harder to isolate |
| Maintenance | Open Quantum Safe project, active | Open Quantum Safe project, active |

**Decision: `oqs-python` (liboqs Python bindings) for MVP.**

Justification: Python-native integration means the lab worker runs entirely in a Python process with no OpenSSL provider configuration. Instrumentation (timing, memory profiling) is straightforward with `time.perf_counter_ns()` and `tracemalloc`. The hybrid KEM (X25519+ML-KEM-768) is composed manually, which is acceptable at MVP scale. The `oqs-provider` path is preferred for production TLS interoperability testing in Phase 2.

### 6.3 Exposed Operations

```
POST /lab/keygen         → { public_key_b64, secret_key_b64, keygen_time_ns, key_sizes }
POST /lab/encapsulate    → { ciphertext_b64, shared_secret_b64, encap_time_ns }
POST /lab/decapsulate    → { shared_secret_b64, decap_time_ns, match: bool }
POST /lab/sign           → { signature_b64, sign_time_ns, signature_size_bytes }
POST /lab/verify         → { valid: bool, verify_time_ns }
POST /lab/benchmark      → { algorithm, iterations, results: { ... } }
```

### 6.4 Benchmark Output Schema

```json
{
  "algorithm": "ML-KEM-768",
  "parameter_set": "768",
  "iterations": 1000,
  "results": {
    "keygen_ms_mean": 0.12,
    "keygen_ms_p99": 0.19,
    "encap_ms_mean": 0.14,
    "decap_ms_mean": 0.13,
    "public_key_bytes": 1184,
    "secret_key_bytes": 2400,
    "ciphertext_bytes": 1088,
    "memory_peak_kb": 48
  },
  "host_info": { "cpu": "...", "platform": "..." },
  "timestamp": "ISO-8601"
}
```

### 6.5 Sandbox Isolation

Each lab operation runs in a **separate subprocess** via Python `subprocess.run()` with:
- A 10-second hard timeout.
- No network access (via `seccomp` on Linux; process isolation on Windows/macOS).
- No filesystem writes outside `/tmp/qs-lab-{uuid}` (cleaned up after each run).
- Memory limit enforced via `resource.setrlimit(RLIMIT_AS)` on Linux.
- The lab worker never shares process memory with the main FastAPI process.

This prevents a malformed key or algorithm bug from affecting other users' requests.

---

## 7. Module E — Migration Advisor

### 7.1 Input

The advisor consumes:
1. The domain asset inventory from Module A (`scan_results` for all domains in the organization).
2. The readiness assessments from Module B (`assessments` table).

### 7.2 Output

A prioritized migration plan in JSON (stored in `migration_plans`) and rendered as Markdown.

**Migration plan structure:**

```
Phase 1 — Immediate (< 3 months)
  Item: Renew certificate with RSA-4096 or ECDSA P-384 (bridge step)
  Item: Enforce TLS 1.3 minimum
  Dependencies: none
  Compatibility: Chrome 70+, Firefox 63+, iOS 11+

Phase 2 — Short-term (3–12 months)
  Item: Enable X25519+ML-KEM-768 hybrid KEM in TLS configuration
  Dependencies: OpenSSL 3.3+ or BoringSSL, server restart
  Compatibility: Chrome 124+, Firefox 128+ (hybrid KEM support)

Phase 3 — Medium-term (12–36 months)
  Item: Migrate certificate to ML-DSA-65 when CA support is available
  Dependencies: CA/Browser Forum adoption, OS trust store updates
  Notes: Monitor NIST FIPS 204 CA rollout timeline
```

### 7.3 Algorithm Replacement Decision Tree

```
Is the current key exchange RSA static?
  YES → Replace immediately with ECDHE, then plan hybrid KEM
  NO  → Is it ECDHE with NIST P-curves?
         YES → Acceptable short-term; plan X25519+ML-KEM-768 hybrid
         NO  → Is it X25519 only?
                YES → Add ML-KEM-768 hybrid (server-side config change)
                NO  → Is it already hybrid or pure ML-KEM?
                       YES → Phase 3 cert migration only
```

### 7.4 Migration Plan Template Fields

| Field | Type | Description |
|---|---|---|
| `plan_id` | UUID | |
| `org_id` | UUID | |
| `generated_at` | timestamp | |
| `phases` | JSONB | Array of phase objects |
| `phase.number` | int | 1, 2, 3 |
| `phase.timeline` | string | "< 3 months" |
| `phase.items` | array | Migration action items |
| `item.action` | string | What to do |
| `item.priority` | enum | critical/high/medium/low |
| `item.effort` | enum | low/medium/high |
| `item.dependencies` | array | Software or config prerequisites |
| `item.compatibility_notes` | string | Client/browser compatibility impact |
| `item.nist_reference` | string | Relevant NIST document |

---

## 8. Module F — Monitoring and Reporting

### 8.1 Dashboard Data Model

The dashboard aggregates real-time posture data per organization:

```
org_posture: {
  total_domains: int,
  domains_scanned_last_24h: int,
  critical_count: int,         // composite score < 25
  high_count: int,             // 25–50
  medium_count: int,           // 50–75
  low_count: int,              // > 75
  avg_composite_score: float,
  certs_expiring_30d: int,
  last_scan_at: timestamp,
  trend_7d: float              // delta of avg composite score over 7 days
}
```

### 8.2 Report Generation — PDF Export Strategy

| Option | Pros | Cons | Decision |
|---|---|---|---|
| WeasyPrint | Pure Python, CSS-based layout | Rendering quirks, large binary | Runner-up |
| Playwright (headless Chrome) | Perfect fidelity, full CSS support | Requires Chromium binary (~200 MB) | Deferred |
| ReportLab | Mature, precise layout control | Verbose API, not CSS-driven | Runner-up |

**Decision: WeasyPrint for MVP.** It accepts the same Jinja2 HTML template used for Markdown reports, so a single template produces both outputs. No Chromium binary is needed. Layout quirks are acceptable at MVP quality.

PDF reports are generated asynchronously, stored in object storage (Cloudflare R2 or S3), and returned as a signed URL valid for 1 hour.

### 8.3 Alert Triggers

| Trigger | Severity | Delivery |
|---|---|---|
| Certificate expiring in ≤ 30 days | Warning | Email + dashboard |
| Certificate expiring in ≤ 7 days | Critical | Email + dashboard |
| RSA key exchange detected on a domain | High | Dashboard |
| New CVE mentioning an algorithm in the user's inventory | High | Email + dashboard |
| Composite posture score drops > 10 points since last scan | Warning | Dashboard |
| Scan failure (connection refused, timeout) | Info | Dashboard |

### 8.4 Audit Log Schema

```sql
CREATE TABLE audit_logs (
  log_id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id        UUID NOT NULL REFERENCES organizations(org_id),
  user_id       UUID REFERENCES users(user_id),
  action        TEXT NOT NULL,         -- e.g. 'scan.trigger', 'domain.add'
  resource_type TEXT NOT NULL,         -- 'domain', 'scan', 'report', 'user'
  resource_id   UUID,
  ip_address    INET,
  user_agent    TEXT,
  request_id    UUID,
  outcome       TEXT NOT NULL,         -- 'success', 'failure', 'denied'
  detail        JSONB,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_audit_org ON audit_logs(org_id, created_at DESC);
```

---

## 9. Technology Stack Decisions

### 9.1 Backend: Python + FastAPI

**Confirmed.** The PQC ecosystem is Python-first: `oqs-python`, `cryptography`, `sslyze`, LangGraph, and `pgvector` Python clients all have first-class Python support. No competing language matches this combination. FastAPI provides automatic OpenAPI schema generation, async request handling, and Pydantic v2 validation without boilerplate.

No challenge to the original brief.

### 9.2 Database: PostgreSQL + pgvector

**Recommendation: PostgreSQL 16 with pgvector, single instance for MVP.**

Using pgvector eliminates the need for a separate vector store service. The research corpus at MVP scale is under 100k chunks; IVFFlat with 100 lists gives sub-10ms retrieval. All asset, assessment, user, and vector data lives in one database with foreign-key integrity.

The pgvector instance is the same PostgreSQL used for all relational data — Supabase free tier provides this out of the box with pgvector already enabled.

Qdrant is the upgrade path when the vector corpus exceeds 500k chunks and latency degrades.

### 9.3 Queue/Cache: Redis

**MVP decision: Redis is needed, but optional to self-host.**

Redis is needed for:
1. Rate-limit sliding-window counters (cannot be done correctly in-process across multiple workers).
2. Job queue for background scan and assessment workers (Celery + Redis or ARQ).
3. Short-lived cache for dashboard aggregate queries (5-minute TTL).

**MVP approach:** Use Upstash Redis free tier (10k commands/day, sufficient for MVP at zero customers). At 100 customers, upgrade to Upstash paid ($0/0.2 per 100k commands). No self-hosted Redis at MVP.

In-memory caching (e.g., `functools.lru_cache`) is insufficient because multiple API worker processes share no memory.

### 9.4 Containerization

| Environment | Strategy |
|---|---|
| Development | Docker Compose: `api`, `worker`, `postgres`, `redis` services |
| Production (MVP) | Railway.app or Fly.io single-region deploy; Docker images per service |
| Production (scale) | Kubernetes (GKE Autopilot or EKS) — deferred to Phase 2 |

Railway and Fly.io support Docker-based deploys, have free tiers, and require no Kubernetes knowledge at MVP scale.

### 9.5 Frontend

**Next.js 15 + TypeScript + Tailwind CSS — confirmed, consistent with hijibusy-website.**

The existing codebase conventions apply. The QuantumShield frontend is a separate Next.js application (`apps/quantumshield/`) or a new Cloudflare Pages site, sharing the design system tokens.

### 9.6 Authentication: JWT + PostgreSQL users (MVP)

**Decision: JWT + PostgreSQL users (bcrypt hashed), not Supabase Auth.**

Justification: Supabase Auth couples user identity to a specific Supabase project. At MVP, simplicity wins — a `users` table, `bcrypt` for passwords, and short-lived JWTs (15-minute access + 7-day refresh). Migration to Supabase Auth or Auth0 is straightforward later because the JWT claims shape does not change.

Supabase Auth is the upgrade path if social login (Google/GitHub OAuth) becomes a priority.

### 9.7 AI Providers

| Provider | Use case | Cost model |
|---|---|---|
| OpenAI `gpt-4o-mini` | Explanation, recommendation generation | ~$0.15/1M input tokens |
| OpenAI `text-embedding-3-small` | RAG embedding | ~$0.02/1M tokens |
| Anthropic `claude-3-haiku` | Alternative explanation; better instruction-following | ~$0.25/1M input tokens |
| Groq `llama-3.1-8b-instant` | Free-tier fallback; fast, low-cost | Free tier available |

**MVP model selection:** `gpt-4o-mini` for generation (cheapest capable model), `text-embedding-3-small` for embeddings. Groq Llama as the fallback for Free tier users to avoid OpenAI cost on unauthenticated or trial queries.

**Cost guardrail:** Each AI response is capped at 2048 output tokens. Free tier users are limited to 10 AI queries per day.

---

## 10. Database Schema

### 10.1 `users`

```sql
CREATE TABLE users (
  user_id       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id        UUID NOT NULL REFERENCES organizations(org_id),
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'member',  -- 'owner', 'admin', 'member'
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_login_at TIMESTAMPTZ
);
CREATE INDEX idx_users_org ON users(org_id);
```

### 10.2 `organizations`

```sql
CREATE TABLE organizations (
  org_id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  slug        TEXT NOT NULL UNIQUE,
  tier        TEXT NOT NULL DEFAULT 'free',  -- 'free', 'professional', 'enterprise'
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  settings    JSONB NOT NULL DEFAULT '{}'
);
```

### 10.3 `domains`

```sql
CREATE TABLE domains (
  domain_id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id            UUID NOT NULL REFERENCES organizations(org_id),
  fqdn              TEXT NOT NULL,
  port              INT NOT NULL DEFAULT 443,
  verified          BOOLEAN NOT NULL DEFAULT FALSE,
  verify_token      TEXT,
  verify_method     TEXT,  -- 'dns_txt', 'file'
  added_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_scanned_at   TIMESTAMPTZ,
  UNIQUE(org_id, fqdn, port)
);
CREATE INDEX idx_domains_org ON domains(org_id);
```

### 10.4 `scan_results`

```sql
CREATE TABLE scan_results (
  scan_id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  domain_id                 UUID NOT NULL REFERENCES domains(domain_id),
  scanned_at                TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  tls_version               TEXT,
  cipher_suite_negotiated   TEXT,
  cipher_suites_supported   JSONB,
  cert_algorithm            TEXT,
  cert_key_bits             INT,
  key_exchange_method       TEXT,
  key_exchange_curve        TEXT,
  signature_algorithm       TEXT,
  san_list                  JSONB,
  cert_expiry               TIMESTAMPTZ,
  cert_issuer               TEXT,
  hsts_present              BOOLEAN,
  hsts_max_age              INT,
  ocsp_stapling             BOOLEAN,
  chain_depth               INT,
  chain_valid               BOOLEAN,
  raw_cert_pem              TEXT,
  scan_duration_ms          INT,
  error                     TEXT
);
CREATE INDEX idx_scans_domain ON scan_results(domain_id, scanned_at DESC);
```

### 10.5 `assessments`

```sql
CREATE TABLE assessments (
  assessment_id     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  domain_id         UUID NOT NULL REFERENCES domains(domain_id),
  scan_id           UUID NOT NULL REFERENCES scan_results(scan_id),
  assessed_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  composite_score   INT NOT NULL,
  risk_label        TEXT NOT NULL,
  result_json       JSONB NOT NULL,
  report_md         TEXT,
  report_pdf_url    TEXT
);
CREATE INDEX idx_assessments_domain ON assessments(domain_id, assessed_at DESC);
```

### 10.6 `research_articles`

```sql
CREATE TABLE research_articles (
  article_id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source          TEXT NOT NULL,  -- 'nist', 'arxiv', 'iacr', 'nvd', 'vendor'
  external_id     TEXT NOT NULL,
  title           TEXT NOT NULL,
  abstract        TEXT,
  url             TEXT NOT NULL,
  authors         JSONB,
  published_at    TIMESTAMPTZ,
  ingested_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  algorithms      JSONB,
  UNIQUE(source, external_id)
);

CREATE TABLE article_chunks (
  chunk_id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id        UUID NOT NULL REFERENCES research_articles(article_id),
  chunk_index       INT NOT NULL,
  section_heading   TEXT,
  content           TEXT NOT NULL,
  claim_type        TEXT,  -- 'definition', 'result', 'recommendation', 'advisory'
  verification_status TEXT NOT NULL DEFAULT 'ai_inference',
  embedding         VECTOR(1536),
  UNIQUE(article_id, chunk_index)
);
CREATE INDEX idx_chunks_embedding ON article_chunks USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);
```

### 10.7 `alert_configs`

```sql
CREATE TABLE alert_configs (
  alert_id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id          UUID NOT NULL REFERENCES organizations(org_id),
  alert_type      TEXT NOT NULL,
  threshold       JSONB,
  channels        JSONB NOT NULL DEFAULT '["dashboard"]',
  is_active       BOOLEAN NOT NULL DEFAULT TRUE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### 10.8 `audit_logs`

Defined in [Section 8.4](#84-audit-log-schema).

---

## 11. API Contract

All endpoints are prefixed `/api/v1`. Authentication uses `Authorization: Bearer <access_token>`.

### 11.1 Authentication

```
POST   /api/v1/auth/register          Register new org + owner user
POST   /api/v1/auth/login             Returns access_token + refresh_token
POST   /api/v1/auth/refresh           Rotate refresh token
POST   /api/v1/auth/logout            Revoke refresh token
GET    /api/v1/auth/me                Current user profile
```

### 11.2 Domain Management

```
GET    /api/v1/domains                List org domains (paginated)
POST   /api/v1/domains                Add domain { fqdn, port? }
GET    /api/v1/domains/{domain_id}    Domain detail + verification status
DELETE /api/v1/domains/{domain_id}    Remove domain + all scan data
POST   /api/v1/domains/{domain_id}/verify   Trigger ownership verification
```

### 11.3 Scanning

```
POST   /api/v1/scans                  Trigger scan { domain_id }
GET    /api/v1/scans/{scan_id}        Scan status + results
GET    /api/v1/domains/{domain_id}/scans   Scan history (paginated)
```

### 11.4 Assessments

```
GET    /api/v1/assessments/{assessment_id}    Full assessment JSON
GET    /api/v1/domains/{domain_id}/assessments  Assessment history
GET    /api/v1/assessments/{assessment_id}/report?format=md|pdf   Download report
```

### 11.5 PQC Laboratory

```
POST   /api/v1/lab/keygen             { algorithm, parameter_set }
POST   /api/v1/lab/encapsulate        { algorithm, parameter_set, public_key_b64 }
POST   /api/v1/lab/decapsulate        { algorithm, parameter_set, secret_key_b64, ciphertext_b64 }
POST   /api/v1/lab/sign               { algorithm, parameter_set, secret_key_b64, message_b64 }
POST   /api/v1/lab/verify             { algorithm, parameter_set, public_key_b64, message_b64, signature_b64 }
POST   /api/v1/lab/benchmark          { algorithm, parameter_set, iterations? }
GET    /api/v1/lab/benchmark/{job_id}  Poll benchmark result
```

### 11.6 Research Intelligence

```
GET    /api/v1/research               List articles (filter: source, algorithm, date_from)
GET    /api/v1/research/{article_id}  Article detail
POST   /api/v1/research/query         AI query { question, context_domain_id? }
```

### 11.7 Reports and Monitoring

```
GET    /api/v1/dashboard              Org posture summary
POST   /api/v1/reports                Generate org-wide report
GET    /api/v1/reports/{report_id}    Poll + download
GET    /api/v1/alerts                 List triggered alerts
GET    /api/v1/alert-configs          List alert configurations
POST   /api/v1/alert-configs          Create alert config
PATCH  /api/v1/alert-configs/{id}     Update alert config
DELETE /api/v1/alert-configs/{id}     Delete alert config
```

---

## 12. MVP Scope Boundary

### In MVP

**Free tier (must work at launch):**
- Domain verification (DNS TXT or file method)
- TLS scan on up to 3 domains (manual trigger)
- Full 5-dimension PQC readiness assessment
- Downloadable Markdown report
- PQC Lab: keygen, encapsulate/decapsulate, sign/verify for ML-KEM-768 and ML-DSA-65
- Research feed (read-only, no AI query)
- Dashboard posture summary
- Certificate expiry alerts (email)

**Professional tier (must be testable at launch):**
- Up to 25 domains
- Scheduled scans (daily)
- AI query on research corpus (10/day limit)
- PDF report generation
- Full algorithm coverage in Lab (all parameter sets)
- Migration Advisor (Phase 1 recommendations)
- Webhook alerts

### Out of MVP (Phase 2+)

| Feature | Reason deferred |
|---|---|
| Enterprise SSO (SAML/OIDC) | Low demand at MVP stage |
| Bulk domain import (CSV, DNS zone) | Manual add sufficient for MVP |
| API key access (non-browser clients) | Add after user feedback |
| Lean 4 / SageMath verification | Research feature, not core |
| Qdrant migration | Only needed at > 500k vectors |
| Kubernetes production deploy | Overkill at MVP scale |
| Multi-region deployment | Phase 2 for enterprise compliance |
| White-label / on-premises | Enterprise sales phase |
| Supabase Auth / social login | Phase 2 |

---

## 13. Security Model

### 13.1 Threat Model

| Actor | Attack vector | Mitigation |
|---|---|---|
| Unauthenticated user | Trigger scan on arbitrary domain | Domain ownership verification required before any scan |
| Authenticated user | Scan another org's domain | `org_id` checked on every domain lookup; domains are org-scoped |
| Insider threat | Access another org's data | Row-level filtering on `org_id` in every query; no cross-org joins in API layer |
| Supply chain attack on AI output | Prompt injection via research corpus content | AI output is never executed; claim verification status enforced |
| Lab abuse (resource exhaustion) | Submit slow/large benchmark | Per-request timeout (10s), memory limit, subprocess isolation |
| Credential theft | JWT stolen | 15-minute access token TTL, refresh token rotation, revocation list in Redis |
| API abuse (scraping, DDoS) | High-volume requests | Rate limiting per org per endpoint via Redis sliding window |

### 13.2 Secrets Management

| Secret | MVP storage | Phase 2 upgrade |
|---|---|---|
| Database credentials | Environment variables | AWS Secrets Manager or Vault |
| OpenAI / Anthropic API keys | Environment variables | Secrets Manager |
| JWT signing secret | Environment variable (256-bit random) | Secrets Manager with rotation |
| Cloudflare R2 credentials | Environment variables | Secrets Manager |
| Email provider key | Environment variable | Secrets Manager |

**Rule:** No secret ever appears in source code, logs, or API responses. Secrets are loaded at process start from environment only.

### 13.3 Per-Organization Data Isolation

All tables that contain customer data include `org_id`. Every API handler:
1. Extracts `org_id` from the validated JWT claims.
2. Passes `org_id` as a mandatory filter to every database query.
3. Returns 404 (not 403) on cross-org resource access to avoid leaking existence.

### 13.4 Scanning Authorization

A domain is scannable only when:
1. It belongs to the authenticated user's organization (`domains.org_id = current_org`).
2. `domains.verified = TRUE`.

Verification requires proof of control: either a DNS TXT record `quantumshield-verify=<token>` or a file at `https://<domain>/.well-known/quantumshield-verify.txt` containing the token. The token is generated per-domain at add time and stored in `domains.verify_token`.

### 13.5 Data Retention and Deletion

| Data type | Default retention | On account deletion |
|---|---|---|
| Scan results | 2 years | Deleted within 30 days |
| Assessment reports | 2 years | Deleted within 30 days |
| PDF reports (object storage) | 90 days | Deleted within 7 days |
| Audit logs | 7 years (compliance) | Anonymized (user_id nulled) |
| Research corpus | Indefinite | Not deleted (not customer data) |

Deletion is initiated by an org owner via `DELETE /api/v1/account` and is processed asynchronously via a background job.

---

## 14. Cost Estimate

### 14.1 Free-Tier Infrastructure (Zero customers)

| Service | Use | Cost |
|---|---|---|
| Supabase Free | PostgreSQL 16 + pgvector, 500 MB, 2 vCPU | $0/month |
| Upstash Redis Free | 10k commands/day rate-limit + cache | $0/month |
| Cloudflare Pages | Frontend (Next.js static) | $0/month |
| Cloudflare R2 Free | 10 GB storage, 1M Class B ops | $0/month |
| Railway.app Starter | API + worker containers (~512 MB RAM) | $5/month (Hobby plan) |
| Resend Email Free | 100 emails/day alert delivery | $0/month |
| OpenAI (zero users) | No queries | $0/month |
| **Total** | | **~$5/month** |

### 14.2 At 100 Paying Customers (Professional tier estimate)

Assumptions: 100 orgs × avg 10 domains × 1 scan/day = 1000 scans/day; 100 AI queries/day at 1000 tokens avg; 10 PDF reports/day.

| Service | Scaling factor | Estimated cost |
|---|---|---|
| Supabase Pro | 8 GB DB, more connections | $25/month |
| Upstash Redis Pay-as-you-go | ~500k commands/day | ~$1/month |
| Cloudflare R2 | ~5 GB PDF storage, ops | ~$1/month |
| Railway.app Pro | 2× API replicas + 2× workers | ~$40/month |
| OpenAI API | 100k tokens/day @ $0.15/1M | ~$0.50/month |
| Resend Email | ~3000 emails/day | ~$20/month |
| Domain + TLS (Cloudflare) | Included in existing CF account | $0 |
| **Total** | | **~$88/month** |

At a Professional tier price of $29/month × 100 customers = $2900 MRR, the infrastructure cost at this scale is under 4% of revenue.

### 14.3 Cost Risk

The main cost risk at scale is OpenAI API usage if AI query limits are not enforced. The 10 queries/day/org cap on Professional tier and the Groq Llama fallback for Free tier keep this predictable. The second risk is scan volume: each `sslyze` scan takes 2–5 seconds of CPU. At 10,000 scans/day a dedicated worker pool is needed, shifting to a larger compute tier (~$80/month additional).

---

*End of QuantumShield Phase 0 Architecture Document.*
*This document describes the design intent. Implementation details may differ as constraints are discovered during development.*
