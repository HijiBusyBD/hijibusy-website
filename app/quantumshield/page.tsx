import type { Metadata } from "next";
import QuantumShieldClient from "./QuantumShieldClient";

export const metadata: Metadata = {
  title: "QuantumShield — Post-Quantum TLS Scanner | HijiBusy",
  description:
    "Scan any domain and get an instant post-quantum cryptography readiness grade. See your TLS version, cipher suite, and what to do before the quantum era arrives.",
  openGraph: {
    title: "QuantumShield — Know Your Cryptographic Risks",
    description:
      "Free TLS scanner. Instant PQC readiness grade. Know if your domain is ready for the post-quantum era.",
  },
};

export default function QuantumShieldPage() {
  return <QuantumShieldClient />;
}
