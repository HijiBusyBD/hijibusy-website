import type { Metadata } from "next";
import ProgramsClient from "./ProgramsClient";

export const metadata: Metadata = {
  title: "Professional AI Programs — HijiBusy Academy",
  description:
    "5 advanced professional learning programs: Professional AI Engineer, Advanced Agentic AI Architect, Production RAG Engineer, AI Automation Architect, AI Infrastructure & LLMOps Engineer.",
};

export default function ProgramsPage() {
  return <ProgramsClient />;
}
