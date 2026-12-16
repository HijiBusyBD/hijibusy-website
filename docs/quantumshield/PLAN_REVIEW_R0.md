# QuantumShield Phase 0 — Plan Review R0

**Reviewer:** Critical Plan Review Agent (did not author any reviewed document)
**Date:** 2026-12-16
**Documents reviewed:**
- `RESEARCH_REPORT.md` — Phase 0 Scientific Research and Competitive Analysis (committed on `main`, `607ccf3`)
- `ARCHITECTURE.md` — Phase 0 Technical Architecture (`feat/quantumshield-architecture`)
- `COMMERCIALIZATION.md` — Phase 0 Commercialization Strategy (`feat/quantumshield-commercialization`)

> This document records only flaws, gaps, and risks. Correct or uncontested claims are not restated.

---

## 1. Contradictions Between Documents

### 1.1 Pricing tier names differ between COMMERCIALIZATION and ARCHITECTURE [MINOR]

**COMMERCIALIZATION §3.1** names four tiers: Free / Professional / Business / Enterprise.
**ARCHITECTURE §3.4** (rate-limit table) names three tiers: Free / Professional / Enterprise — with limits (3 domains / 25 domains / Unlimited) that map to the commercialization document's Free / Business / Enterprise counts, not Professional / Business / Enterprise.

Specifically, ARCHITECTURE §3.4 "Professional" allows 25 domains and 24 scans/domain/day, which matches COMMERCIALIZATION "Business" ($99/mo). The name "Professional" in architecture corresponds to a $99 Business tier by domain count, while COMMERCIALIZATION calls the $29 tier "Professional" (5 domains, weekly scans). Round 1 engineers building rate-limit enforcement will implement the wrong limits for the wrong named tier unless this is resolved.

**Hand-off that blocks Round 1:** Any engineer implementing the rate-limit middleware or the tier-gating logic will face a name collision that forces a decision. This must be resolved before the domain verification or scan scheduler is built.

---

### 1.2 Domain scan limits: ARCHITECTURE says 3 domains free; COMMERCIALIZATION says 1 scan/week free [MINOR]

**ARCHITECTURE §3.4** Free tier: 3 domains, 1 scan/domain/day, 1 concurrent scan.
**COMMERCIALIZATION §3.1** Free tier: "1 domain scan/week."

These are contradictory limits. Architecture allows 3 domains × 1 scan/day = 21 scans/week. Commercialization allows 1 total scan/week. The free tier's conversion pressure (a central mechanism in COMMERCIALIZATION §3.3 "Freemium Viability Assessment") is undermined by an overly generous free-scan rate if architecture's limits are used. The correct limit must be set before the rate-limiter is implemented.

---

### 1.3 PDF export tier placement is inconsistent [BLOCKER]

**ARCHITECTURE §12 (MVP Scope Boundary)** lists "Downloadable Markdown report" as Free tier and "PDF report generation" as Professional tier.

**COMMERCIALIZATION §3.1** lists the Free tier as including "basic report (PDF, watermarked)" — a watermarked PDF is explicitly a free-tier item.

**COMMERCIALIZATION §5.1** (One-Time Assessment Reports at $299–$999) describes a manually-produced PDF as the "lowest-risk first-revenue milestone," implying a high-value PDF is distinct from a tier feature.

These three specs are incompatible. The architecture builds PDF for Professional-only. The commercialization page copy promises a watermarked PDF to free users. If a free user expects a PDF and the architecture doesn't build one for that tier, the landing page claim is false at launch. A PDF-at-free-tier also eliminates the clearest paid-tier conversion gate cited in COMMERCIALIZATION §3.3: "The report export is the clearest paid-tier differentiator."

This must be resolved before PDF generation (Module F) is built.

---

### 1.4 AI query availability: Research feed vs. AI query in Free tier [MINOR]

**ARCHITECTURE §12** Free tier: "Research feed (read-only, no AI query)." Professional tier adds "AI query on research corpus (10/day limit)."

**COMMERCIALIZATION §3.1** does not mention AI query at any tier — it is absent from the tier feature list entirely, though the product description in §6 (landing page plan) includes "AI-assisted analysis" as a key value proposition with no tier restriction stated.

A buyer reading the landing page will expect AI query capability; the architecture gates it behind Professional. This gap will produce support tickets and churn at launch if not resolved in copy before the page goes live.

---

### 1.5 Architecture assumes Supabase for PostgreSQL; auth model explicitly rejects Supabase Auth [MINOR]

**ARCHITECTURE §9.2** recommends Supabase free tier for PostgreSQL + pgvector.
**ARCHITECTURE §9.6** explicitly rejects Supabase Auth: "Supabase Auth couples user identity to a specific Supabase project" and opts for a custom JWT + bcrypt implementation.

The result is a split dependency: Supabase is used for data, but its built-in auth is bypassed. This is architecturally coherent but adds migration friction: when Supabase Auth or social login is added in Phase 2, the custom users table must be migrated to the Supabase auth schema, requiring a data migration under live traffic. The document does not acknowledge this migration cost.

This is not a Round 1 blocker but should be recorded as a known technical debt item.

---

### 1.6 COMMERCIALIZATION assumes Paddle is integrated; ARCHITECTURE makes no mention of Paddle [MINOR]

**COMMERCIALIZATION §3.4** states "Paddle handles international tax (VAT/GST) automatically" and assumes a Paddle Merchant of Record model.

**ARCHITECTURE** has no Paddle integration, no mention of a webhook endpoint for subscription events, no `subscriptions` or `billing` table in the schema (Section 10), and no payment callback in the API contract (Section 11).

The tier column in `organizations` table (§10.2) is a plain TEXT field: `'free', 'professional', 'enterprise'`. Nothing in the schema drives tier assignment from a Paddle subscription lifecycle event (activation, renewal, cancellation, payment failure). Without a subscription sync mechanism, the tier field is manually updated with no source of truth — meaning a cancelled subscriber retains Professional access indefinitely.

**This is a Round 1 blocker** if a paying customer is part of the MVP test. The billing event handler must be in scope before any paid-tier customer is onboarded.

---

## 2. Wrong Premises

### 2.1 RESEARCH §2.1 — CIRG source is unverifiable [MINOR]

**RESEARCH §2.1** cites the Cryptography Incident Review Group (CIRG) assessment as evidence that ML-KEM parameters require >2^1000 operations under the Anthropic finding. The document itself notes "the page returned HTTP 404 when fetched on 2026-12-16." The CIRG organization exists (homepage reachable) but the specific assessment document is not publicly accessible.

The >2^1000 figure is cited via a Wikipedia footnote citing a 404 URL. This chain (Wikipedia → footnote → 404) is not an independent verification. The NSA/CISA joint statement cited alongside it does not give a concrete operations estimate — only "does not present an immediate and widespread threat."

**Marketing risk:** Any QuantumShield product copy that cites >2^1000 operations as a confirmed figure is relying on an unverifiable secondary source. RESEARCH §7.3 correctly lists "FIPS 203 is compromised by the Anthropic finding" as a claim that must not be marketed, but the specific numeric claim is used in §2.3 as if established. Use the NSA statement language ("no immediate and widespread threat") directly; drop the specific operations estimate from any external-facing copy until the full paper is public.

---

### 2.2 COMMERCIALIZATION §1.1 — Market size figure is cited from a single commercial research report [MINOR]

The "$1.68 billion in 2025 → $29.95 billion by 2034 at 37.72% CAGR" figure comes from a single Precedence Research report. The document itself flags: "Independent verification is advisable before using in investor or customer materials." These figures are not cross-referenced against any other market research source (Gartner, IDC, Grand View Research) in the document.

A single market report with a 37.72% CAGR figure and no corroboration is not investor-grade evidence. It is acceptable as a planning reference but should not appear in a pitch deck or customer-facing material without a second source.

---

### 2.3 ARCHITECTURE §6.5 — `seccomp` sandbox on Windows/macOS is not implemented via `seccomp` [MINOR]

**ARCHITECTURE §6.5** states: "No network access (via `seccomp` on Linux; process isolation on Windows/macOS)."

`seccomp` is Linux-specific. On Windows and macOS "process isolation" is not a named mechanism that prevents network access from a subprocess — it must be achieved via platform-specific means (Windows Job Objects, macOS sandbox profiles, or simply not passing network-accessible credentials to the subprocess). The architecture asserts network isolation on non-Linux platforms without naming the actual mechanism.

For MVP, this is acceptable if the lab worker runs on Linux in production (as Railway/Fly.io containers do). It becomes a risk if development runs on the solo founder's Windows machine and tests are written against `seccomp` behaviour. The document should note: "Linux containers in production; Windows/macOS dev environment does not enforce network isolation in subprocesses."

---

### 2.4 ARCHITECTURE §12 MVP scope — Full 5-dimension assessment in Free tier is architecturally heavy [BLOCKER]

**ARCHITECTURE §12** lists "Full 5-dimension PQC readiness assessment" as a Free tier item.

**COMMERCIALIZATION §3.3** requires the free tier to withhold actionable detail: "must clearly withhold the specific ciphers, specific endpoints, migration priority score." 

But **ARCHITECTURE §4.1** defines "cryptographic agility" and "HNDL risk" dimensions that require data beyond raw TLS output — specifically, "data sensitivity label" (ARCHITECTURE §4.2 `hndl_score` formula inputs). There is no mechanism defined for a free-tier user to supply a data sensitivity label (what type of data the domain serves), nor is there an inference mechanism for it. Without it, the HNDL score defaults to a fixed assumption, which is incorrect for most domains and can produce misleading risk labels on the free tier.

If the Free tier shows all 5 dimensions including HNDL risk, and the HNDL score silently assumes a default sensitivity label, the product produces meaningfully wrong assessments for free users. That is a credibility and accuracy risk at launch.

---

### 2.5 COMMERCIALIZATION §4.1 — Solo founder build timeline vs. feature scope is not addressed [BLOCKER]

**COMMERCIALIZATION §4.1** acknowledges the founder is solo with limited bandwidth.
**ARCHITECTURE §12** MVP scope includes six modules (A through F), a full database schema across 8 tables, a LangGraph agent with 8 nodes, a PDF generation pipeline, Redis rate-limiting, a FastAPI backend, a Next.js frontend, domain verification flows, an email alert system, and a PQC lab with subprocess sandboxing.

No timeline estimate appears in either document. The architecture correctly defers some features to Phase 2, but the MVP scope as written is a 3–6 month engineering project for a small team with prior codebase familiarity. For a solo founder building a new backend from scratch alongside an existing Next.js product, this is realistically 6–12 months of part-time work.

**COMMERCIALIZATION §9** (Phase 0 Actions) recommends starting with "a free domain scanner using existing open-source tools (testssl.sh + minimal UI)" in 2–3 days — a sensible validation step, but one that produces a tool entirely different from the architecture described. The architecture has no "minimal testssl.sh wrapper" path; it jumps directly to a full six-module SaaS backend.

The plan has no intermediate milestone between "Phase 0 validation prototype" and "full MVP." Round 1 engineers building from the architecture document will build the full architecture; engineers building the validation prototype from COMMERCIALIZATION §9 will build a throwaway. This gap will cause work collision or scope confusion in Round 1.

---

## 3. Round 1 Integration Bottlenecks

### 3.1 Module A (Scanner) → Module B (Assessment) hand-off is undefined for async execution

**ARCHITECTURE §3** (Module A) produces a `scan_results` row. **ARCHITECTURE §4** (Module B) consumes it. The trigger is unspecified: does the assessment worker poll for new scan rows? Does the scanner worker fire an event? Is there a Celery task chain or an ARQ job?

The queue/task graph is never drawn. Redis is listed as the job queue (§9.3), but no task names, payload schemas, or retry/failure semantics are defined. A Round 1 scanner worker and a Round 1 assessment worker built independently will not connect without a shared queue design decision. This is the central inter-module hand-off in the product.

**Items that block each other:** Scanner Worker and Assessment Worker items in Round 1 both require the queue contract to be set before either can be tested end-to-end.

---

### 3.2 Module C (AI Agent) depends on pgvector index maturity before it is useful

**ARCHITECTURE §5.3** ingests from NIST CSRC, arXiv, IACR, and NVD on a daily schedule. The RAG index is empty at launch. The AI query endpoint (`POST /api/v1/research/query`) will return low-quality results until the corpus has been seeded and embedded.

There is no plan for pre-seeding the corpus with a curated starter set before launch. If a Professional tier user's first AI query returns nothing useful (empty corpus), it undermines the tier's value proposition and the upgrade conversion.

**Dependency on RESEARCH_REPORT:** The research document identifies the key sources and their formats. A Round 1 ingestion worker depends on the NIST CSRC API, arXiv API, and IACR RSS endpoints being reachable and stable — these are external dependencies not under QuantumShield's control.

---

### 3.3 Module E (Migration Advisor) depends on completed Module A + B results, which are not stable in Round 1

**ARCHITECTURE §7.1** states the Migration Advisor consumes "domain asset inventory from Module A" and "readiness assessments from Module B." If either module's output schema changes during Round 1 (which is likely — schema is first-pass design), the Migration Advisor must be updated in lockstep.

The migration plan template (§7.4) references `item.compatibility_notes` and `item.nist_reference` fields that are not populated by any upstream module — they would need to be hardcoded in the advisor logic or looked up from a table that does not appear in the schema.

---

### 3.4 PDF report generation depends on a Jinja2 template that is shared with Markdown output

**ARCHITECTURE §4.3** defines Markdown report output from a Jinja2 template. **ARCHITECTURE §8.2** says the PDF uses "the same Jinja2 HTML template used for Markdown reports." These are different formats: a Markdown template is not a valid HTML template for WeasyPrint. The architecture conflates two distinct templates or assumes a single template emits both Markdown and HTML — neither is stated explicitly, and WeasyPrint requires HTML input, not Markdown. This is a minor implementation ambiguity that will cause confusion in Round 1 if two engineers split the report and PDF tasks.

---

## 4. Outputs No CI Lane Reviews

### 4.1 PQC scoring logic (Module B) has no test vectors

**ARCHITECTURE §4.2** defines specific score formulas (e.g., RSA-2048 key exchange → 0, X25519 → 60, X25519+ML-KEM-768 → 90). These are product-critical values: a bug that maps X25519+ML-KEM-768 to 60 instead of 90 silently under-scores a correctly configured domain.

There are no defined test vectors (input scan record → expected score per dimension) in the architecture document. No CI test can verify scoring correctness without them. A unit test file must be part of Round 1 scope for Module B, with at least one test case per score tier per dimension.

---

### 4.2 Domain ownership verification has no test harness

**ARCHITECTURE §3.4** requires a DNS TXT record or a `.well-known` file for domain verification. The DNS TXT verification path is not testable in a standard CI environment (DNS mutations require real DNS infrastructure). The document does not specify a mock/stub strategy for CI.

If the verification logic is not covered by automated tests, a regression in token generation or DNS check logic will not be caught before it ships to users.

---

### 4.3 AI claim verification status enforcement has no automated test

**ARCHITECTURE §5.4** states: "No mathematical claim is presented as fact without a `verified_source` citation. This is enforced at the response-assembly node in the LangGraph workflow by checking `citation_count > 0` before removing the badge."

This is a safety claim — the product must not present hallucinated cryptographic claims as verified facts. But there is no described test that verifies the LangGraph node actually enforces this. A unit test that injects a node response with `citation_count = 0` and asserts the badge is preserved does not appear in any test plan.

---

### 4.4 Security model isolation claims (§13.3, §13.4) are asserted without verification

**ARCHITECTURE §13.3** states: "Every API handler passes `org_id` as a mandatory filter to every database query." This is a critical multi-tenancy isolation claim. No integration test schema (e.g., "API call from org A with a resource_id belonging to org B must return 404") is described. Broken org isolation is a critical security vulnerability and would not be caught by any CI lane that only tests happy paths.

---

### 4.5 HNDL data sensitivity label is scientifically asserted without a validation path

**RESEARCH §6.2** and **ARCHITECTURE §4.2** both use "data sensitivity" as an input to the HNDL score, but neither document defines how data sensitivity is determined. COMMERCIALIZATION never mentions it. There is no test for whether a domain is correctly classified as high-sensitivity vs. low-sensitivity. Because the input is unknown (or user-supplied at no tier is defined for it), the HNDL dimension score is not independently verifiable by any CI test.

---

## 5. Missing Items

### 5.1 No threat model document [BLOCKER]

**ARCHITECTURE §13.1** contains a brief threat actor table (7 rows), but it is not a threat model. A threat model for a PQC readiness scanning platform requires:

- Asset enumeration: what data assets exist and their sensitivity classifications
- Trust boundary diagram: where untrusted input enters the system
- DFD (data flow diagram): how scan results, AI outputs, and user data move between components
- STRIDE analysis: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege per component
- Mitigations mapped to specific threats with residual risk noted

Without a threat model, the security claims in §13 are design intent without evidence. For a security product that handles cryptographic inventory data, absence of a threat model is a credibility gap with enterprise buyers and a Round 1 prerequisite for the security engineer role.

---

### 5.2 No data classification policy [BLOCKER]

The architecture stores `raw_cert_pem` (§10.4) for every scanned domain. PEM certificates are public data, but the scan record also captures `san_list`, `cert_issuer`, `cert_expiry`, and `domains.fqdn` — a complete inventory of an organization's TLS surface. This is sensitive business intelligence about an organization's infrastructure.

**ARCHITECTURE §13.5** (data retention) says scan results are retained 2 years and deleted within 30 days on account deletion. But there is no data classification policy that defines what constitutes PII, what is business-confidential, what may be retained for research purposes, and what the legal basis is for retaining it under GDPR.

**COMMERCIALIZATION §7.2** lists a "Data processing policy (GDPR-relevant for EU customers)" as a legal prerequisite, but the architecture provides nothing to inform that policy. This is a Round 1 prerequisite for the legal review gating production launch.

---

### 5.3 No API rate-limit or abuse response plan for the free domain scanner [BLOCKER]

**COMMERCIALIZATION §3.3** and §4.1 both describe a free public domain scan with no login required (email capture after result, not before). **ARCHITECTURE §3.4** requires domain ownership verification before any scan.

These are incompatible. A free, no-login domain scan cannot require DNS TXT verification — the whole point is zero-friction entry. But without ownership verification, the scanner is a no-auth tool that can probe any public domain, which ARCHITECTURE §1 explicitly prohibits ("It does not scan domains the user does not own or control") and COMMERCIALIZATION §7.2 requires an Acceptable Use Policy to cover.

**Either:**
(a) The free no-login scan is scoped to a read-only passive TLS check (connecting to port 443 and reading the certificate the server presents, which is public information) — in which case the ownership verification requirement in architecture is too strict for the free public entry point, or
(b) The no-login scanner requires verification, which breaks the zero-friction free-tier funnel.

This unresolved split defines two different products. It is a Round 1 blocker because the domain verification module and the public scan endpoint are core MVP items that cannot be built consistently until this is decided.

---

### 5.4 No PRD (Product Requirements Document)

There is no PRD defining user stories, acceptance criteria, or feature-level requirements. The architecture defines implementation; the commercialization document defines market strategy; neither answers "what does a Professional tier user accomplish in their first session?" or "what is the definition of done for the free tier scan?"

Without a PRD, Round 1 engineers have no shared acceptance criteria. Each module's acceptance is whatever the engineer decides it is.

---

### 5.5 No UI wireframes or design spec

**COMMERCIALIZATION §6** describes a detailed landing page plan (headline, subheadline, 3-step flow, pricing table, FAQ). **ARCHITECTURE §9.5** names Next.js 15 + Tailwind for the frontend. Neither document contains wireframes or a design spec for the dashboard (§8.1), the scan result screen, the grade card, or the report viewer.

**ARCHITECTURE §8.1** defines the dashboard data model (`org_posture` struct) but not the visual layout. For a product that competes on the clarity of its grade presentation (the A–F card is the central marketing asset), no visual spec is a gap. This is not a blocker for the backend but is a blocker before any user testing.

---

### 5.6 No decision on the validation prototype vs. full architecture build sequence

As noted in §2.5 above, **COMMERCIALIZATION §9** recommends a testssl.sh-based prototype as Phase 0, while **ARCHITECTURE** describes a full six-module SaaS. This gap is not a document flaw but a missing decision: which one is Round 1 scope?

If Round 1 is the validation prototype, the architecture is Phase 1 scope. If Round 1 is the full architecture, COMMERCIALIZATION §9's recommended actions are pre-Round 1 scope. Neither document states this sequencing explicitly.

---

## 6. Risk Assessment

### 6.1 Top 3 Technical Risks for MVP

**TR-1: sslyze + cryptography library version coupling (HIGH)**
The architecture selects sslyze as the primary scanner and the `cryptography` library for certificate parsing (§3.2). `sslyze` uses `nassl` internally (a cffi wrapper around OpenSSL). `nassl` bundles its own OpenSSL, which may not match the system OpenSSL 3.5+. If the bundled nassl OpenSSL does not support ML-KEM hybrid groups (`X25519MLKEM768`), the scanner will not detect hybrid PQC key exchange — the product's core detection capability. This dependency chain (sslyze → nassl → bundled OpenSSL version) must be verified against ML-KEM group detection before the scanner is built.

**TR-2: LangGraph agent stability and OpenAI cost spikes (MEDIUM)**
The Module C RAG agent uses LangGraph with OpenAI for generation. LangGraph is an actively changing framework (it reached v0.2 in 2024 and has had breaking changes between minor versions). The architecture pins no library version. At 10 AI queries/day on Professional tier × N customers, a prompt bug that generates 2048-token responses per query at $0.15/1M input + output tokens is controllable, but a runaway loop bug (LangGraph retry behavior on tool errors) could spike OpenAI spend in a single day beyond what an MVP budget can absorb. The 2048-token output cap in §9.7 is the only guardrail; there is no spend cap set at the OpenAI API level.

**TR-3: Domain verification DNS TXT check under CI (MEDIUM)**
The DNS TXT ownership verification path (§3.4, §13.4) cannot be integration-tested in a standard CI environment without a real DNS zone. Without automated tests covering verification success and failure paths, a regression in the verification token check could allow unverified domains into the scan queue — the primary unauthorized-scanning prevention mechanism.

### 6.2 Top 3 Commercial Risks

**CR-1: Bangladesh origin reducing enterprise trust (HIGH)**
**COMMERCIALIZATION §8** explicitly rates this as a "High" risk assumption. Enterprise security buyers in regulated US/EU sectors perform vendor security questionnaires. A PQC readiness tool built by a solo founder in Bangladesh with no company registration, no published security audit, and no reference customers faces an asymmetric credibility gap against SandboxAQ, Keyfactor, and DigiCert. The recommended mitigation (anonymous brand or white-label test) would require building the product twice. This risk is acknowledged but not mitigated in Phase 0.

**CR-2: SME PQC demand lagging 2–3 years behind enterprise demand (HIGH)**
**COMMERCIALIZATION §8** rates this as "Medium," but it may be understated. The compliance deadlines that drive PQC purchasing are federal (2035) and financial sector (2028–2032). SMEs below 500 employees are not covered by NSM-10 or CNSA 2.0 requirements. The developer and DevSecOps persona identified as the "initial buyer" at $29/mo is not under regulatory pressure until 2028 at the earliest — and even then, the mandate is on their employer's security team, not on the individual. The freemium + viral distribution model assumes organic developer demand that may not materialize at the volume needed to fund the platform before enterprise demand arrives.

**CR-3: One-time report at $299–$999 as first revenue milestone depends on the founder's consulting reputation (MEDIUM)**
**COMMERCIALIZATION §5.1** positions the one-time assessment report as the "lowest-risk first-revenue milestone." But a $299–$999 PDF report sold on LinkedIn contacts requires the buyer to trust the founder's cryptographic expertise. Without a published methodology, a sample report, and at least one case study, the product is competing on personal reputation alone. No amount of NIST citation in the document substitutes for a verifiable track record in cryptography. The founder's background is listed as AI/ML and cloud, not cryptography. This is a credibility risk that the research document's own §7.4 acknowledges: "this document should be reviewed by a qualified cryptographer before being relied upon for security-critical decisions."

### 6.3 One Risk That Could Invalidate the Entire Product Concept

**The core product assumption — that organizations do not know what cryptographic algorithms they are running — may already be served by infrastructure providers before QuantumShield reaches market.**

As of December 2026:
- **AWS** (via AWS-LC and AWS Security Hub) can report on TLS configuration of AWS-hosted services. AWS KMS and ACM already support ML-KEM.
- **Cloudflare** already migrates TLS to X25519MLKEM768 for all sites behind Cloudflare — meaning Cloudflare customers' public TLS is already PQC-upgraded without any scanning tool.
- **Google Cloud Certificate Manager** and **Azure** are on similar timelines.

If the major cloud providers build PQC readiness visibility directly into their management consoles (a reasonable 12–18 month projection), the domain scanning use case — the entire free-tier top-of-funnel — becomes redundant for the majority of cloud-hosted customers. The organizations that most need a third-party scanner are those with on-premises or multi-cloud infrastructure that falls outside provider-native tooling — which is precisely the enterprise segment, not the SME/developer segment the pricing model targets.

**RESEARCH §4.3** (open-source scanning gap) and **COMMERCIALIZATION §2.1** (established vendor gap) both correctly identify the gap today. Neither assesses whether that gap is durable. This is the existential product risk.

---

## 7. Summary of Blockers

| ID | Finding | Blocks |
|---|---|---|
| B-1 | Tier name collision (Architecture vs. Commercialization, §1.1) | Rate-limit middleware, tier-gating, billing sync |
| B-2 | PDF export tier placement contradicted between docs (§1.3) | Module F build, landing page copy |
| B-3 | No Paddle billing event handler in architecture (§1.6) | Any paid-tier customer onboarding |
| B-4 | Full 5-dimension free tier assessment with undefined HNDL sensitivity input (§2.4) | Module B design for free tier |
| B-5 | MVP scope has no milestone between validation prototype and full architecture (§2.5) | Round 1 scope definition |
| B-6 | No threat model document (§5.1) | Security review, enterprise sales, Round 1 security engineering |
| B-7 | Free no-login scan vs. ownership verification are incompatible (§5.3) | Domain verification module, public scan endpoint |

---

*This review covers only Phase 0 documents. It does not evaluate implementation quality, code, or any deployed system.*
*Review scope ends here — no Phase 1 recommendations are made.*
