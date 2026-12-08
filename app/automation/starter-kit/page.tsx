import type { Metadata } from "next";
import StarterKitClient from "./StarterKitClient";

export const metadata: Metadata = {
  title: "HijiBusy AI Automation Starter Kit — Automation Lab",
  description:
    "A practical collection of tested n8n workflows for AI automation — email triage, AI research, document extraction and more. Includes documentation, environment setup, and security guidance.",
  openGraph: {
    title: "HijiBusy AI Automation Starter Kit",
    description:
      "3–5 tested n8n automation workflows with full documentation. AI email triage, research automation, document extraction.",
  },
};

export default function StarterKitPage() {
  return <StarterKitClient />;
}
