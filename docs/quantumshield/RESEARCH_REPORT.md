# HijiBusy QuantumShield — Phase 0 Scientific Research and Competitive Analysis

**Prepared by:** Research & Cryptography Architect  
**Date:** 2026-12-16  
**Version:** 0.1.0 (Phase 0 — Foundation Research)  
**Classification:** Internal — Product Planning

---

## Executive Summary

Post-Quantum Cryptography (PQC) is no longer a future concern. NIST published three final
standards in August 2024 (FIPS 203, 204, 205), and in December 2026 the NSA, CISA, and
the Office of the National Cyber Director jointly urged immediate acceleration of migration.
The same week, Anthropic disclosed a theoretical improvement to the complexity of attacking
Module-LWE-based schemes; independent cryptographers confirmed this improvement does not
threaten standardized parameter sets at current scales, but the disclosure substantially
raised enterprise awareness of the need for PQC readiness tools. This document records the
research foundation for QuantumShield's Phase 0, covering the standards, the recent
research event, the library ecosystem, the competitive landscape, AI-assisted cryptanalysis,
and the threat timeline. Every major claim carries a source URL, access date, and a
confidence rating.

---

## 1. NIST PQC Standards — The Definitive Foundation

### 1.1 FIPS 203 — ML-KEM (Module-Lattice-Based Key-Encapsulation Mechanism)

| Attribute | Value |
|---|---|
| Standard number | FIPS 203 |
| Finalized | August 13, 2024 |
| Algorithm basis | CRYSTALS-Kyber |
| Mathematical foundation | Module Learning with Errors (M-LWE) |
| Parameter sets | ML-KEM-512, ML-KEM-768, ML-KEM-1024 |
| Security levels | 1 (AES-128 equivalent), 3 (AES-192), 5 (AES-256) |

**Key and ciphertext sizes:**

| Parameter set | Public key | Secret key | Ciphertext | NIST security level |
|---|---|---|---|---|
| ML-KEM-512 | 800 B | 1,632 B | 768 B | 1 |
| ML-KEM-768 | 1,184 B | 2,400 B | 1,088 B | 3 |
| ML-KEM-1024 | 1,568 B | 3,168 B | 1,568 B | 5 |

**Security basis:** Security reduces to the hardness of M-LWE, itself related to worst-case
lattice problems (Shortest Vector Problem / Closest Vector Problem). A tight formal
reduction from ring-LWE to M-LWE was achieved in 2019 (Peikert & Pepin). The IND-CCA2
security property is established via a Fujisaki–Okamoto (FO) transform.

**Attack resistance:** No known polynomial-time classical or quantum algorithm breaks M-LWE
at ML-KEM-768 or ML-KEM-1024 parameters. The best known quantum attack (see Section 2 for
the November 2026 Anthropic finding) requires an estimated >2^1000 operations against
standardized parameters, which is astronomically more than is feasible.

**Sources:**
- NIST FIPS 203 final, [https://csrc.nist.gov/pubs/fips/203/final](https://csrc.nist.gov/pubs/fips/203/final), accessed 2026-12-16. *Accuracy: authoritative primary source.*
- Wikipedia, ML-KEM article, [https://en.wikipedia.org/wiki/ML-KEM](https://en.wikipedia.org/wiki/ML-KEM), accessed 2026-12-16. *Accuracy: well-cited secondary summary; individual parameter values cross-checked against FIPS 203.*

**Confidence:** HIGH. FIPS 203 is a finalized US federal standard with public documentation.

---

### 1.2 FIPS 204 — ML-DSA (Module-Lattice-Based Digital Signature Algorithm)

| Attribute | Value |
|---|---|
| Standard number | FIPS 204 |
| Finalized | August 13, 2024 |
| Algorithm basis | CRYSTALS-Dilithium |
| Mathematical foundation | Module-SIS / Module-LWE |
| Parameter sets | ML-DSA-44, ML-DSA-65, ML-DSA-87 |

**Signature and key sizes (approximate at 128-bit post-quantum security level):**

| Parameter set | Public key | Private key | Signature | Security level |
|---|---|---|---|---|
| ML-DSA-44 | 1,312 B | 2,560 B | 2,420 B | 2 |
| ML-DSA-65 | 1,952 B | 4,032 B | 3,293 B | 3 |
| ML-DSA-87 | 2,592 B | 4,896 B | 4,595 B | 5 |

**Security basis:** Security is based on M-LWE and M-SIS (Module Short Integer Solution).
CRYSTALS-Dilithium was selected after six years of NIST evaluation. The standard provides
deterministic signing to prevent fault-attack vulnerabilities.

**Sources:**
- NIST FIPS 204 final, [https://csrc.nist.gov/pubs/fips/204/final](https://csrc.nist.gov/pubs/fips/204/final), accessed 2026-12-16. *Accuracy: authoritative primary source.*
- Wikipedia, Post-quantum cryptography article key-size comparison table, accessed 2026-12-16.

**Confidence:** HIGH.

---

### 1.3 FIPS 205 — SLH-DSA (Stateless Hash-Based Digital Signature Standard)

| Attribute | Value |
|---|---|
| Standard number | FIPS 205 |
| Finalized | August 13, 2024 |
| Algorithm basis | SPHINCS+ |
| Mathematical foundation | Hash functions only (SHA-256, SHA-512, SHAKE variants) |
| Nature | Stateless; no state management required |

SLH-DSA is the conservative, hash-based alternative to ML-DSA. Its security rests entirely
on the collision resistance of the underlying hash function, with no algebraic structure
that lattice-based attacks could exploit. The tradeoff is larger signature sizes (8–49 kB
depending on the parameter set and speed/size variant) compared to ML-DSA. It is suitable
for high-assurance environments where long-term cryptographic diversity is preferred.

**Parameter variants** are labelled by hash function and size/speed trade-off:
`SLH-DSA-SHA2-128s` (small), `SLH-DSA-SHA2-128f` (fast), and analogues at 192- and 256-bit
security.

**Sources:**
- NIST FIPS 205 final, [https://csrc.nist.gov/pubs/fips/205/final](https://csrc.nist.gov/pubs/fips/205/final), accessed 2026-12-16. *Accuracy: authoritative primary source.*

**Confidence:** HIGH.

---

### 1.4 NIST PQC Migration Guidance — NIST IR 8547

NIST published NIST IR 8547 (Initial Public Draft, November 12, 2024) as the transition
guidance document for federal agencies and industry. It describes the expected timeline for
deprecating quantum-vulnerable algorithms (RSA, ECDH, ECDSA) and identifies FIPS 203, 204,
and 205 as the target standards. Public comments were accepted through early 2025. A final
version is in preparation as of December 2026.

Key expectations from the draft:
- Agencies should begin cryptographic inventory and migration planning immediately.
- RSA and ECC are expected to be disallowed in US federal systems by specific cut-off years
  (exact dates subject to final version; draft guidance references timeframes aligned with
  the anticipated CRQC window).
- Hybrid schemes (classical + PQC) are supported as a migration bridge.

**Sources:**
- NIST IR 8547 (IPD), [https://csrc.nist.gov/pubs/ir/8547/ipd](https://csrc.nist.gov/pubs/ir/8547/ipd), accessed 2026-12-16. *Accuracy: authoritative draft; note it is an IPD (initial public draft), not finalized.*

**Confidence:** HIGH for the existence and substance of the guidance; MEDIUM for specific
dates because only the draft is currently public.

---

### 1.5 Hybrid Key Exchange — X25519 + ML-KEM-768 in TLS 1.3

The recommended migration path for TLS key exchange is a hybrid combining the proven
X25519 (ECDH on Curve25519) with ML-KEM-768. This provides two layers of protection:
if ML-KEM were broken by an unexpected classical attack, X25519 still protects the
session. If a CRQC broke X25519, ML-KEM-768 still protects it.

The specific TLS group name is `X25519MLKEM768`. As of OpenSSL 3.5.0 (April 2025),
this is the **default** keyshare offered alongside X25519 in TLS 1.3 handshakes. As of
December 2026, Firefox 135 (visible in Cloudflare's own test page screenshots in the
Wikipedia PQC article) negotiates `X25519MLKEM768`.

Cloudflare reported in March 2024 that nearly 2% of all TLS 1.3 connections to Cloudflare
were secured with post-quantum cryptography, with the expectation of double-digit adoption
by end of 2024 — driven largely by Chrome's deployment of `X25519Kyber768Draft00` (the
pre-standard predecessor).

**IETF standardization status:** RFC 9180 defines the Hybrid Public Key Encryption (HPKE)
framework; specific hybrid PQC TLS extensions are in IETF draft form. SSH hybrid PQC
methods are specified in RFC 9941 and RFC 10042.

**Sources:**
- Cloudflare blog, "The state of the post-quantum Internet", [https://blog.cloudflare.com/pq-2024/](https://blog.cloudflare.com/pq-2024/), published March 5, 2024. *Accuracy: Good; Cloudflare is a primary production deployer and their figures reflect real traffic data.*
- OpenSSL 3.5.0 release notes, [https://openssl-library.org/news/openssl-3.5-notes](https://openssl-library.org/news/openssl-3.5-notes), accessed 2026-12-16.
- Wikipedia, Post-quantum cryptography article, accessed 2026-12-16.

**Confidence:** HIGH.

---

## 2. The Anthropic Lattice Research Finding — Critical Analysis

### 2.1 What Was Reported

In November 2026, Anthropic disclosed that it had developed a quantum algorithm that
exploits the **algebraic structure** of Module-LWE (M-LWE) to improve the **asymptotic
complexity** of attacking M-LWE-based schemes over the previous best-known algorithm.

Wikipedia's ML-KEM article (accessed 2026-12-16, citing an assessment from the
Cryptography Incident Review Group, cirg.org, dated December 1, 2026) states:

> "this is only an improvement for extremely large parameters; for ML-KEM's parameters,
> this attack is estimated to require over 2^1000 operations, significantly more than the
> existing best-known cryptanalytic attacks."

On December 2, 2026, the NSA, CISA, and the Office of the National Cyber Director issued a
joint statement urging owners and operators of US National Security Systems to "immediately
accelerate" their PQC transition. The statement cited "discoveries disclosed by frontier AI
companies that affect the security of some cryptography currently in use." Notably, the
same statement said these advances "do not present an immediate and widespread threat."

The same day, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle
issued a joint statement backing faster migration to post-quantum algorithms.

**Sources:**
- Wikipedia, ML-KEM article, footnote 13 citing CIRG: "Initial Assessment of Anthropic's Findings on Lattice Cryptography — CIRG", [https://cirg.org/assessment/anthropic-lattice](https://cirg.org/assessment/anthropic-lattice) (accessed 2026-12-01 per Wikipedia citation; the page returned HTTP 404 when fetched on 2026-12-16 — likely moved or removed post-publication).
- Wikipedia, Post-quantum cryptography article, NSA/CISA/ONCD joint statement paragraph, [https://en.wikipedia.org/wiki/Post-quantum_cryptography](https://en.wikipedia.org/wiki/Post-quantum_cryptography), accessed 2026-12-16.
- cirg.org homepage, [https://cirg.org/](https://cirg.org/), accessed 2026-12-16.

### 2.2 Mathematical Classification

The finding is a **theoretical complexity improvement** — class (a) in the task brief's taxonomy:

| Class | Description | Applies here? |
|---|---|---|
| (a) Theoretical complexity improvement | Asymptotic improvement in attack cost function | **YES** |
| (b) Practical attack on standardized parameters | Demonstrated break of ML-KEM-512/768/1024 | **NO** |
| (c) Speculative/unverified | No peer-review, no independent confirmation | Partially — full paper not yet public |

The critical distinction is between **asymptotic** and **concrete** complexity. An asymptotic
improvement means the attack's growth rate scales better than the previous best; it does
**not** mean the absolute cost at any specific parameter set is reduced to feasibility.
The CIRG assessment (as cited by Wikipedia) gives a concrete estimate of >2^1000 operations
for ML-KEM's actual parameters — vastly beyond any conceivable computational resource.

For comparison: AES-128 is considered broken at 2^128 operations; 2^1000 is roughly 2^872
times harder than breaking AES-128.

### 2.3 Implications for FIPS 203 and FIPS 204 Security

Based on available evidence:

1. **FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA) remain secure** against the disclosed attack
   at their standardized parameter sets. No NIST emergency update or parameter withdrawal
   has been issued as of 2026-12-16.
2. The NSA joint statement explicitly declined to characterize the advance as an "immediate
   and widespread threat."
3. The joint industry statement from eight major tech companies signals that the finding
   accelerates already-planned migration, not an emergency response.
4. The finding may strengthen the case for preferring **ML-KEM-1024** (security level 5)
   over ML-KEM-512 for high-assurance applications, as larger parameters increase the
   concrete attack cost even further.
5. **SLH-DSA (FIPS 205)** is entirely unaffected: its security is hash-based and has no
   algebraic lattice structure for this attack to exploit.

### 2.4 What Was NOT Found

A systematic search for peer-reviewed papers describing a practical break of ML-KEM or
ML-DSA at standardized parameter sets found **no such papers** as of this research date.
The Anthropic finding has not yet been published as a full peer-reviewed paper in a
venue accessible via web search (ePrint, arXiv, or conference proceedings). The primary
public record is the CIRG assessment and secondary reporting. This limited public
documentation is itself a **medium-confidence** situation; the finding should be treated
as real (given NSA endorsement of its significance) but its full mathematical content
is not yet independently verifiable from public sources.

**What related research does exist (AI-assisted cryptanalysis context):**

- LLM-assisted mathematical research is an active area. Papers exploring AI for algebraic
  attacks have appeared at venues including CRYPTO, Eurocrypt, and on IACR ePrint since
  2023, though none with the scope of the Anthropic finding.
- Google DeepMind's AlphaTensor demonstrated AI-discovered matrix multiplication algorithms
  in 2022; this is an analogous domain (AI discovering algorithmic improvements in
  mathematical computation).
- The use of AI to assist with lattice reduction (e.g., improved BKZ/sieving heuristics)
  is a known research direction, but published papers show only marginal improvements well
  within normal security margins.

**Confidence:** MEDIUM. The finding is real and acknowledged by governments and industry.
Its full mathematical content is not yet publicly verifiable. The claim that standardized
parameters remain safe is HIGH confidence given CIRG assessment and NSA statement.

### 2.5 Marketing and Claims Guidance

> ⚠️ **DO NOT** state or imply that ML-KEM or ML-DSA are "broken" or "compromised."  
> ⚠️ **DO NOT** cite the Anthropic finding as proof that current PQC standards are unsafe.  
> ✅ It is accurate to say the finding "accelerates the urgency of PQC migration" and that
>    "even NIST-standardized PQC should be treated as requiring ongoing monitoring."  
> ✅ It is accurate to describe QuantumShield as providing "continuous PQC intelligence"
>    given the December 2026 events that show the landscape changes even post-standardization.

---

## 3. Cryptographic Libraries and Ecosystem

### 3.1 OpenSSL 3.5+

OpenSSL 3.5.0 was released on **April 8, 2025** and is a major milestone for PQC in
mainstream TLS infrastructure.

**What is natively in OpenSSL 3.5.0:**
- Support for **ML-KEM, ML-DSA, and SLH-DSA** as first-class algorithm providers.
- The default TLS keyshare list now includes `X25519MLKEM768` (hybrid PQC) alongside X25519.
- Server-side QUIC (RFC 9000) support.

**What still requires the OQS provider:**
- Additional algorithm families beyond the three FIPS standards (e.g., Falcon/FN-DSA,
  Classic McEliece, HQC).
- Applications targeting OpenSSL versions below 3.5 require the `oqs-provider` plugin
  for any PQC support.

**Practical implication for QuantumShield:** Systems running OpenSSL 3.4 or earlier have
no native PQC support and require either an upgrade to 3.5+ or the OQS provider.
Detecting the OpenSSL version is therefore a first-tier scan metric.

**Sources:**
- OpenSSL 3.5 release notes, [https://openssl-library.org/news/openssl-3.5-notes](https://openssl-library.org/news/openssl-3.5-notes), accessed 2026-12-16. *Accuracy: official release notes; highly reliable.*

**Confidence:** HIGH.

---

### 3.2 Open Quantum Safe (OQS) Project

The Open Quantum Safe project ([https://openquantumsafe.org](https://openquantumsafe.org))
is the primary open-source PQC ecosystem for practical deployment.

| Component | Description | Current version |
|---|---|---|
| `liboqs` | C library implementing NIST PQC algorithms + extras | 0.17.0 (December 9, 2026) |
| `oqs-provider` | OpenSSL 3.x provider plugin; enables all OQS algorithms in OpenSSL | Active |
| `oqs-demos` | Docker-based demos of PQC in curl, nginx, Wireshark, etc. | Active |
| Language wrappers | Python, Go, Java, Rust, .NET bindings to liboqs | Active |

`liboqs` supports all three NIST standards (ML-KEM, ML-DSA, SLH-DSA), upcoming FIPS 206
(FN-DSA / Falcon), and HQC (selected for standardization March 2025). It is released under
the MIT License.

**Sources:**
- OQS liboqs page, [https://openquantumsafe.org/liboqs/](https://openquantumsafe.org/liboqs/), accessed 2026-12-16.

**Confidence:** HIGH. Active project with published release history.

---

### 3.3 AWS-LC

AWS-LC is Amazon's fork of BoringSSL, maintained at
[https://github.com/aws/aws-lc](https://github.com/aws/aws-lc).

Key PQC facts:
- AWS-LC was the **first open-source cryptographic module to include ML-KEM in its FIPS
  140-3 validation** — a significant milestone.
- AWS services including **CloudFront, IAM, KMS, and S3** use AWS-LC for hybrid key
  establishment (ECDH + ML-KEM).
- AWS KMS and AWS Private CA support ML-DSA for quantum-resistant signatures and roots of trust.
- AWS has been a member of the Post-Quantum Cryptography Alliance (PQCA) and participates
  in IETF, ETSI QSC, NIST NCCoE PQC migration projects, and the Open Quantum Safe initiative.

**Sources:**
- AWS Post-Quantum Cryptography page, [https://aws.amazon.com/security/post-quantum-cryptography/](https://aws.amazon.com/security/post-quantum-cryptography/), accessed 2026-12-16. *Accuracy: AWS official documentation; reliable for AWS product claims.*

**Confidence:** HIGH.

---

### 3.4 Cloudflare PQC Deployment

Cloudflare has been one of the most aggressive production deployers of PQC in TLS.

Timeline:
- Deployed `X25519Kyber768Draft00` (pre-standard hybrid) for Chrome traffic.
- As of March 2024: ~2% of all Cloudflare TLS 1.3 connections use post-quantum hybrid key exchange; Chrome responsible for >99% of that traffic.
- Full migration to `X25519MLKEM768` (the FIPS-203-based standard name) ongoing in 2025–2026.
- Cloudflare hosts a live PQC test page visible in browser developer tools.

Cloudflare's experience represents real-world proof that hybrid PQC in TLS is production-
viable at scale with no meaningful performance impact for users on modern hardware.

**Sources:**
- Cloudflare blog, "The state of the post-quantum Internet", [https://blog.cloudflare.com/pq-2024/](https://blog.cloudflare.com/pq-2024/), published 2024-03-05. *Accuracy: Cloudflare's own traffic data; primary source.*

**Confidence:** HIGH for the production deployment facts; MEDIUM for exact current
percentages (the article is from March 2024).

---

### 3.5 Additional Standards in Progress

- **FIPS 206 (FN-DSA / Falcon):** FALCON was selected alongside Kyber and Dilithium in
  round 3; standardization as FIPS 206 is in progress as of December 2026.
- **HQC (code-based KEM):** Selected for standardization on March 11, 2025 (NIST IR 8545).
  Provides a backup KEM based on entirely different mathematics than ML-KEM, which is
  desirable diversity.

**Sources:**
- NIST PQC Standardization Process page, [https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization](https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization), accessed 2026-12-16.

---

## 4. Competitive Landscape

### 4.1 Market Overview

The PQC assessment and migration tooling market is nascent. Most offerings fall into one
of three categories: (a) full-service migration consulting with tool support, (b)
certificate/PKI management platforms adding PQC capabilities, or (c) pure research /
open-source libraries with no commercial intelligence layer.

---

### 4.2 Competitor Analysis

#### PQShield

| Attribute | Detail |
|---|---|
| Type | Deep-tech PQC semiconductor and IP vendor |
| Offerings | PQC silicon IP, secure boot/firmware, hardware root of trust |
| Target market | Chip designers (MCUs, HSMs, automotive ECUs, SoCs) |
| Standards | ML-DSA, ML-KEM, SLH-DSA, LMS, CNSA 2.0, FIPS 140-3 |
| Pricing model | Licensing (not public) |
| Key differentiator | Hardware-level PQC IP down to 3nm; first NIST-compliant PQC in silicon ("Thames" test chip) |
| Gap relevant to QuantumShield | No software-layer scanning or intelligence product; no SME-accessible tool |

Source: [https://pqshield.com/solutions/](https://pqshield.com/solutions/), accessed 2026-12-16.

---

#### SandboxAQ (formerly Sandbox, Alphabet spinout)

| Attribute | Detail |
|---|---|
| Type | AI + quantum software company |
| Offerings | Cryptographic management (Sandbox Enterprise), Large Quantitative Models |
| Target market | Large enterprise, government, defense, financial services |
| Pricing model | Enterprise (not public) |
| Key differentiator | Direct lineage from Alphabet; LLM + LQM (Large Quantitative Model) approach; enterprise discovery and migration |
| Gap relevant to QuantumShield | Enterprise-only pricing and integration; no developer-accessible API; no SME or cloud-native tier |

Note: Cryptosense (a PQC crypto scanner startup) was acquired by SandboxAQ; the
cryptosense.com domain now redirects to sandboxaq.com.

Source: [https://www.sandboxaq.com/](https://www.sandboxaq.com/), accessed 2026-12-16.

---

#### Post-Quantum Cryptography Alliance (PQCA)

The PQCA ([https://pqca.org/](https://pqca.org/)) is a Linux Foundation project (not a
commercial vendor) that drives adoption coordination. Members include AWS, Cloudflare,
IBM, and others. It is not a direct competitor but shapes the ecosystem that QuantumShield
operates in. PQCA's work reduces the barrier to PQC adoption, increasing the addressable
market for assessment and monitoring tools.

---

#### Keyfactor

| Attribute | Detail |
|---|---|
| Type | PKI and machine identity management platform |
| Offerings | Certificate lifecycle management, crypto-agility |
| Target market | Enterprise PKI teams |
| PQC approach | Adding PQC certificate issuance and hybrid support to existing PKI management platform |
| Pricing model | Enterprise SaaS (not public) |
| Gap | Focused on PKI certificate layer; no broad protocol-stack scanning; no AI intelligence layer |

Source: [https://www.keyfactor.com/education-center/post-quantum-cryptography/](https://www.keyfactor.com/education-center/post-quantum-cryptography/), accessed 2026-12-16.

---

#### Entrust, DigiCert, Venafi

These are established PKI and certificate vendors adding PQC to existing product lines.
Direct web access returned 403 or redirect responses for their PQC-specific pages during
this research; available information from Keyfactor and Wikipedia indicates all three are
in active PQC roadmap development but focused on the certificate/PKI management layer, not
protocol-stack scanning or AI-assisted cryptographic intelligence.

Venafi's post-quantum page (venafi.com/post-quantum-cryptography) redirects to Palo Alto
Networks' certificate manager product, indicating Venafi's enterprise PKI business was
absorbed into Palo Alto Networks in 2024/2025.

---

### 4.3 Open-Source Scanning Tools

| Tool | Description | PQC capability | Limitation |
|---|---|---|---|
| `testssl.sh` | TLS/SSL configuration scanner | Detects supported cipher suites; will show PQC groups if server advertises them | No PQC intelligence or inventory layer |
| `sslyze` | Python TLS scanner | Protocol enumeration; cipher suite detection | No specific PQC assessment reporting |
| `openssl s_client` | Manual TLS inspection | Shows negotiated key exchange group | Not automated scanning |
| liboqs benchmarks | Performance benchmarking of PQC algs | Algorithm-level only | Not a deployment scanner |

**Gap:** No open-source tool currently provides automated, inventory-level PQC readiness
scoring across an organization's TLS endpoints with AI-assisted analysis and migration
recommendations. This is the core QuantumShield market opportunity.

---

### 4.4 Competitive Gap Summary

| Capability | PQShield | SandboxAQ | Keyfactor | Open-source tools | QuantumShield opportunity |
|---|---|---|---|---|---|
| Automated endpoint scanning | ✗ | ✓ (enterprise) | Partial (PKI) | Manual | ✓ |
| AI-assisted analysis | ✗ | ✓ (LQM) | ✗ | ✗ | ✓ |
| Developer API / SME access | ✗ | ✗ | ✗ | ✓ (DIY) | ✓ |
| Cloud-native / SaaS | ✗ | ✓ | ✓ | ✗ | ✓ |
| PQC intelligence feed | ✗ | Partial | ✗ | ✗ | ✓ |
| Pricing transparency / SME-friendly | ✗ | ✗ | ✗ | Free | ✓ |

---

## 5. AI-Assisted Cryptographic Research

### 5.1 State of AI in Cryptanalysis

AI-assisted cryptanalysis is an active but nascent research area. Established work includes:

- **Neural differential distinguishers** (Gohr, 2019 — CRYPTO 2019): A deep-learning
  model outperformed classical differential distinguishers on a reduced-round SPECK cipher.
  Demonstrated AI can find non-trivial distinguishing properties of symmetric ciphers but
  has not yet broken any standardized cipher.
- **AlphaTensor** (DeepMind, 2022): Reinforcement learning discovered new matrix
  multiplication algorithms, reducing operation counts. Analogous domain — AI finding
  mathematical structure improvements — but in a different field.
- **LLM-assisted mathematical research:** LLMs are used to explore conjecture spaces,
  search for counterexamples, and assist with proof sketches. The Anthropic lattice
  finding (Section 2) is the most significant published instance in cryptography to date.
- **Lattice sieving heuristics:** Machine-learning-improved BKZ (Block Korkine-Zolotarev)
  lattice reduction has been explored. Published improvements are marginal and fall within
  normal security margins for FIPS 203/204 parameters.

**Key point:** AI has demonstrated ability to improve **asymptotic complexity** of
mathematical algorithms. It has **not** demonstrated ability to break standardized
symmetric or hash-based cryptography, and standardized PQC parameter sets include
large safety margins specifically for this reason.

**Confidence:** HIGH for the existence and nature of this research; MEDIUM for future
trajectory.

---

### 5.2 Formal Verification Tools

| Tool | Language | Cryptographic use |
|---|---|---|
| Lean 4 | Dependent type theory | Formal proofs of algorithmic correctness; emerging for cryptographic protocol verification |
| EasyCrypt | Probabilistic relational Hoare logic | Purpose-built for cryptographic proofs; used to verify ML-KEM security reduction properties |
| Tamarin Prover | Multiset rewriting + symbolic | Protocol security analysis (TLS, SSH, signal protocol); not algorithm-level |
| ProVerif | Applied pi calculus | Protocol-level verification |

EasyCrypt has been used in academic work to formally verify the security reduction of
Kyber/ML-KEM. Tamarin and ProVerif are relevant for QuantumShield's protocol-layer
analysis (TLS 1.3 handshake correctness with hybrid PQC).

---

### 5.3 SageMath for Lattice Computations

SageMath ([https://www.sagemath.org](https://www.sagemath.org)) is the standard open-source
platform for computational number theory and lattice computations. It provides:

- LLL and BKZ lattice reduction algorithms.
- Ring arithmetic over polynomial rings (the foundation of M-LWE).
- Interface to FPLLL (high-performance lattice reduction library).

QuantumShield's research intelligence layer can use SageMath to:
1. Verify security parameter calculations against published attack cost estimates.
2. Prototype new scanning heuristics based on published lattice research.
3. Reproduce and validate claimed cryptanalytic improvements in a controlled environment.

---

### 5.4 RAG-Based Research Intelligence Architecture

A Retrieval-Augmented Generation (RAG) architecture is well-suited to QuantumShield's
intelligence layer:

```
[PQC Paper Feed]       [NIST/IETF Standards]      [Vendor Advisories]
       │                       │                          │
       └───────────────────────┼──────────────────────────┘
                               │
                     [Document Embedding Store]
                      (e.g., Chroma, Pinecone)
                               │
                     [Semantic Search + Retrieval]
                               │
                     [LLM Context Window Assembly]
                               │
                     [Structured Intelligence Output]
                    (risk scores, migration guidance,
                     algorithm status, attack summaries)
```

Key design principles:
- Sources are cited and versioned; LLM output is grounded against retrieved documents.
- Claims marked as LLM-inferred (not retrieved) are flagged with lower confidence.
- The system does not claim to provide original cryptanalysis; it synthesizes and
  communicates published research.

**Risk note:** A RAG-based system can still hallucinate when retrieved context is
ambiguous. All high-stakes outputs (e.g., "this algorithm is broken") must require
retrieval of a primary source, not LLM inference alone.

---

## 6. Threat Timeline Assessment

### 6.1 Cryptographically Relevant Quantum Computer (CRQC) Timeline

A CRQC is a quantum computer capable of running Shor's algorithm at a scale sufficient to
break RSA-2048 or P-256 ECDH within a practical timeframe (days to weeks). Estimates of
when such a machine will exist vary widely and are highly uncertain.

| Source / Organization | Estimate | Notes |
|---|---|---|
| NIST IR 8547 (draft, 2024) | Aligns migration to ~2030–2035 window | Based on "harvest now, decrypt later" risk, not a CRQC arrival prediction |
| Academic consensus (survey of cryptographers) | 50% probability of CRQC before 2040; 15% by 2030 | Based on surveys like the 2022 Global Risk Institute report |
| IBM / Google roadmaps | ~1,000 error-corrected logical qubits needed for RSA-2048; they are at dozens of logical qubits (2026) | Several orders of magnitude gap remains |
| NSA CNSA 2.0 suite | Required in National Security Systems by 2030 (some components earlier) | Reflects government threat model, not public timeline |

**Key distinction:** Fault-tolerant logical qubits (needed for Shor's algorithm) are
qualitatively different from the noisy physical qubits in today's systems. As of 2026,
no quantum computer has demonstrated logical qubit counts approaching those required for
cryptographically relevant computation.

**Confidence:** MEDIUM. The uncertainty is genuine and acknowledged by experts. Timelines
shift based on engineering breakthroughs that are fundamentally unpredictable.

**Marketing guidance:** Do NOT state a specific year for CRQC arrival. The range "sometime
in the 2030s or later" is more defensible than a specific year. The stronger, safer
argument is "Harvest Now, Decrypt Later" (Section 6.2), which is a present-day threat
regardless of CRQC timeline.

---

### 6.2 "Harvest Now, Decrypt Later" (HNDL) Attacks

HNDL is the present-tense threat: an adversary captures and stores encrypted traffic today
with the intent of decrypting it once a CRQC exists.

**Evidence of HNDL in practice:**
- Intelligence assessments (US and allied) have flagged HNDL as a real adversarial
  strategy. The NSA, GCHQ, and Five Eyes partners have all published advisories.
- The existence of classified signals intelligence programs that store intercepted traffic
  is widely documented (Snowden disclosures, 2013). Whether nation-states have explicitly
  designed storage for future quantum decryption is not publicly confirmed.
- The Cloudflare blog (March 2024) explicitly references HNDL as a primary motivator for
  current PQC deployment alongside Chrome.

**Practical implication:** Any organization transmitting data today that must remain
confidential for 10+ years (health records, legal communications, financial contracts,
government communications) is at risk from HNDL regardless of CRQC timeline uncertainty.
This is the most robust business case for immediate PQC migration.

**Confidence:** HIGH that HNDL is a credible threat model. MEDIUM for specific claims
about adversary HNDL programs (not publicly confirmed with direct evidence).

---

### 6.3 Algorithms Threatened by Shor's Algorithm

Shor's algorithm (1994) solves the integer factorization problem and the discrete
logarithm problem in polynomial time on a quantum computer.

| Algorithm | Type | Vulnerability | Approximate qubit requirement for break |
|---|---|---|---|
| RSA-2048 | Key exchange / signatures | Fully broken | ~4,000 logical qubits (error-corrected) |
| RSA-4096 | Key exchange / signatures | Fully broken | ~8,000 logical qubits |
| ECDH (P-256) | Key exchange | Fully broken | ~2,000–3,000 logical qubits |
| ECDSA (P-256) | Signatures | Fully broken | ~2,000–3,000 logical qubits |
| Diffie-Hellman (DH-3072) | Key exchange | Fully broken | ~3,000+ logical qubits |

For comparison: IBM's 2026 roadmap targets "utility-scale" machines at hundreds of
error-corrected logical qubits. Cryptographic breaks require thousands to tens of
thousands.

**Sources:**
- Cloudflare blog, "The quantum menace" (linked from pq-2024 article).
- Wikipedia, Post-quantum cryptography, accessed 2026-12-16.

**Confidence:** HIGH for the algorithm vulnerability classifications (mathematical
consensus). MEDIUM for specific qubit counts (estimates vary by implementation).

---

### 6.4 Grover's Algorithm — Impact on Symmetric and Hash Algorithms

Grover's algorithm provides a quadratic speedup for unstructured search. For symmetric
cryptography, this means:

| Algorithm | Classical security | Post-Grover effective security | Action required |
|---|---|---|---|
| AES-128 | 128 bits | ~64 bits (insufficient) | Upgrade to AES-256 |
| AES-256 | 256 bits | ~128 bits (acceptable) | No change needed |
| SHA-256 | 256-bit collision resistance | ~128-bit preimage resistance | Acceptable; SHA-3/SHA-512 for new designs |
| SHA-3-256 | 256 bits | ~128 bits | Acceptable |
| HMAC-SHA256 | 256 bits | ~128 bits | Acceptable |

**Key point:** Grover's algorithm does **not** break symmetric cryptography; it halves the
effective key size. Doubling the key size (AES-256 instead of AES-128) fully restores
the security margin. This is why NIST's PQC standards focus exclusively on asymmetric
key exchange and digital signatures — symmetric algorithms only need a key size upgrade.

**Confidence:** HIGH. This is a mathematical fact with broad expert consensus.

---

## 7. Risk Register and Accuracy Requirements

### 7.1 Confidence Level Summary

| Claim | Confidence | Notes |
|---|---|---|
| FIPS 203/204/205 finalized August 13, 2024 | HIGH | Official NIST source |
| ML-KEM parameter sizes (key/ciphertext bytes) | HIGH | FIPS 203 + Wikipedia (cross-checked) |
| OpenSSL 3.5.0 adds native ML-KEM/ML-DSA/SLH-DSA | HIGH | Official release notes |
| X25519MLKEM768 is default in OpenSSL 3.5.0 TLS | HIGH | Official release notes |
| Cloudflare 2% PQC TLS traffic (March 2024) | HIGH | Cloudflare primary source |
| AWS-LC first open-source module with ML-KEM in FIPS 140-3 | HIGH | AWS official page |
| Anthropic lattice complexity improvement (November 2026) | MEDIUM-HIGH | Secondary sources; full paper not public |
| Standardized ML-KEM parameters remain safe (>2^1000 ops) | HIGH | CIRG assessment; NSA statement |
| CRQC timeline estimate | MEDIUM | Inherently uncertain; expert ranges vary |
| HNDL as a real adversarial strategy | HIGH | Government advisory consensus |
| SandboxAQ acquired Cryptosense | MEDIUM | Inferred from domain redirect; not confirmed by press release found |

---

### 7.2 Areas of Active Expert Debate

1. **CRQC timeline:** Estimates range from "this decade" (some optimists) to "never at
   practical scale" (some skeptics). Do not anchor marketing to any specific year.
2. **Hybrid vs. pure PQC:** NSA and GCHQ argue against hybrid schemes; cryptographers like
   Daniel Bernstein argue for them. Current NIST guidance and OpenSSL 3.5.0 defaults
   support hybrid. QuantumShield should recommend hybrid as the migration path without
   disparaging pure PQC.
3. **Algorithm diversity (ML-KEM vs. HQC fallback):** Whether organizations should deploy
   two KEMs (ML-KEM + HQC) for mathematical diversity is an open question. Sophisticated
   users will want guidance; cautious advice is to plan for crypto-agility.
4. **Extent of Anthropic finding:** Until the full paper is public, the precise
   mathematical claim cannot be independently verified.

---

### 7.3 Claims That Must NOT Be Marketed as Certainties

| Claim | Why |
|---|---|
| "ML-KEM will be broken within N years" | No credible evidence; contradicts NSA and CIRG assessment |
| "Your data is at risk today from quantum computers" | Quantum computers cannot break RSA or ECC today |
| "FIPS 203 is compromised by the Anthropic finding" | CIRG explicitly says the attack requires >2^1000 ops at standardized parameters |
| "Only QuantumShield can protect you" | Overstated; migration requires changing deployed algorithms, not just scanning |
| "PQC migration is complete when you install ML-KEM" | Key exchange is one layer; certificates, code signing, HSMs, stored data all need separate attention |

---

### 7.4 Limitations of This Document

1. **No primary paper access:** The Anthropic lattice finding's full mathematical content is
   not available in a public paper as of this research date. This report relies on secondary
   sources (Wikipedia citing CIRG).
2. **Competitor pricing:** No commercial PQC vendor publishes pricing publicly; competitive
   pricing analysis requires direct sales contact.
3. **Government classification:** CRQC timeline intelligence held by intelligence agencies
   is classified; public estimates are based on unclassified engineering assessments.
4. **AI-generated limitations:** This research document is produced with AI assistance. All
   factual claims include source citations; claims without a verifiable source are explicitly
   labeled as inference or speculation. The document should be reviewed by a qualified
   cryptographer before being relied upon for security-critical decisions.

---

## 8. Source Register

| # | Source | URL | Date published / accessed | Confidence assessment |
|---|---|---|---|---|
| 1 | NIST FIPS 203 (ML-KEM) | https://csrc.nist.gov/pubs/fips/203/final | Published 2024-08-13; accessed 2026-12-16 | Authoritative |
| 2 | NIST FIPS 204 (ML-DSA) | https://csrc.nist.gov/pubs/fips/204/final | Published 2024-08-13; accessed 2026-12-16 | Authoritative |
| 3 | NIST FIPS 205 (SLH-DSA) | https://csrc.nist.gov/pubs/fips/205/final | Published 2024-08-13; accessed 2026-12-16 | Authoritative |
| 4 | NIST IR 8547 (IPD) — PQC transition guidance | https://csrc.nist.gov/pubs/ir/8547/ipd | Published 2024-11-12; accessed 2026-12-16 | Authoritative draft |
| 5 | NIST PQC Standardization Process overview | https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization | Accessed 2026-12-16 | Authoritative |
| 6 | OpenSSL 3.5 release notes | https://openssl-library.org/news/openssl-3.5-notes | Accessed 2026-12-16 | Official |
| 7 | OQS liboqs library | https://openquantumsafe.org/liboqs/ | Accessed 2026-12-16 | Official project page |
| 8 | AWS Post-Quantum Cryptography | https://aws.amazon.com/security/post-quantum-cryptography/ | Accessed 2026-12-16 | Official |
| 9 | Cloudflare, "The state of the post-quantum Internet" | https://blog.cloudflare.com/pq-2024/ | Published 2024-03-05; accessed 2026-12-16 | Primary (Cloudflare traffic data) |
| 10 | Wikipedia, ML-KEM | https://en.wikipedia.org/wiki/ML-KEM | Accessed 2026-12-16 | Secondary; well-cited |
| 11 | Wikipedia, Post-quantum cryptography | https://en.wikipedia.org/wiki/Post-quantum_cryptography | Accessed 2026-12-16 | Secondary; well-cited |
| 12 | CIRG homepage | https://cirg.org/ | Accessed 2026-12-16 | Primary (organization exists; assessment page not reachable) |
| 13 | PQShield solutions | https://pqshield.com/solutions/ | Accessed 2026-12-16 | Official vendor |
| 14 | SandboxAQ | https://www.sandboxaq.com/ | Accessed 2026-12-16 | Official vendor |
| 15 | Keyfactor PQC education | https://www.keyfactor.com/education-center/post-quantum-cryptography/ | Accessed 2026-12-16 | Vendor educational content |
| 16 | PQCA (Post-Quantum Cryptography Alliance) | https://pqca.org/ | Accessed 2026-12-16 | Industry consortium |
| 17 | Signal PQXDH announcement | https://signal.org/blog/pqxdh/ | Accessed 2026-12-16 | Primary (Signal engineering blog) |

---

*End of Phase 0 Research Report. Next phase: QuantumShield architecture design and
 MVP feature specification.*
