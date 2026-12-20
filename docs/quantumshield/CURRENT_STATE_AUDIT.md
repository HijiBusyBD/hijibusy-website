# QuantumShield — Current-State Audit (Round 2)

**Repo:** `HijiBusyBD/hijibusy-website` — audited at main HEAD `4e2e7d8` (merge of PR #47, prototype).
**Scope:** audit only. Nothing in this document has been implemented; every recommendation is a proposal for the conductor/founder to schedule.
**Audited artifacts:** `app/quantumshield/page.tsx`, `app/quantumshield/QuantumShieldClient.tsx`, `quantumshield-worker/src/index.ts`, `quantumshield-worker/wrangler.toml`, `quantumshield-worker/package.json`, `quantumshield-worker/README.md`, `docs/quantumshield/{PROTOTYPE_SPEC,ARCHITECTURE,ARCHITECTURE_CORRECTIONS,THREAT_MODEL,PLAN_REVIEW_R0}.md`, `next.config.js`, root `package.json`, `public/sitemap.xml`, `tsconfig.json`.

Path shorthand below: `W:` = `quantumshield-worker/src/index.ts`, `C:` = `app/quantumshield/QuantumShieldClient.tsx`, `P:` = `app/quantumshield/page.tsx`.

---

## 1. Current-state architecture (as deployed in code)

The site is a Next.js 15.5.29 **static export** (`next.config.js:8` `output: "export"`, `next.config.js:13` `trailingSlash: true`) served by Cloudflare Pages from the `out/` directory. The QuantumShield page is one more static route; all interactivity is client-side (`P:16` renders the client component). The scan backend is a **separate, independently deployed Cloudflare Worker** (`quantumshield-worker/wrangler.toml`, Worker name `quantumshield-scanner`) with **no bindings** — no KV, no Durable Objects, no service bindings, no secrets (`W:24-29`, `Env` at `W:21-23`).

```
                         UNTRUSTED (public internet)
 ┌───────────────────────────────────────────────────────────────────────────┐
 │                                                                           │
 │  Visitor browser                                                          │
 │  └─ loads static HTML/JS for https://hijibusy.com.bd/quantumshield/       │
 │                                                                           │
 │  Target domain owner's origin (arbitrary third party, untrusted)          │
 │  └─ serves https://<target> and its TLS handshake                         │
 └───────────────┬───────────────────────────────────────────────┬───────────┘
                 │                                               │
 ==== TB1: browser -> Cloudflare Pages (TLS, public static content) ====
                 ▼
        Cloudflare Pages edge
        static Next.js export (`out/`)
        └─ app/quantumshield/page.tsx (metadata only)
           └─ QuantumShieldClient.tsx runs IN THE BROWSER
              ├─ W-URL POST /scan {domain}        (C:294-298)
              └─ form POST https://formsubmit.co/ (C:233-234)
                 │                           │
 ==== TB2: browser -> Cloudflare Worker (cross-origin POST, CORS-checked,
      unauthenticated, rate-limited only in memory) ====
                 ▼                           ▼
   quantumshield-scanner Worker        FormSubmit.co (third party,
   https://quantumshield-scanner.       forwards email leads to
   hijibusy-bd.workers.dev             hello@hijibusy.com.bd)
   (C:50-52 hardcoded default)
   ├─ OPTIONS preflight -> 204          (W:334-336)
   ├─ route check POST /scan only       (W:339-341)
   ├─ in-memory rate limit 10/h/IP     (W:344-351, map at W:51-68)
   ├─ JSON body + domain validation    (W:355-368, W:123-148)
   └─ scanDomain(): fetch("https://<domain>",
        method HEAD, redirect "follow", cf.timeout 10)   (W:259-275)
                 │
 ==== TB3: Worker (Cloudflare egress) -> target origin TLS handshake ====
                 ▼
        Target origin's edge terminates TLS
        Worker reads response.cf.tlsVersion / .tlsCipher  (W:296-303)
        (this is the Cloudflare-edge-to-origin TLS session, NOT the
         visitor-browser session — see §3)
```

**Trust boundaries, explicitly:**

| ID | Boundary | What crosses it | Control in code today |
|---|---|---|---|
| TB1 | Browser → Cloudflare Pages | Static HTML/JS for `/quantumshield/` | Public static content; no secrets, no server logic |
| TB2 | Browser → Worker | Unauthenticated cross-origin `POST /scan` with user-typed `domain` | CORS origin allowlist (`W:71-79`), in-memory per-IP rate limit (`W:51-68`, `W:344-351`), domain string validation (`W:100-148`) |
| TB3 | Worker → target origin | Outbound HTTPS HEAD to `https://<domain>` | User-Agent identifies the scanner (`W:267-269`); 10 s cf timeout (`W:274`); redirects followed (`W:272`) |
| TB4 | Browser → FormSubmit.co | Email address + scanned domain as hidden field | Honeypot field (`C:243`); captcha disabled (`C:240`); no server of ours in the path |

Also note the build-level boundary: the Worker directory is excluded from the website's TypeScript project (`tsconfig.json:26`), so nothing in `quantumshield-worker/` is type-checked or built by the site build; it has its own `tsconfig.json` and `package.json` (`quantumshield-worker/package.json`).

---

## 2. Component-by-component request flow

**Page shell (`P:4-16`).** Server component exports `metadata` only: title `QuantumShield — Post-Quantum TLS Scanner | HijiBusy` and description plus OpenGraph title/description (`P:5-12`). No canonical URL, no `metadataBase`, no route-specific OG image, no Bengali variant. It renders `QuantumShieldClient` (`P:16`). Because the whole site is a static export, this metadata is baked into `/quantumshield/index.html` at build time.

**Client component (`C:`).**

1. `WORKER_URL` resolves from `NEXT_PUBLIC_QUANTUMSHIELD_WORKER_URL` at build time, else hardcodes `https://quantumshield-scanner.hijibusy-bd.workers.dev` (`C:48-52`; the `shortcut:` comment there already flags this).
2. User submits the form; `normaliseDomain` strips scheme, path and query and lowercases (`C:275-282`). Empty targets are ignored (`C:286-287`).
3. `handleScan` POSTs `{domain}` as JSON to `${WORKER_URL}/scan` (`C:294-298`) and always parses the body as JSON (`C:300`).
4. Success path: result is stored and the page scrolls to the result card (`C:304-309`).
5. Error paths: HTTP error status renders the Worker's `error` field or a generic `Scan failed (HTTP n)` (`C:302-303`); a network/CORS failure (for example Worker not deployed) renders "Could not reach the scan service…" and logs to console (`C:311-316`). Scanning state disables the input and button (`C:289-291`, disabled flags in the form markup).
6. After a result, `ResultCard` renders TLS version, cipher suite, "Certificate Algorithm", "Key Exchange", "Signature Algorithm", "Certificate Expiry" rows verbatim from the Worker payload (`C:180-185`), plus an inline limitation note stating these two fields are inferred from the cipher string (`C:191-196`).
7. Lead capture: a plain HTML form POSTs directly to FormSubmit.co (`C:233-243`) with `_captcha=false`, honeypot `_honey`, hidden `domain` field, and a client-only "You're on the list" state (`C:235`, `C:216-227`) — there is no confirmation the submission actually succeeded.

**Worker (`W:`), request order as executed:**

1. `OPTIONS` preflight answered with 204 + CORS headers (`W:334-336`).
2. Any method/path other than `POST /scan` gets a 404 JSON hint (`W:339-341`).
3. Rate limit check keyed on `CF-Connecting-IP` (falls back to the literal string `"unknown"` if absent, `W:344`); over-limit requests get 429 (`W:345-351`).
4. Body parsed as JSON; parse failure → 400 (`W:355-359`); missing/non-string `domain` → 400 (`W:361-363`).
5. `validateDomain` (`W:123-148`): trims/lowercases, strips scheme, path, query, fragment and port (`W:125-133`); rejects empty, >253 chars, IP literals (`W:135-137`, `isIPAddress` at `W:115-121`), internal/reserved name patterns (`W:100-112`, checked at `W:138-140`), and anything failing a strict hostname regex requiring dotted labels and an alphabetic TLD of length ≥ 2 (`W:141-143`).
6. `scanDomain` (`W:259-323`): builds `https://<domain>`, issues `fetch` with `HEAD`, scanner User-Agent, `redirect: "follow"`, `cf: { timeout: 10 }` (`W:260-275`). A thrown error becomes a grade-F result with `tls_version: "Connection failed"` and an explanatory payload — the Worker still returns HTTP **200** for failed scans (`W:277-295`), so the client's `!res.ok` branch (`C:302`) never fires for scan failures; the failure is indistinguishable from a result except by reading the payload.
7. Response `cf.tlsVersion` / `cf.tlsCipher` are read with `"Unknown"` defaults (`W:296-303`); grading and inference helpers produce the payload (`W:305-321`); `cert_expiry` is the literal string `"Not available (Workers runtime limitation)"` (`W:314-316`).
8. Response is returned as JSON with CORS headers (`W:371`, `jsonResponse` at `W:84-90`).

---

## 3. TLS metadata collection and grading algorithm

**Exactly what the Worker can observe:** two strings on the outbound Response — `response.cf.tlsVersion` and `response.cf.tlsCipher` (`W:296-303`), plus the fact that the fetch succeeded or threw. That is the entire evidence base. There is no certificate object, no socket access, and no way to enumerate the origin's advertised suites — the Worker sees only the single suite Cloudflare's client stack negotiated. The header comment block states these limitations explicitly (`W:8-18`), and the README repeats them (`quantumshield-worker/README.md`, "Known runtime limitations").

**Grading algorithm (`gradeResult`, `W:187-253`):**

| Branch | Condition (code) | Grade | Lines |
|---|---|---|---|
| TLS 1.3 + cipher regex `X25519Kyber768\|MLKEM\|X25519+MLKEM\|mlkem` | `W:190-199` | A — "PQC-Ready (Hybrid Active)" | `W:191-199` |
| TLS 1.3 + cipher contains `X25519` or `ECDHE` | `W:201-211` | B — "PQC-Upgradeable" | `W:201-211` |
| TLS 1.3 + cipher contains `RSA` or `DHE` | `W:212-221` | C — "TLS 1.3 — Classical Only" | `W:212-221` |
| TLS 1.3 + any other cipher string | `W:222-230` | B, with honest "exact key-exchange algorithm could not be determined" text | `W:222-230` |
| TLS 1.2 (any cipher) | `W:233-242` | D — "Needs Upgrade" | `W:233-242` |
| Anything else (TLS ≤ 1.1, SSL, `"Unknown"`, future TLS strings) | fallthrough | F — "Critical — Outdated Protocol" | `W:244-252` |
| Fetch threw | catch block | F — "Critical — Connection Failed", HTTP 200 | `W:277-295` |

**Inference helpers** (all consume only the cipher string): `inferCertAlgorithm` maps cipher substrings ECDSA→"ECDSA", RSA→"RSA", else an explicit "Unknown (TLS 1.3 cipher suite does not encode auth algorithm)" (`W:152-160`); `inferKeyExchange` maps hybrid-name regex → "X25519+ML-KEM-768 (hybrid PQC)", X25519/ECDHE/DHE/RSA substrings → labels, else an explicit "Ephemeral (TLS 1.3 — exact algorithm not encoded in suite name)" (`W:162-171`); `inferSignatureAlgorithm` maps ECDSA/RSA substrings else "Unknown" (`W:173-178`).

**Two structural facts about this algorithm that the docs must not paper over:**

1. **Grade A is unreachable in practice, and can never be evidence-based.** TLS 1.3 cipher suite names (`TLS_AES_128_GCM_SHA256`, `TLS_AES_256_GCM_SHA384`, `TLS_CHACHA20_POLY1305_SHA256`) carry no key-exchange or KEM information; the negotiated hybrid key exchange (e.g. group `X25519MLKEM768`) is signalled in the `key_share`/`supported_groups` TLS extensions, which the Workers `cf` properties do not expose. So the regex at `W:191` can only ever match if Cloudflare changes the format of `cf.tlsCipher` to embed KEM names — the current code **cannot observe hybrid PQC**. The same dead-code logic makes the TLS 1.3 grade-C branch (`W:212-221`) unreachable (TLS 1.3 suite names never contain `RSA` or `DHE`), so nearly every real TLS 1.3 scan falls through to the honest fallback-B branch (`W:222-230`). The B/ECDHE branch (`W:201-211`) likewise only matches TLS 1.2-era suite names such as `ECDHE-RSA-...`.
2. **`"Unknown"` TLS version grades F.** If `cf.tlsVersion` is absent (default at `W:302-303`) or a future string like `TLSv1.4`, the fallthrough at `W:244-252` reports "outdated or insecure TLS version", which is a false statement about a measurement gap, not about the target. The frontend presents this grade without any distinguishing marker (`C:302-309` treats it as a normal result).

**Measurement limitation (must accompany every grade the product shows).** The Worker's `fetch` is performed by Cloudflare's edge runtime, so `cf.tlsVersion`/`cf.tlsCipher` describe the **Cloudflare-edge-to-origin TLS session**: what Cloudflare's client stack negotiated with the target. This is not what a visitor's browser negotiates with that target (browsers may enable hybrid PQ key exchange — Chrome/Firefox already do on some connections — while the Worker's client stack may not, and vice versa), and it is not the browser-to-hijibusy.com.bd session either. Additionally, a single negotiated suite proves only that the origin *supports* that suite; it cannot detect weaker suites the origin still advertises (no cipher enumeration, `docs/quantumshield/ARCHITECTURE.md` §3.2 already records why enumeration requires sslyze). Consequently the prototype's grade is a **proxy for one client's single handshake**, not an assessment of the origin's TLS configuration. The code comments (`W:10-11`), the README limitation section, and `PROTOTYPE_SPEC.md` ("Worker `cf` property limitations") all state the edge-vs-browser point; the frontend's hero and "How it works" copy ("reads the TLS version and cipher suite negotiated", `C:399-409`) does not.

**Frontend presentation inconsistency:** the Worker sends `grade_label` (for example "PQC-Upgradeable", `W:225`) but `ResultCard`/`GradeBadge` render the frontend's own `GRADE_CONFIG` labels ("Hybrid PQC Active", "PQC-Ready", "Upgrade Needed", "Vulnerable", "Critical Risk") and its own grade-reference table (`C:60-110`, `C:440-460`). The two label sets describe the same letters with different words, and the frontend table still promises "TLS 1.3 with hybrid post-quantum key exchange… Already protected" for grade A (`C:441-448`) — a claim the backend cannot substantiate (see §4).

---

## 4. Confirmed capabilities vs estimated / unavailable

| Capability | Status | Evidence |
|---|---|---|
| Accept a domain string, validate and normalise it | **Confirmed** | `W:123-148`, `W:361-368` |
| Make one outbound HTTPS HEAD to the target | **Confirmed** | `W:260-275` |
| Report the TLS version of the Cloudflare-edge→origin session | **Confirmed** (as `cf.tlsVersion`) | `W:296-303` |
| Report the single negotiated cipher suite of that session | **Confirmed** (as `cf.tlsCipher`) | `W:296-303` |
| Report scan timestamp (Worker clock) | **Confirmed** | `W:261`, `W:321` |
| Report connection failure with an explanation | **Confirmed** | `W:277-295` |
| Compute an A–F letter from those two strings | **Confirmed** (algorithm exists) | `W:187-253` |
| Inference of certificate/signature algorithm from cipher name | **Estimated** — returns explicit "Unknown…" strings for TLS 1.3, so it does **not** guess there; for TLS 1.2 names (`ECDHE-RSA-…`, `ECDHE-ECDSA-…`) the substring→RSA/ECDSA mapping (`W:152-178`) is an inference, reasonable for handshake signature schemes but not a read of the certificate's public-key algorithm or its signature algorithm | `W:152-178`; frontend rows display these strings under the labels "Certificate Algorithm"/"Signature Algorithm" (`C:182-184`) with a caveat note (`C:191-196`) |
| Detection of hybrid PQC key exchange (grade A) | **Unavailable** — TLS 1.3 suite names cannot identify KEM groups; the negotiated group lives in extensions the runtime does not expose; the A branch is regex-on-suite-name and effectively dead code. Any "hybrid active" claim from this code would be a guess | `W:191-199`; frontend promise of it at `C:441-448` |
| Certificate public-key algorithm / key size | **Unavailable** | not present anywhere in `W:`; `ARCHITECTURE.md` §3.1 lists it as a target field |
| Certificate signature algorithm (e.g. `sha256WithRSAEncryption`) | **Unavailable** (only the TLS 1.2 cipher-substring inference above) | `W:173-178` |
| SAN list | **Unavailable** | absent; `ARCHITECTURE.md` §3.1 target field |
| Certificate expiry / issuer / chain depth / chain validity | **Unavailable** — expiry is a hard-coded placeholder string | `W:314-316` |
| HSTS, OCSP stapling, advertised-suite enumeration, TLS version floor probing | **Unavailable** — requires a socket-level scanner (sslyze) | `ARCHITECTURE.md` §3.1–3.2 lists them; none in `W:` |
| Browser-to-target TLS posture | **Unavailable** — inherently, from any server-side probe; also the Worker measures Cloudflare's client, not a browser | `W:10-11`, README limitations |
| Durable rate limiting | **Unavailable** — in-memory Map per isolate | `W:51-68`, wrangler.toml has no bindings |
| Persisting scan history / leads | **Unavailable** — no database, no KV; leads live only in FormSubmit's inbox | `W:21-23`, `C:233-243` |

**Where the current output overclaims (fix in copy, not by silence):** grade A's label and explanation assert an active hybrid exchange (`W:193-199`); the frontend's grade-A reference row asserts "Already protected…" (`C:441-448`); the frontend's rows labelled "Certificate Algorithm" and "Signature Algorithm" present inference output as if it were a certificate read (`C:182-184`). Each is disclosed nearby (`C:191-196`), but the labels themselves invite misreading by a non-technical visitor.

---

## 5. Security review

Mapped to `THREAT_MODEL.md` IDs where the Phase-0 model covers the same surface. The threat model describes the future six-module SaaS (JWTs, Paddle, Postgres, R2 — assets A-01…A-15); almost none of those assets exist yet, so only the scanner-facing IDs map.

**SSRF (target selection).** `validateDomain` rejects IP literals (`W:135-137`, regex at `W:115-121`) and reserved name shapes (`W:100-112`, applied at `W:138-140`); the strict hostname regex (`W:141-143`) also rejects decimal/hex IPv4 encodings (`2130706433`, `0x7f.1`) and single-label hosts, which closes the common bypass family. The URL is always `https://<domain>` port 443 (`W:260`), so no arbitrary-port/port-scan surface exists. Remaining vector: a hostname that *resolves* to an internal/private address (DNS rebinding, or a public DNS name pointing at `127.0.0.0/8`, `169.254.169.254`, RFC1918 space). The Worker never sees the resolved address and does no post-resolution re-check; there is no `resolveOverride`/IP pinning. Mitigating context: the Worker runs on Cloudflare's edge with **no internal reach** — no service bindings, no secrets, no VPC, empty `Env` (`W:21-23`, wrangler.toml has no bindings) — so even a rebinding hit has nothing privileged to reach from this Worker; and Workers egress is Cloudflare's public network, not a private network where `169.254.169.254` would be a cloud metadata endpoint. Residual risk: **low for data exposure, real for resource abuse** — this endpoint is by design an open, unauthenticated proxy that performs an HTTPS request to any syntactically-valid public hostname the visitor names (THREAT_MODEL T-10 "scanner used to send TLS connections to third-party hosts"; the model's mitigation — domain ownership verification — was deliberately waived for the free scan by `ARCHITECTURE_CORRECTIONS.md` B-7). Practical blast radius per request is one HEAD request with an identifying User-Agent (`W:267-269`; the model records this disclosure as accepted, T-09).

**Redirect following.** `redirect: "follow"` (`W:272`). The domain validation applies only to the *initial* hostname; a target may answer `301` to a different host, and the Worker will follow it and report `cf` metadata of the final response (`W:296-303`). Two consequences: (a) the SSRF surface includes the whole redirect chain, including to IP-literal or internal-looking hosts that the initial validation never saw; (b) **result integrity**: the grade shown may describe the redirect target's TLS, not the domain the visitor typed — an attacker who controls the scanned domain can serve TLS 1.3 on the hop and redirect to any host to shape a grade. This maps to THREAT_MODEL T-08 ("attacker influences scan results") with the twist that redirects, not injected strings, are the live vector; the model's T-07 (scanner connects to attacker-controlled server) also applies to any scan of an unverified third-party domain. Followed redirects are also unbounded in count.

**Outbound access scope.** Exactly one scheme (HTTPS), one port (443), method HEAD, 10-second `cf` timeout (`W:260-275`). No response body is read or echoed (only `cf` metadata), so the Worker cannot be used as a content-exfiltration proxy; it also cannot reflect response headers to the caller. Only the request line and TLS metadata leave.

**Rate limiting reality.** `rateLimitMap` is a module-scope `Map` (`W:51`), keyed by `CF-Connecting-IP` (`W:344`), 10 requests/hour (`W:52-53`). It resets whenever an isolate restarts and does not share state across isolates or colos — the same IP gets a fresh budget per isolate, so the effective limit is a multiple of 10/hour and is not a control against any determined actor. `ARCHITECTURE_CORRECTIONS.md` B-7 and `PLAN_REVIEW_R0.md` §5.3 (blocker B-7 there) already flag durable abuse control as unresolved; PROTOTYPE_SPEC.md documents the same weakness. THREAT_MODEL T-05/T-10 rate-limit mitigations (Redis sliding window, per-domain caps, ownership verification) do not exist in this codebase. Additionally there is **no logging or audit trail** anywhere in the Worker (THREAT_MODEL T-03 repudiation has no mitigation at all: scans leave no record the founder could review or alert on).

**CORS.** Allowlist of exactly two origins (`W:71-74`); reflected only when the request Origin matches, otherwise the header falls back to the production origin (`W:76-79`). Preflight returns 204 with those headers (`W:334-336`). Two notes: (1) CORS does not gate this endpoint — any non-browser client (curl, a script) can POST `/scan` directly, so CORS here protects browser-embedded misuse, not the Worker; (2) responses lack `Vary: Origin`, so an intermediary cache could in principle serve a response with the production ACAO to a request from a different origin — cosmetic given the endpoint is public anyway. The dev origin `http://localhost:3000` is fine for local work.

**Input validation bypasses reviewed.** Port stripping happens before checks (`W:129-132`); bracketed IPv6 hosts skip port-stripping but then fail the hostname regex — rejected. Trailing-dot FQDNs (`example.com.`) are rejected by the regex (false negative for a valid input, not a bypass). Punycode `xn--` labels pass the regex — correct. Length capped at 253 (`W:136`). Unicode homoglyphs are lowercased but fail the `a-z0-9-` label pattern — rejected. No injection surface exists downstream: the validated string is interpolated into a URL only (`W:260`) and into JSON output fields that the frontend renders as React text (`C:180-185`), never as HTML/SQL/shell.

**Third-party lead path.** The email form POSTs straight from the visitor's browser to FormSubmit.co with `_captcha=false` (`C:233-243`): no validation on our side, spam exposure on the founder's inbox, no server-side record, and the success state is optimistic (set on `onSubmit`, `C:235`, before FormSubmit's outcome is known). Not a THREAT_MODEL asset today (no A-xx covers FormSubmit); worth adding when the model is revised.

**Secrets.** None exist in the Worker (`Env` empty, `W:21-23`), so THREAT_MODEL assets A-02…A-06 are absent by construction. The only operator data in the frontend is the public contact address embedded in the FormSubmit action (`C:233`) — already public elsewhere on the site.

---

## 6. Gap analysis vs `ARCHITECTURE.md` modules A–F

| Module (per ARCHITECTURE.md) | Target-state contents | What exists in code at `4e2e7d8` | Gap |
|---|---|---|---|
| A — Cryptographic Asset Discovery (§3) | sslyze-based scan of 13+ fields per domain (§3.1), domain inventory, ownership verification, tiered rate limits (§3.4), `scan_results` persistence (§3.3/§10.4) | A single-domain, single-request passive scan reading **2 of the 13** §3.1 fields (tls_version, negotiated cipher); no inventory, no verification (waived for free scan per ARCHITECTURE_CORRECTIONS B-7), in-memory rate limit only, no persistence | Mostly absent. This is the prototype's declared scope (`PROTOTYPE_SPEC.md`, B-5 decision); cert fields, SANs, expiry, HSTS, OCSP, chain data, suite enumeration are all missing |
| B — PQC Readiness Assessment (§4) | Five independent 0–100 dimensions + weighted composite + risk label; HNDL sensitivity input (B-4 decision) | A one-dimensional A–F letter from two strings (`W:187-253`); no dimension scores, no composite, no HNDL, no report generation | Absent. The prototype grade is not comparable to the §4 model; frontend copy must not describe it as an assessment |
| C — AI Cryptographic Intelligence (§5) | LangGraph RAG agent, pgvector corpus, ingestion from NIST/arXiv/IACR/NVD, citation badges | Nothing | Absent |
| D — PQC Laboratory (§6) | liboqs/oqs-provider algorithm trials, benchmark schema, sandbox | Nothing | Absent |
| E — Migration Advisor (§7) | Decision-tree migration plans from A+B results | Nothing (frontend links to existing `/resources`) | Absent |
| F — Monitoring and Reporting (§8) | Dashboard data model, PDF/Markdown reports, alert triggers, audit log schema | A FormSubmit email-capture form promising future notifications (`C:216-247`); no storage, no scheduler, no alerts, no reports | Absent — and the form's promise ("We'll scan periodically and email you") is unsatisfiable with current components; it is a lead-gen affordance only, as `PROTOTYPE_SPEC.md` labels it |
| Cross-cutting | FastAPI gateway, Postgres+pgvector, Redis, JWT auth, Paddle webhook (B-3 decision), THREAT_MODEL mitigations | A separate Cloudflare Worker with no bindings and no auth; no backend, DB, queue, or billing anywhere in the repo | Absent — consistent with the B-5 "prototype first" decision, but it means none of THREAT_MODEL.md's controls (T-01…T-30) are live except the prototype's input validation and CORS |

**Deployment-state gaps (visible from repo evidence):** the Worker is not deployed as of this audit's evidence — the README marks deployment as a founder step, and the client's network-failure copy anticipates it (`C:311-316`); treat the workers.dev URL at `C:51-52` as unverified until the founder deploys. The `/quantumshield/` route is **orphaned from discovery**: `public/sitemap.xml` contains 8 `<loc>` entries and none includes `quantumshield` (nor `software`, `legal`, or `resources`), and no Navbar/Footer reference exists (`git grep -i quantumshield` over `components/`, `app/layout.tsx`, `app/page.tsx` returns nothing). A validation prototype whose success criteria (`PROTOTYPE_SPEC.md` "Success criteria": ≥50 domains scanned, ≥10 emails) depend on traffic cannot start measuring while its only entry point is the literal URL.

---

## 7. Prioritized roadmap (cheapest evidence-gaining first)

Audit-only document — none of the following has been executed.

1. **Make the page discoverable.** Add `https://hijibusy.com.bd/quantumshield/` to `public/sitemap.xml` (and while there, the missing `software/`, `legal/`, `resources/` routes) and add one Navbar/Footer link. Pure static-file edits, no build risk. Without this, every later success metric is measured against near-zero organic traffic.
2. **Deploy the Worker and capture ground truth.** Founder step per README; then record, for ~10 diverse domains (including Cloudflare-fronted and non-Cloudflare origins), the actual `cf.tlsVersion`/`cf.tlsCipher` values the runtime returns. This single artifact decides how much of the grading regex is live code versus dead code (§3) and whether TLS 1.3 scans ever produce anything but fallback-B.
3. **Instrument demand before anything else costs money.** Add a minimal scan counter (Workers Analytics / a KV write of `{domain-hash, ts}` per scan, KV is free-tier) so the PROTOTYPE_SPEC success thresholds are measurable. Without counts, Round 2 cannot validate or kill the hypothesis.
4. **Fix the honesty bugs in grading output.** Stop grading `Unknown` TLS versions as F-with-outdated-protocol copy (`W:244-252`) — return an explicit "measurement unavailable" outcome distinct from a grade; relabel/remove the grade-A branch and its "hybrid active" claims (`W:191-199`, `C:441-448`) since the negotiated KEM group is not observable from `cf.tlsCipher`; align frontend `GRADE_CONFIG` labels with the Worker's `grade_label` instead of maintaining two vocabularies; rename the "Certificate Algorithm"/"Signature Algorithm" rows to "inferred" wording outright.
5. **Close the redirect hole.** Change the outbound fetch to `redirect: "manual"` (or cap the chain and re-validate each hop's hostname) so the reported TLS belongs to the domain the visitor typed, and the redirect-leg of the SSRF surface disappears. Small diff in `W:265-275`.
6. **Make rate limiting real.** Cheapest durable options: Cloudflare's WAF rate-limiting rule in front of the workers.dev route, or a KV-backed counter replacing `W:51-68` (KV is in the free tier and already the README's suggested upgrade). Also add one structured log line per scan (domain, IP hash, outcome) so abuse and T-03 repudiation have any answer at all.
7. **Get certificate facts from a source that has them.** A server-side fetch to CT logs (crt.sh query per scanned domain) yields SANs, expiry, issuer, and public-key algorithm — the exact fields §4 of the audit marks unavailable — with no new infrastructure beyond one more fetch in the Worker. This is the first capability that would justify the words "certificate" anywhere in the UI.
8. **Only then consider assessment depth** (five-dimension scoring, HNDL label input per ARCHITECTURE_CORRECTIONS B-4, report generation, Modules B/E), gating on the Round-2 demand numbers from step 3 rather than on the Phase-0 documents' ambitions.

---

*End of CURRENT_STATE_AUDIT.md — audit only; no code, config, or copy was changed by this work item.*
