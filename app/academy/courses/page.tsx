import type { Metadata } from "next";
import CoursesClient from "./CoursesClient";

export const metadata: Metadata = {
  title: "Course Catalog — HijiBusy Academy",
  description:
    "Browse all HijiBusy Academy courses — agentic AI, RAG, LLM engineering, n8n automation, AI infrastructure, AI security, multimodal AI, and AI-assisted software engineering.",
};

export default function CoursesPage() {
  return <CoursesClient />;
}
