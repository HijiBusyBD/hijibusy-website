import type { Metadata } from "next";
import HomePageClient from "@/components/HomePageClient";

export const metadata: Metadata = {
  title: "HijiBusy — Build Your Digital Future",
  description:
    "Learn AI engineering, build intelligent systems, and automate everything. Practical courses on agentic AI, RAG, LLM engineering, n8n automation, and AI infrastructure.",
  openGraph: {
    title: "HijiBusy — Build Your Digital Future",
    description: "Learn AI. Build Intelligent Systems. Automate Everything.",
  },
};

export default function HomePage() {
  return <HomePageClient />;
}
