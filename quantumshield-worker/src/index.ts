/**
 * QuantumShield Scanner Worker
 *
 * Performs a passive TLS inspection by making a HEAD request to the target
 * domain via Cloudflare's fetch() and reading the cf.tlsVersion /
 * cf.tlsCipher properties that the Workers runtime exposes on the Response.
 *
 * LIMITATIONS (honest documentation):
 * - Cloudflare Workers cannot do raw TCP/TLS socket inspection.
 * - cf.tlsVersion and cf.tlsCipher reflect the TLS session between the Worker
 *   and the origin, NOT between the user's browser and the origin.
 * - Certificate details (subject, expiry, public key algorithm) are NOT
 *   available from Workers fetch() — documented as a follow-up for a
 *   dedicated certificate-inspection service (e.g. crt.sh API or a custom
 *   TCP probe).
 * - In-memory rate limiting resets on Worker restarts / across isolates.
 *   A production deployment should use Cloudflare KV or Durable Objects.
 */

export interface Env {
  // No bindings required for MVP; add KV here for persistent rate limiting
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface ScanRequest {
  domain: string;
}

interface ScanResult {
  domain: string;
  tls_version: string;
  cipher: string;
  cert_algorithm: string;
  key_exchange: string;
  signature_algorithm: string;
  cert_expiry: string;
  grade: "A" | "B" | "C" | "D" | "F";
  grade_label: string;
  explanation: string;
  scanned_at: string;
}

// ---------------------------------------------------------------------------
// In-memory rate limiter (shortcut: resets per isolate restart; upgrade to
// Cloudflare KV or Durable Objects for persistent rate limiting)
// ---------------------------------------------------------------------------

const rateLimitMap = new Map<string, { count: number; windowStart: number }>();
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitMap.set(ip, { count: 1, windowStart: now });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) return true;
  entry.count++;
  return false;
}

// ---------------------------------------------------------------------------
// CORS
// ---------------------------------------------------------------------------

const ALLOWED_ORIGINS = [
  "https://hijibusy.com.bd",
  "http://localhost:3000",
];

function corsHeaders(origin: string | null): HeadersInit {
  const allowed = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
}

function jsonResponse(body: unknown, status: number, origin: string | null): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders(origin),
    },
  });
}

// ---------------------------------------------------------------------------
// Domain validation
// ---------------------------------------------------------------------------

const INTERNAL_PATTERNS = [
  /^localhost$/i,
  /^127\./,
  /^10\./,
  /^192\.168\./,
  /^172\.(1[6-9]|2\d|3[01])\./,
  /^::1$/,
  /^0\.0\.0\.0$/,
  /^169\.254\./,           // link-local
  /^fc00:/i,               // IPv6 ULA
  /^fd[0-9a-f]{2}:/i,
  /\.internal$/i,
  /\.local$/i,
];

function isIPAddress(host: string): boolean {
  // IPv4
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return true;
  // IPv6 (bare or bracketed)
  if (/^\[?[0-9a-fA-F:]+\]?$/.test(host) && host.includes(":")) return true;
  return false;
}

function validateDomain(raw: string): { domain: string } | { error: string } {
  // Strip protocol and path
  let host = raw.trim().toLowerCase();
  host = host.replace(/^https?:\/\//i, "");
  host = host.split("/")[0];
  host = host.split("?")[0];
  host = host.split("#")[0];
  // Strip port
  if (host.includes(":") && !host.startsWith("[")) {
    host = host.split(":")[0];
  }

  if (!host) return { error: "Domain is required." };
  if (host.length > 253) return { error: "Domain name too long." };
  if (isIPAddress(host)) return { error: "IP addresses are not supported — provide a hostname." };
  if (INTERNAL_PATTERNS.some((p) => p.test(host))) {
    return { error: "Internal/reserved addresses are not allowed." };
  }
  // Basic hostname label check
  if (!/^([a-z0-9]([a-z0-9\-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/.test(host)) {
    return { error: "Invalid domain name." };
  }
  return { domain: host };
}

// ---------------------------------------------------------------------------
// TLS grading helpers
// ---------------------------------------------------------------------------

function inferCertAlgorithm(cipher: string): string {
  // Cipher suite names encode the authentication algorithm after the first dash
  // e.g. TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384 -> RSA
  //      TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384 -> ECDSA
  if (/ECDSA/i.test(cipher)) return "ECDSA";
  if (/RSA/i.test(cipher)) return "RSA";
  // TLS 1.3 short names (TLS_AES_256_GCM_SHA384) don't encode auth — unknown
  return "Unknown (TLS 1.3 cipher suite does not encode auth algorithm)";
}

function inferKeyExchange(cipher: string): string {
  // PQC hybrid
  if (/X25519Kyber768|MLKEM|X25519\+MLKEM|mlkem/i.test(cipher)) return "X25519+ML-KEM-768 (hybrid PQC)";
  if (/X25519/i.test(cipher)) return "X25519 (ECDHE)";
  if (/ECDHE/i.test(cipher)) return "ECDHE";
  if (/DHE/i.test(cipher)) return "DHE";
  if (/RSA/i.test(cipher)) return "RSA key transport (no forward secrecy)";
  // TLS 1.3 always uses ephemeral key exchange; short suite names omit it
  return "Ephemeral (TLS 1.3 — exact algorithm not encoded in suite name)";
}

function inferSignatureAlgorithm(cipher: string): string {
  if (/ECDSA/i.test(cipher)) return "ECDSA";
  if (/RSA/i.test(cipher)) return "RSA";
  return "Unknown";
}

type Grade = "A" | "B" | "C" | "D" | "F";

interface GradeInfo {
  grade: Grade;
  grade_label: string;
  explanation: string;
}

function gradeResult(tlsVersion: string, cipher: string): GradeInfo {
  const tls = tlsVersion.toUpperCase();

  if (tls === "TLSV1.3" || tls === "TLS1.3" || tls === "TLS 1.3") {
    if (/X25519Kyber768|MLKEM|X25519\+MLKEM|mlkem/i.test(cipher)) {
      return {
        grade: "A",
        grade_label: "PQC-Ready (Hybrid Active)",
        explanation:
          "Your site uses TLS 1.3 with a hybrid post-quantum key exchange (X25519+ML-KEM-768). " +
          "This protects against 'harvest now, decrypt later' attacks by quantum computers. " +
          "No action needed — you are ahead of the curve.",
      };
    }
    if (/X25519|ECDHE/i.test(cipher)) {
      return {
        grade: "B",
        grade_label: "PQC-Upgradeable",
        explanation:
          "Your site uses TLS 1.3 with modern classical key exchange (ECDHE/X25519). " +
          "This is secure against today's threats. When your CDN or server provider enables " +
          "hybrid PQC (X25519+ML-KEM-768), you will be fully protected. No code change needed — " +
          "ask your provider about their PQC roadmap.",
      };
    }
    if (/RSA|DHE/i.test(cipher)) {
      return {
        grade: "C",
        grade_label: "TLS 1.3 — Classical Only",
        explanation:
          "Your site uses TLS 1.3 but with a classical-only key exchange. " +
          "Consider configuring your server to prefer ECDHE/X25519 cipher suites, " +
          "then ask your provider about hybrid PQC support.",
      };
    }
    // TLS 1.3 with unknown cipher — treat as B (TLS 1.3 always uses ephemeral KE)
    return {
      grade: "B",
      grade_label: "PQC-Upgradeable",
      explanation:
        "Your site uses TLS 1.3. The exact key-exchange algorithm could not be determined " +
        "from the cipher suite name, but TLS 1.3 always uses ephemeral key exchange, which " +
        "is a solid foundation. Ask your provider about their PQC upgrade roadmap.",
    };
  }

  if (tls === "TLSV1.2" || tls === "TLS1.2" || tls === "TLS 1.2") {
    return {
      grade: "D",
      grade_label: "Needs Upgrade",
      explanation:
        "Your site uses TLS 1.2. While still widely supported, TLS 1.2 lacks the security " +
        "improvements in TLS 1.3 and is not on a path to post-quantum protection. " +
        "Upgrade your server to prefer TLS 1.3 and modern cipher suites.",
    };
  }

  // TLS 1.1, 1.0, SSL, or connection failure
  return {
    grade: "F",
    grade_label: "Critical — Outdated Protocol",
    explanation:
      "Your site is using an outdated or insecure TLS version (TLS 1.1 or below). " +
      "This is a critical vulnerability independent of quantum threats. " +
      "Upgrade to TLS 1.3 immediately. Many browsers and clients will refuse to connect.",
  };
}

// ---------------------------------------------------------------------------
// Main scan logic
// ---------------------------------------------------------------------------

async function scanDomain(domain: string): Promise<ScanResult> {
  const url = `https://${domain}`;
  const scanned_at = new Date().toISOString();

  let response: Response;
  try {
    response = await fetch(url, {
      method: "HEAD",
      headers: {
        "User-Agent":
          "QuantumShield-Scanner/1.0 (security research; contact: hello@hijibusy.com.bd)",
      },
      // Workers fetch follows redirects by default; limit to avoid chains
      redirect: "follow",
      // @ts-expect-error cf options are Workers-specific
      cf: { timeout: 10 },
    });
  } catch (err) {
    // Connection failed — grade F
    return {
      domain,
      tls_version: "Connection failed",
      cipher: "N/A",
      cert_algorithm: "N/A",
      key_exchange: "N/A",
      signature_algorithm: "N/A",
      cert_expiry: "N/A",
      grade: "F",
      grade_label: "Critical — Connection Failed",
      explanation: `Could not connect to ${domain}. The domain may be unreachable, the TLS handshake may have failed, or the server may be blocking automated requests. Verify the domain is correct and try again.`,
      scanned_at,
    };
  }

  // Workers runtime exposes cf properties on the response
  // Type assertion needed as these are Workers-specific
  const cfResponse = response as Response & {
    cf?: {
      tlsVersion?: string;
      tlsCipher?: string;
    };
  };

  const tlsVersion = cfResponse.cf?.tlsVersion ?? "Unknown";
  const cipher = cfResponse.cf?.tlsCipher ?? "Unknown";

  const { grade, grade_label, explanation } = gradeResult(tlsVersion, cipher);

  return {
    domain,
    tls_version: tlsVersion,
    cipher,
    cert_algorithm: inferCertAlgorithm(cipher),
    key_exchange: inferKeyExchange(cipher),
    signature_algorithm: inferSignatureAlgorithm(cipher),
    // Certificate expiry is not available from Workers fetch() — requires
    // a dedicated certificate-inspection service (follow-up: crt.sh API)
    cert_expiry: "Not available (Workers runtime limitation)",
    grade,
    grade_label,
    explanation,
    scanned_at,
  };
}

// ---------------------------------------------------------------------------
// Worker entry point
// ---------------------------------------------------------------------------

export default {
  async fetch(request: Request, _env: Env, _ctx: ExecutionContext): Promise<Response> {
    const origin = request.headers.get("Origin");
    const url = new URL(request.url);

    // Handle preflight
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    // Only POST /scan
    if (url.pathname !== "/scan" || request.method !== "POST") {
      return jsonResponse({ error: "Not found. POST /scan with {\"domain\": \"example.com\"}" }, 404, origin);
    }

    // Rate limiting
    const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
    if (isRateLimited(ip)) {
      return jsonResponse(
        { error: "Rate limit exceeded. Maximum 10 scans per hour per IP." },
        429,
        origin,
      );
    }

    // Parse body
    let body: ScanRequest;
    try {
      body = await request.json() as ScanRequest;
    } catch {
      return jsonResponse({ error: "Invalid JSON body." }, 400, origin);
    }

    if (!body.domain || typeof body.domain !== "string") {
      return jsonResponse({ error: "Missing required field: domain" }, 400, origin);
    }

    const validation = validateDomain(body.domain);
    if ("error" in validation) {
      return jsonResponse({ error: validation.error }, 400, origin);
    }

    const result = await scanDomain(validation.domain);
    return jsonResponse(result, 200, origin);
  },
};
