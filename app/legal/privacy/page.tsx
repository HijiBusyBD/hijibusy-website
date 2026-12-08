import type { Metadata } from "next";
import PrivacyClient from "./PrivacyClient";

export const metadata: Metadata = {
  title: "Privacy Policy — HijiBusy",
  description:
    "How HijiBusy collects, uses and protects your personal data.",
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}
