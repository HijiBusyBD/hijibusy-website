import type { Metadata } from "next";
import AcademyClient from "./AcademyClient";

export const metadata: Metadata = {
  title: "HijiBusy Academy — AI Engineering Education",
  description:
    "8 engineering specializations, 5 professional programs, 78+ courses. Practical AI engineering education — agentic AI, RAG, LLM engineering, automation, and AI infrastructure.",
  openGraph: {
    title: "HijiBusy Academy — AI Engineering Education",
    description: "Learn agentic AI, RAG, LLM engineering, automation, and AI infrastructure.",
  },
};

export default function AcademyPage() {
  return <AcademyClient />;
}
