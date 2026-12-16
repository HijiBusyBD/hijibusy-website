# QuantumShield — Phase 0 Commercialization Strategy

**HijiBusy Biz & Tech Center**  
Author: Md Mahamudur Rahman (Sohag Mahamud), AWS Community Builder  
Date: December 2026  
Status: Draft — Phase 0 Research

---

## Executive Summary

QuantumShield is a proposed freemium SaaS platform that helps organizations discover their quantum-vulnerable cryptographic assets, assess migration risk, and plan a roadmap to NIST-standardized post-quantum algorithms (ML-KEM / FIPS 203, ML-DSA / FIPS 204, SLH-DSA / FIPS 205 — finalized August 2024). This document covers the market opportunity, competitive landscape, pricing rationale, go-to-market plan, and launch readiness criteria for a solo-founder launch from Bangladesh.

The core insight driving this product: the PQC transition is a **compliance and inventory problem** before it is an engineering problem. Most organizations do not know what they are running. QuantumShield's initial value is knowing, not fixing.

---

## 1. Market Analysis

### 1.1 Market Size

The global Post-Quantum Cryptography market was valued at approximately **USD 1.68 billion in 2025** and is projected to reach **USD 29.95 billion by 2034**, growing at a CAGR of 37.72% (Precedence Research, 2025). North America holds the largest revenue share (~38% in 2024); Asia-Pacific is the fastest-growing region at ~40.6% CAGR.

The **design, implementation, and consulting** segment dominates current revenue. The **migration services** and **quantum-safe authentication** segments are the fastest-growing sub-markets — directly aligned with what QuantumShield targets.

Large enterprises (74% revenue share in 2024) lead spending, but SMEs are the fastest-growing customer segment as cloud-based tools lower the cost barrier.

> **Source note:** Market size figures from Precedence Research (precedenceresearch.com, accessed December 2026). Independent verification is advisable before using these in investor or customer materials.

### 1.2 Who Are the Buyers?

| Buyer Persona | Pain | Trigger to Buy |
|---|---|---|
| CISO / VP Security | "Do we have an inventory of vulnerable crypto?" | Regulatory mandate, board question |
| Compliance Officer | "What does NSM-10 / NIS2 require of us?" | Audit, vendor questionnaire |
| Cloud Architect | "Which of our AWS/GCP services use RSA-2048 TLS?" | Security review, cert renewal |
| Security Engineer | "How do I scan our APIs for PQC readiness?" | Hands-on task from CISO |
| DevSecOps / Developer | "Does our TLS stack support ML-KEM hybrid?" | CI/CD security gate |

The highest-value buyer (willingness to pay) is the CISO at a mid-market company (100–2,000 employees) in a regulated sector: financial services, healthcare, government contracting, or critical infrastructure.

### 1.3 Key Market Drivers

**NIST Finalization (August 2024):** NIST released FIPS 203 (ML-KEM, lattice-based key encapsulation), FIPS 204 (ML-DSA, lattice-based digital signature), and FIPS 205 (SLH-DSA, hash-based signature). This converted PQC from academic research to a mandated standard. It is the single biggest commercial catalyst.

**US Federal Mandates:**
- **NSM-10 (National Security Memorandum 10, May 2022):** Required federal agencies to inventory cryptographic systems vulnerable to quantum decryption. CISA was tasked with evaluating Automated Cryptographic Discovery and Inventory (ACDI) tools.
- **OMB M-23-02 (November 2022):** Required agencies to submit cryptographic inventories and develop PQC migration plans. The implied deadline for completed federal migration is **2035**.
- **OMB M-26-15 (2026):** Extended migration execution requirements across the Federal Civilian Executive Branch (FCEB).

**EU NIS2 Directive:** Came into force October 2024. Requires operators of essential services to manage cryptographic risks. PQC migration is becoming part of NIS2 compliance programs in financial and infrastructure sectors.

**Financial Sector Pressure:** SWIFT, PCI-DSS v4 guidance, and major banking regulators are beginning to reference quantum risk. BFSI is the second-largest vertical after government/defense.

**"Harvest Now, Decrypt Later" Threat:** Nation-state actors are known to be harvesting encrypted traffic today to decrypt when quantum computers mature. This means sensitive data encrypted now — medical records, financial transactions, state secrets — is already at risk. This compressed timeline argument is effective for security sales.

### 1.4 Timeline: When Do Organizations Actually Need to Migrate?

| Sector | Practical Deadline | Basis |
|---|---|---|
| US Federal Agencies | 2035 | OMB M-23-02 |
| US Defense contractors | 2027–2030 | NSA CNSS Policy 15 |
| Financial institutions (US/EU) | 2028–2032 | Regulatory guidance emerging |
| Healthcare / HIPAA-covered entities | 2030–2033 | No hard deadline yet |
| General commercial | 2030–2035 | Best practice guidance |

**Migration is multi-year.** An organization that starts its cryptographic inventory in 2027 will not finish migration before 2030. The sales message is: start the inventory now, so migration is possible on time.

### 1.5 Demand Signals

- LinkedIn job postings for "Post-Quantum Cryptography Engineer" and "PQC Migration Lead" increased sharply after August 2024.
- RSA Conference 2024 and 2025 featured dedicated PQC tracks; Black Hat 2025 included PQC tooling workshops.
- General Dynamics joined NIST's PQC Migration Building Block Consortium (December 2024).
- Unisys launched a Cryptographic Posture Assessment service (March 2025).
- Utimaco launched Quantum Protect HSM module (April 2025).
- Patero launched CryptoQoR hybrid PQC module (June 2025).
- PKI Consortium hosted a full PQC Conference in Kuala Lumpur (October 2025) with Keyfactor, DigiCert, PQShield, and others as sponsors.

The pace of enterprise launches accelerated significantly in 2025. The window for a focused, affordable, developer-friendly tool is open, but it is closing.

---

## 2. Competitive Landscape

### 2.1 Established Vendors

| Vendor | Category | Key Feature | Pricing | QuantumShield Gap |
|---|---|---|---|---|
| **Keyfactor** | CLM + PQC readiness | Crypto asset inventory, EJBCA open-source PKI, PQC migration tooling | Enterprise (pricing not public) | Too expensive and complex for SMEs; no self-serve free tier |
| **Venafi** (now Palo Alto Networks) | Machine identity + PQC | Certificate discovery across cloud/on-prem, TLS monitoring | Enterprise (pricing not public) | Acquired by Palo Alto; enterprise-only focus |
| **DigiCert** | PKI / certificate issuance | PQC hybrid certificates, FIPS-compliant issuance | Per-certificate + enterprise subscription (pricing not public for PQC tiers) | Issuance-focused, not inventory/assessment-focused |
| **Entrust** | PKI + consulting | PQC consulting engagements, HSM integration | Consulting day rates (~$2,000–$5,000/day, not public for PQC-specific work) | Consulting model only; no self-serve SaaS |
| **Crypto4A** | PQC HSM + assessment | Hardware-based PQC key management, QxEDP platform | Enterprise (pricing not public) | Hardware-dependent; no pure-software SaaS |
| **Unisys** | Professional services | Cryptographic Posture Assessment (launched March 2025) | Per-engagement (pricing not public) | Services engagement, not a persistent monitoring platform |

**Key observation:** Every established vendor targets large enterprises via sales-led motions. None offers a self-serve, free-to-start domain assessment tool. This is the gap.

### 2.2 PQC-Focused Startups (2023–2026)

| Startup | Focus | Funding (approx.) | Notes |
|---|---|---|---|
| **PQShield** (UK) | PQC IP, chips, consulting | Raised £5.7M seed, then undisclosed Series A/B | Hardware IP focus; not a SaaS scanner |
| **SandboxAQ** (Alphabet spinout) | Quantum security analytics, PQC | Raised $500M+ | Enterprise-only; AQtive Guard product targets large enterprises |
| **Quantinuum** (Honeywell) | Quantum computing + PQC | Very large (Honeywell-backed) | Infrastructure company, not an assessment SaaS |
| **CryptoNext Security** (France) | PQC migration platform | Undisclosed | EU-focused, enterprise-only |
| **QuSecure** (US) | PQC-as-a-service overlay | Raised ~$17M | Network-layer PQC overlay; different category |

> **Source note:** Funding figures from public announcements and press releases. Verify before citing in investor or partner materials.

**Key observation:** Funded PQC startups are mostly infrastructure/hardware or enterprise-only. No well-funded startup has targeted the SME and developer SaaS market with a freemium model. This is the opening.

### 2.3 Open-Source and Free Tools

| Tool | What It Does | Limitation |
|---|---|---|
| **SSL Labs** (Qualys) | TLS grade, cipher suite check | No PQC-specific analysis; no inventory management |
| **testssl.sh** | CLI TLS cipher scanner | Technical, no PQC intelligence or reporting |
| **cryptoscan** | Python library for TLS scanning | Library, not a product; no UI or reporting |
| **pqc-testing** (various GitHub repos) | Algorithm test vectors | Developer-only; no domain scanning |
| **NIST PQC reference implementations** | Algorithm reference code | Not a scanning or inventory tool |

The free tier of QuantumShield competes with SSL Labs for the "quick check" use case — but adds PQC-specific grading, educational context, and an inventory layer. The paid tiers have no direct free/low-cost competition.

### 2.4 Adjacent SaaS Pricing Benchmarks

For pricing calibration, relevant adjacent SaaS tools show:

| Product | Free Tier | Starter | Professional | Enterprise |
|---|---|---|---|---|
| **Detectify** (attack surface) | €0 (limited) | — | €5,000/yr | €15,000+/yr |
| **SSL Labs** (Qualys) | Yes (unlimited) | — | Paid API plans exist | Enterprise |
| **Qualys VMDR** | Trial | Starts ~$500/yr | — | Custom |
| **SecurityScorecard** | Freemium | ~$1,500–3,000/yr | Custom | Custom |

Mid-market security SaaS for 2–20 domains/assets typically prices between **$1,200 and $6,000 per year** for the first paid tier.

---

## 3. Pricing Model

### 3.1 Recommended Tier Structure

| Tier | Name | Monthly (billed annually) | Monthly (billed monthly) | Included |
|---|---|---|---|---|
| **Free** | PQC Explorer | $0 | $0 | 1 domain scan/week, top-level PQC grade (A–F), basic report (PDF, watermarked), 3-month history, educational resources |
| **Professional** | PQC Intelligence | **$29/mo** (~$348/yr) | $39/mo | 5 domains, weekly automated scans, full cipher inventory, ML-KEM / ML-DSA detection, migration priority scoring, clean PDF/CSV export, email alerts on grade change |
| **Business** | PQC Command Center | **$99/mo** (~$1,188/yr) | $129/mo | 25 domains, daily scans, team seats (up to 5), org-level migration dashboard, historical trend charts, integration-ready JSON API, priority support |
| **Enterprise** | QuantumShield Enterprise | Custom | — | Unlimited domains, private deployment option, custom integrations (SIEM, ticketing), dedicated support, custom SLAs, white-label reports, compliance mapping (NSM-10, NIS2) |

### 3.2 Price Point Justification

**Professional at $29/mo:**  
- Security tool pain is real but budgets for individual engineers or small teams are limited. $29/mo is in impulse-buy range for a developer or security engineer who can expense it without a procurement process.
- Comparable to a Cloudflare Pro plan ($20/mo) or a small SaaS developer tool. Low enough that a team lead at a 50-person company can pay from a discretionary budget.
- Annual equivalent ($348/yr) is well below the $1,200–$5,000/yr floor for comparable attack-surface tools.

**Business at $99/mo:**  
- Targets small security teams (5–50 people, 10–50 monitored domains). The price is below the $500/mo threshold that typically requires VP approval at a SME.
- Leaves room to expand to Enterprise when the customer needs private deployment or compliance mapping.

**Enterprise: custom pricing (target $12,000–$60,000/yr):**  
- Enterprise PQC assessment engagements from incumbents cost $20,000–$100,000+. A SaaS platform at $12,000/yr with self-service is a compelling alternative.
- Do not publish a price. This tier requires a conversation and a custom scope.

### 3.3 Freemium Viability Assessment

**What the free tier must achieve:** Viral distribution. Security professionals share tools with colleagues. The free tier's PQC grade card must be shareable (a public-facing URL like `quantumshield.hijibusy.com.bd/check?domain=example.com`).

**Conversion trigger:** A user who sees their domain graded C or below (meaning active quantum-vulnerable algorithms with no hybrid protection) will want the full cipher inventory and migration roadmap that only the paid tiers provide.

**Risk:** If the free tier is too generous, there is no conversion pressure. The free tier must clearly withhold the actionable detail (which specific ciphers, which endpoints, migration priority score).

**Willingness to pay:** The buyer who converts first is a security engineer or DevSecOps lead at a company that received a questionnaire from a customer or auditor asking about PQC readiness. That person needs to produce a report. The report export (clean, unbranded PDF/CSV) is the clearest paid-tier differentiator.

### 3.4 Bangladesh / Global Pricing Considerations

Paddle handles international tax (VAT/GST) automatically, which is essential for a Bangladesh-based seller serving global customers. Paddle acts as the Merchant of Record, removing the need for the founder to register for VAT in every country.

Pricing in USD is correct. Do not offer BDT pricing on the main product — it signals a local product to global buyers. BDT pricing may be appropriate for training courses (HijiBusy Academy) which serve a local audience.

Competitive positioning: QuantumShield's prices are 50–90% below equivalent enterprise vendor quotes. This is the primary commercial advantage. Do not compete on features with Keyfactor or SandboxAQ; compete on accessibility and price.

---

## 4. Go-to-Market Strategy

### 4.1 Realistic Customer Acquisition (Solo Founder, Limited Budget)

The founder's credibility assets are:
- 15+ years AI/ML and cloud experience
- AWS Community Builder status (community reach, AWS Activate access)
- Technical depth to explain PQC clearly

The constraints are: no sales team, no marketing budget, Bangladesh timezone (UTC+6), limited personal bandwidth.

**Recommended sequencing:**

1. **Build in public:** Write about the NIST standards, NSM-10 implications, and "how to grade your TLS stack for PQC" on LinkedIn, DEV.to, and Medium. Each post drives organic discovery. Target 1 post per week pre-launch.

2. **Free tier as top-of-funnel:** Every person who runs a domain check is a lead. Capture email at the result screen ("Get a weekly PQC grade change alert — enter your email").

3. **Product Hunt launch:** One-day effort that targets early adopter security engineers. Best day: Tuesday or Wednesday. Requires a compelling GIF/video demo showing the scan and grade card. Target: top 5 for the day in security category.

4. **Hacker News "Show HN":** Show the free scanning tool. The HN security community is technical and credulous of new tools. Title example: "Show HN: QuantumShield — scan any domain for post-quantum TLS readiness." If it trends, it generates hundreds of free-tier signups.

5. **AWS Community Builder program:** Use the program's community channels to reach cloud architects. PQC is directly relevant to architects managing TLS in AWS environments. Write an AWS blog post or re:Post article about migrating AWS workloads to PQC.

6. **Security subreddits and communities:** r/netsec, r/cybersecurity, CISA partner channels, ISACA chapters.

### 4.2 Content Strategy

| Content Type | Target Audience | Channel | Frequency |
|---|---|---|---|
| "What is ML-KEM and why should you care?" explainer | Cloud architects, developers | LinkedIn, DEV.to | 2×/month |
| "How to read your QuantumShield report" | Security engineers | YouTube shorts, blog | At launch |
| "NSM-10 checklist for SMEs" | Compliance officers | LinkedIn, PDF download | 1×/month |
| PQC algorithm comparison table | Developers | GitHub Gist, blog | Once |
| Live domain scan (tweeted result) | General security | Twitter/X, LinkedIn | Weekly |

### 4.3 HijiBusy Ecosystem Integration

**HijiBusy Academy (training courses):**  
Launch a free course: "Introduction to Post-Quantum Cryptography for Engineers." This builds audience, signals expertise, and funnels learners to the QuantumShield product ("now scan your own infrastructure with QuantumShield Free").

**Digital Foundry (technical guides):**  
Publish free implementation guides: "Migrate your NGINX TLS to hybrid ML-KEM," "PQC readiness checklist for AWS ALB." These rank in search and position QuantumShield as the authoritative resource.

**Cross-sell path:** Academy student → reads Digital Foundry guide → runs QuantumShield free scan → upgrades to Professional for exportable report → refers their employer for Business tier.

---

## 5. Revenue Model Beyond SaaS

### 5.1 One-Time Assessment Reports

**PQC Readiness Assessment Report (one-time purchase):**  
Price: **$299–$999** per report depending on scope (single domain vs. full org inventory).  
Format: A PDF report covering cryptographic inventory, PQC grade, migration priority, and a 90-day roadmap. Produced semi-automatically by QuantumShield with a human review pass by the founder.  
Buyer: A compliance officer or CISO who needs a deliverable to show an auditor or board.  
Timeline pressure: Strongest selling moment is when an RFP or audit questionnaire mentions PQC readiness.

This is the **lowest-risk first-revenue milestone.** No subscription required. Can be sold before the full SaaS platform is complete.

### 5.2 Enterprise Migration Consulting

**PQC Migration Planning Engagement:**  
Price: **$3,000–$15,000** per engagement (5–20 days at $500–$1,000/day equivalent).  
Scope: Cryptographic inventory, algorithm mapping, migration roadmap, vendor selection guidance, implementation review.  
Buyer: CTO or CISO at a 50–500 person company in a regulated sector.  
Delivery: Remote (Zoom, async written deliverables).  
Constraint: The founder's time is the bottleneck. Cap at 2 engagements/quarter initially.

### 5.3 Developer Training Courses (HijiBusy Academy)

| Course | Price | Format | Audience |
|---|---|---|---|
| PQC Fundamentals (free) | $0 | 4 video modules | Developers, students |
| PQC Migration for Cloud Engineers | $49–$79 | 8 modules + lab exercises | Cloud architects |
| Implementing ML-KEM with Python and OpenSSL | $79–$129 | 10 modules + code labs | Backend developers |
| PQC Compliance for Security Teams | $149–$249 | 6 modules + case studies | CISOs, compliance officers |

Courses are low-maintenance recurring revenue once produced. They also legitimize the QuantumShield brand: a founder who teaches PQC credibly is trusted to sell PQC tools.

### 5.4 PQC Implementation Workshops

**Live virtual workshop (group, public):**  
Price: **$149–$299 per seat**, 4–6 hours.  
Format: Hands-on. Participants bring their own domain/stack. Use QuantumShield live during the workshop.  
Frequency: Monthly once there is an audience.

**Private team workshop:**  
Price: **$2,000–$5,000** flat for a 3–6 hour session for a team.  
Requires 3 months of brand-building before the first private booking is realistic.

### 5.5 Technical Content and Certification Prep

If ISACA, (ISC)², or CompTIA introduce PQC modules to their certifications (likely by 2027–2028), there is an opportunity for certification prep content. Prioritize only after those certifications are confirmed.

---

## 6. Product Landing Page Plan

### Page: `hijibusy.com.bd/quantumshield`

#### Headline
> **Is your infrastructure ready for the quantum threat?**

#### Subheadline
> QuantumShield scans your domains and APIs for quantum-vulnerable cryptography, grades your PQC readiness against NIST standards, and shows you exactly what to fix first.

#### Key Value Propositions (3–4)

1. **Know your exposure in minutes.** Scan any public domain and get a PQC readiness grade (A–F) based on live TLS inspection against ML-KEM / ML-DSA compatibility.
2. **Actionable, not just informational.** Every finding maps to a specific algorithm, a migration priority level, and a recommended fix — not a vague risk score.
3. **Built on open NIST standards.** No proprietary scoring. QuantumShield grades against FIPS 203, 204, and 205 — the same standards US federal agencies must meet by 2035.
4. **Built for teams, priced for humans.** Professional plans start at $29/month. No enterprise sales call required.

#### How It Works (3 Steps)

1. **Enter your domain.** QuantumShield probes your public TLS endpoints, certificate chains, and API surface.
2. **Receive your PQC grade.** A letter grade (A–F) with a cipher-by-cipher breakdown: which algorithms are quantum-safe, which are vulnerable, and severity level.
3. **Follow your migration roadmap.** Priority-ordered list of changes, algorithm replacements, and configuration steps. Export to PDF or CSV for your security team.

#### Feature Highlights

- **PQC Grade Dashboard** — single-view grade for all monitored domains
- **Algorithm Inventory** — list every cipher suite in use, flagged against NIST PQC categories
- **Migration Priority Score** — ranks which assets are most urgent to migrate (based on data sensitivity signals and algorithm age)
- **Weekly Automated Scans** — grade change alerts via email
- **Compliance Mapping** — shows which findings are relevant to NSM-10, NIS2, and PCI-DSS emerging guidance
- **Team Collaboration** — share reports, assign findings, track remediation (Business tier)

#### Proof / Credibility Section

- "Graded against NIST FIPS 203, 204, and 205 — finalized August 2024"
- "Built by an AWS Community Builder with 15+ years of security and cloud experience"
- Open methodology: link to a public GitHub repo documenting the scoring algorithm
- Example scan screenshot of a well-known public domain

#### Pricing Section Structure

Display all four tiers in a standard horizontal pricing table. Highlight Professional as "Most Popular." Provide a clear toggle: monthly / annual (annual shows savings). Include a one-line use-case description under each tier name ("Best for individual engineers" / "Best for small security teams" / etc.).

#### FAQ Topics (5–7 questions)

1. What does QuantumShield actually scan?
2. How is the PQC grade calculated?
3. Is QuantumShield NIST-compliant?
4. What is the difference between Free and Professional?
5. Can I scan internal/private domains?
6. What do I do after I get my grade?
7. Is my domain data stored or shared?

#### CTA

Primary: **"Scan Your Domain Free"** (no login required for the first scan; email capture after result).  
Secondary: **"Join the waitlist"** (pre-launch phase).  
Tertiary: **"See a sample report"** (downloadable PDF demo report — build this before the page goes live).

#### Technical Credibility Section

Short section (below the fold): list the specific FIPS standards, link to NIST, mention open-source components used in scanning (e.g., OpenSSL 3.x, testssl.sh methodology), and state the data handling policy (no plaintext keys stored, scans probe only public endpoints).

---

## 7. Launch Readiness Checklist

### 7.1 Technical Prerequisites

| Item | Required for | Status |
|---|---|---|
| Domain TLS scan engine (probe cipher suites, detect ML-KEM hybrid) | Free tier | Not built |
| PQC grade calculation logic (A–F algorithm) | Free tier | Not built |
| Shareable result URL (domain-indexed, cacheable) | Free tier virality | Not built |
| Email capture on free result | Conversion funnel | Not built |
| PDF report generation | Professional tier conversion gate | Not built |
| Multi-domain inventory dashboard | Professional / Business | Not built |
| Automated weekly scan scheduler | Professional / Business | Not built |
| Paddle checkout integration | Paid tier | Architecture exists (from prior work) |
| Auth system (login, team seats) | Business tier | Not built |
| API (JSON export) | Business tier | Not built |

**Minimum for a paying customer:** Domain scan + grade + PDF export + Paddle checkout. Everything else can follow in later phases.

### 7.2 Legal Prerequisites

| Item | Notes |
|---|---|
| Privacy policy | Must cover domain scan data retention, email collection |
| Terms of service | Must cover acceptable use (no scanning third-party domains without permission) |
| Data processing policy | GDPR-relevant for EU customers |
| Acceptable use policy | Critical: clarify the user may only scan domains they own or have permission to scan |

> **Founder approval required** before publishing legal pages (per established preference). Do not publish to production without founder sign-off.

### 7.3 Trust and Credibility Signals

| Signal | How to Get It |
|---|---|
| Public methodology document | Write and publish before launch |
| Sample report (PDF) | Generate manually from a well-known public domain |
| Open-source component transparency | GitHub repo for scoring logic |
| "Built by an AWS Community Builder" badge | Already available from AWS program |
| At least one case study or demo scan of a notable public domain | Use hijibusy.com.bd itself as example |
| NIST standards references on page | Copy from NIST public materials (not under copyright) |

### 7.4 Support Capacity (Solo Founder)

| Scenario | Realistic handling |
|---|---|
| Free tier users | Async email only; FAQ page covers 80% of questions |
| Professional tier users | 24-hour email response target; no live chat initially |
| Business tier users | 24-hour email + Loom/Zoom for onboarding call |
| Enterprise | Full-service, but do not accept Enterprise customers until Business tier is stable |

**Hard limit:** The founder cannot support more than ~20 Business tier accounts actively before needing to hire. Plan product-led support (thorough docs, in-app tooltips, sample reports) to reduce support load from the start.

### 7.5 Pricing Validation Before Building

Before writing the scan engine, validate:

1. **Demand test:** Post a free domain scanner (even a minimal version using testssl.sh output) and see if 100 people use it in the first 2 weeks.
2. **Email collection:** Does the free result screen convert 10%+ of visitors to email subscribers?
3. **Conversion test:** Would at least 3 people in your first 100 email subscribers pay $29/month for a PDF export? One direct email asking "would you pay $29 for a clean PDF version of this report?" answers this.
4. **Enterprise signal:** A single inbound enterprise inquiry (someone asking about private deployment or compliance mapping) validates the top-tier before building it.

---

## 8. Highest-Risk Assumptions

These are the assumptions that must be proven wrong or confirmed before significant engineering investment:

| Assumption | Risk Level | How to Test |
|---|---|---|
| Organizations will use a Bangladesh-branded PQC tool | **High** | Test with anonymous brand or white-label; measure conversion by geography |
| Free domain scan will convert 1–3% to Professional | **High** | Run a landing page with email capture before building; watch for inbound payment interest |
| $29/mo price point is viable (not too low, not too high) | **Medium** | Survey 10–20 contacts; test with Paddle at launch |
| Solo founder can maintain scan accuracy as TLS stacks evolve | **Medium** | Use open-source scanning libraries; build update process from day one |
| PQC tooling demand reaches SME market before 2028 | **Medium** | The federal mandate drives large enterprise first; SME demand may lag 2–3 years |
| One-time report at $299 sells before SaaS is ready | **Low risk** | Can test immediately by offering manually-produced reports to LinkedIn contacts |

---

## 9. Recommended Phase 0 Actions

The goal of Phase 0 is **validation before engineering investment.** Ranked by effort and expected learning:

1. **Publish a free domain scanner** using existing open-source tools (testssl.sh + minimal UI). Measure daily unique scans after a Product Hunt or HN post. Target: 500 scans in first month. *(2–3 days effort)*
2. **Create a sample PQC report PDF** for `hijibusy.com.bd` itself. Use this as the product demo. *(1 day effort)*
3. **Write 3 "how-to" articles** on PQC migration (LinkedIn + blog). Measure readership. *(3–5 days effort, recurring)*
4. **Email 20 security professionals** in your network with the free scanner link. Ask if they would pay $29/mo for a PDF export and weekly alerts. Record responses. *(1 day effort)*
5. **Register the QuantumShield brand** (or use HijiBusy QuantumShield) on Product Hunt as a "coming soon" with a waitlist. *(2 hours effort)*

---

## 10. References and Sources

- Precedence Research. "Post Quantum Cryptography (PQC) Market Size, 2026–2035." precedenceresearch.com, accessed December 2026.
- CISA. "Post-Quantum Cryptography Initiative." cisa.gov/quantum, accessed December 2026.
- NIST. FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA). August 2024.
- OMB Memorandum M-23-02. "Migrating to Post-Quantum Cryptography." November 2022.
- Detectify. "Pricing." detectify.com/pricing/, accessed December 2026. (Used as adjacent SaaS pricing benchmark.)
- PKI Consortium. "Post-Quantum Cryptography Conference 2025, Kuala Lumpur." pkic.org, 2025.
- Keyfactor. PQC Conference presence and team. keyfactor.com, accessed December 2026.
- Unisys. "Unisys Launches PQC Capabilities." unisys.com, March 2025.
- Utimaco. "Quantum Protect launch." utimaco.com, April 2025.

> Competitor pricing (Keyfactor, Venafi, DigiCert, Entrust, Crypto4A, CryptoNext, SandboxAQ) is **not publicly listed**. All notes above reflect publicly known product categories, not confirmed prices. Obtain a custom quote from each vendor before making direct price comparisons in marketing materials.

---

*Document version: 0.1 — Phase 0 research draft. Reviewed by: founder. Next review: Phase 1 technical scoping.*
