"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  Shield,
  Search,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Lock,
  Loader2,
  BookOpen,
  Mail,
  ArrowRight,
  Info,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Grade = "A" | "B" | "C" | "D" | "F";

interface ScanResult {
  domain: string;
  tls_version: string;
  cipher: string;
  cert_algorithm: string;
  key_exchange: string;
  signature_algorithm: string;
  cert_expiry: string;
  grade: Grade;
  grade_label: string;
  explanation: string;
  scanned_at: string;
}

interface ScanError {
  message: string;
}

// ---------------------------------------------------------------------------
// Worker URL — update after the founder deploys the Worker
// ---------------------------------------------------------------------------

// shortcut: hardcoded Worker URL; move to env var NEXT_PUBLIC_QUANTUMSHIELD_WORKER_URL
// when deploying multiple environments.
const WORKER_URL =
  process.env.NEXT_PUBLIC_QUANTUMSHIELD_WORKER_URL ??
  "https://quantumshield-scanner.hijibusy-bd.workers.dev";

// ---------------------------------------------------------------------------
// Grade styling helpers
// ---------------------------------------------------------------------------

const GRADE_CONFIG: Record<
  Grade,
  { bg: string; border: string; text: string; icon: React.ElementType; label: string }
> = {
  A: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    text: "text-emerald-400",
    icon: CheckCircle,
    label: "Hybrid PQC Active",
  },
  B: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-400",
    icon: Shield,
    label: "PQC-Ready",
  },
  C: {
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/30",
    text: "text-yellow-400",
    icon: AlertTriangle,
    label: "Upgrade Needed",
  },
  D: {
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
    text: "text-orange-400",
    icon: AlertTriangle,
    label: "Vulnerable",
  },
  F: {
    bg: "bg-red-500/10",
    border: "border-red-500/30",
    text: "text-red-400",
    icon: XCircle,
    label: "Critical Risk",
  },
};

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function GradeBadge({ grade }: { grade: Grade }) {
  const cfg = GRADE_CONFIG[grade];
  const Icon = cfg.icon;
  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border ${cfg.bg} ${cfg.border}`}
    >
      <Icon className={`w-5 h-5 ${cfg.text}`} />
      <span className={`text-3xl font-bold ${cfg.text}`}>{grade}</span>
      <span className={`text-sm font-medium ${cfg.text}`}>{cfg.label}</span>
    </div>
  );
}

function MetaRow({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-gray-800 last:border-0">
      <span className="text-sm text-gray-500 flex-shrink-0">{label}</span>
      <span
        className={`text-sm text-gray-200 text-right ${mono ? "font-mono" : ""}`}
      >
        {value}
      </span>
    </div>
  );
}

function ResultCard({ result }: { result: ScanResult }) {
  const cfg = GRADE_CONFIG[result.grade];
  const Icon = cfg.icon;

  const scanDate = new Date(result.scanned_at);
  const displayTime = isNaN(scanDate.getTime())
    ? result.scanned_at
    : scanDate.toLocaleString();

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className={`px-6 py-5 border-b ${cfg.bg} ${cfg.border} border-opacity-50`}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Lock className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-400">Scanned</span>
            </div>
            <h3 className="text-xl font-bold text-white">{result.domain}</h3>
            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {displayTime}
            </p>
          </div>
          <GradeBadge grade={result.grade} />
        </div>
      </div>

      {/* Explanation */}
      <div className={`px-6 py-4 border-b border-gray-800 ${cfg.bg}`}>
        <div className="flex gap-3">
          <Icon className={`w-5 h-5 ${cfg.text} flex-shrink-0 mt-0.5`} />
          <p className="text-sm text-gray-300 leading-relaxed">{result.explanation}</p>
        </div>
      </div>

      {/* Technical details */}
      <div className="px-6 py-4">
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Technical Details
        </h4>
        <MetaRow label="TLS Version" value={result.tls_version} mono />
        <MetaRow label="Cipher Suite" value={result.cipher} mono />
        <MetaRow label="Certificate Algorithm" value={result.cert_algorithm} />
        <MetaRow label="Key Exchange" value={result.key_exchange} />
        <MetaRow label="Signature Algorithm" value={result.signature_algorithm} />
        <MetaRow label="Certificate Expiry" value={result.cert_expiry} />
      </div>

      {/* Limitation notice */}
      <div className="px-6 pb-5">
        <div className="flex gap-2 p-3 rounded-lg bg-gray-800/50 border border-gray-700/50">
          <Info className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-gray-500 leading-relaxed">
            Certificate algorithm and key exchange are inferred from the cipher suite
            string. Full certificate chain inspection (expiry, issuer, OCSP) requires a
            dedicated scanning service — coming in Phase 1.
          </p>
        </div>
      </div>
    </div>
  );
}

function EmailCaptureForm({ domain }: { domain: string }) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
        <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
        <p className="text-sm text-emerald-300">
          You&apos;re on the list. We&apos;ll notify you when{" "}
          <strong>{domain}</strong>&apos;s PQC grade changes.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-3">
        <Mail className="w-5 h-5 text-orange-400" />
        <h3 className="text-base font-semibold text-white">
          Get notified when your PQC grade changes
        </h3>
      </div>
      <p className="text-sm text-gray-400 mb-4">
        We&apos;ll scan <strong className="text-gray-200">{domain}</strong> periodically
        and email you if your grade improves or degrades. No spam — one email per change.
      </p>
      {/* FormSubmit.co — zero-infrastructure email capture */}
      {/* The first submission triggers a one-time activation email to hello@hijibusy.com.bd */}
      <form
        action="https://formsubmit.co/hello@hijibusy.com.bd"
        method="POST"
        onSubmit={() => setSubmitted(true)}
        className="flex flex-col sm:flex-row gap-3"
      >
        {/* Hidden fields */}
        <input type="hidden" name="_subject" value={`QuantumShield: PQC grade watch for ${domain}`} />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="domain" value={domain} />
        <input type="text" name="_honey" className="hidden" />

        <input
          type="email"
          name="email"
          required
          placeholder="your@email.com"
          className="flex-1 px-4 py-2.5 rounded-xl bg-gray-800 border border-gray-700 text-gray-100 placeholder-gray-500 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30"
        />
        <button
          type="submit"
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-colors whitespace-nowrap"
        >
          Notify Me
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main page component
// ---------------------------------------------------------------------------

export default function QuantumShieldClient() {
  const [domain, setDomain] = useState("");
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<ScanError | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  function normaliseDomain(raw: string): string {
    // Strip protocol and trailing path so user can paste full URLs
    return raw
      .trim()
      .replace(/^https?:\/\//i, "")
      .replace(/\/.*$/, "")
      .toLowerCase();
  }

  async function handleScan(e: React.FormEvent) {
    e.preventDefault();
    const target = normaliseDomain(domain);
    if (!target) return;

    setScanning(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch(`${WORKER_URL}/scan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: target }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError({ message: (data as { error?: string }).error ?? `Scan failed (HTTP ${res.status})` });
      } else {
        setResult(data as ScanResult);
        // Scroll to result
        setTimeout(() => {
          resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    } catch (err) {
      setError({
        message:
          "Could not reach the scan service. The Worker may not be deployed yet — check back soon.",
      });
      console.error("Scan error:", err);
    } finally {
      setScanning(false);
    }
  }

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      {/* ------------------------------------------------------------------ */}
      {/* Hero */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative border-b border-gray-800 py-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(11,45,123,0.25),transparent)] pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
            <Shield className="w-4 h-4" />
            <span>Post-Quantum Cryptography Scanner</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight">
            QuantumShield
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Know Your Cryptographic Risks. Prepare for the Quantum Era.
          </p>

          {/* Scan form */}
          <form
            onSubmit={handleScan}
            className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
          >
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="example.com"
                aria-label="Domain to scan"
                disabled={scanning}
                className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-gray-900 border border-gray-700 text-gray-100 placeholder-gray-500 text-base focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 disabled:opacity-60"
              />
            </div>
            <button
              type="submit"
              disabled={scanning || !domain.trim()}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-base transition-colors whitespace-nowrap"
            >
              {scanning ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Scanning…
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  Scan Domain
                </>
              )}
            </button>
          </form>

          <p className="text-xs text-gray-600 mt-4">
            Passive scan — makes one HTTPS request, reads TLS metadata. No data stored.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* How it works (shown before first scan) */}
      {/* ------------------------------------------------------------------ */}
      {!result && !error && (
        <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-white text-center mb-10">
            How QuantumShield works
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                step: "1",
                title: "Enter a domain",
                desc: "Type any public domain — your own site, a client's, a competitor's.",
              },
              {
                step: "2",
                title: "Passive TLS scan",
                desc: "We make one HTTPS request and read the TLS version and cipher suite negotiated.",
              },
              {
                step: "3",
                title: "Instant PQC grade",
                desc: "Get a grade (A–F) and a plain-English explanation of what to do next.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-gray-900 border border-gray-800 rounded-xl p-5"
              >
                <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 font-bold text-sm flex items-center justify-center mb-3">
                  {item.step}
                </div>
                <h3 className="font-semibold text-white text-sm mb-1.5">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Grade reference */}
          <div className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-800">
              <h3 className="text-sm font-semibold text-white">PQC Grade Reference</h3>
            </div>
            <div className="divide-y divide-gray-800">
              {(["A", "B", "C", "D", "F"] as Grade[]).map((g) => {
                const cfg = GRADE_CONFIG[g];
                const Icon = cfg.icon;
                const descriptions: Record<Grade, string> = {
                  A: "TLS 1.3 with hybrid post-quantum key exchange (X25519+ML-KEM-768). Already protected against harvest-now-decrypt-later attacks.",
                  B: "TLS 1.3 with modern classical ciphers. PQC upgrade is a provider-side config change.",
                  C: "TLS 1.3 but with RSA or DHE key exchange. Upgrade the cipher suite.",
                  D: "TLS 1.2. Protocol version needs upgrading before PQC becomes relevant.",
                  F: "TLS 1.1 or below, or connection failed. Immediate action required.",
                };
                return (
                  <div key={g} className="px-6 py-3.5 flex items-start gap-4">
                    <span className={`text-xl font-bold w-6 text-center flex-shrink-0 ${cfg.text}`}>
                      {g}
                    </span>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Icon className={`w-4 h-4 ${cfg.text}`} />
                      <span className={`text-sm font-medium ${cfg.text}`}>{cfg.label}</span>
                    </div>
                    <p className="text-sm text-gray-400">{descriptions[g]}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Error state */}
      {/* ------------------------------------------------------------------ */}
      {error && (
        <section className="py-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-3 p-5 rounded-xl bg-red-500/10 border border-red-500/20">
            <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-red-300 mb-1">Scan failed</p>
              <p className="text-sm text-gray-400">{error.message}</p>
            </div>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Results */}
      {/* ------------------------------------------------------------------ */}
      {result && (
        <section ref={resultRef} className="py-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <ResultCard result={result} />
          <EmailCaptureForm domain={result.domain} />
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Footer CTA */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-t border-gray-800 py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <BookOpen className="w-5 h-5 text-orange-400" />
          <h2 className="text-lg font-semibold text-white">
            Learn more about post-quantum cryptography
          </h2>
        </div>
        <p className="text-sm text-gray-400 mb-5">
          Understand why quantum computers threaten today&apos;s encryption and what NIST&apos;s
          post-quantum standards mean for your systems.
        </p>
        <Link
          href="/resources"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 text-sm font-medium text-gray-200 transition-colors"
        >
          Browse Resources
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
