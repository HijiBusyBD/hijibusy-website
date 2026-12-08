import type { Metadata } from "next";
import ArticleClient from "./ArticleClient";

export const metadata: Metadata = {
  title: "n8n vs LangGraph: Choosing the Right Tool for AI Automation — HijiBusy",
  description:
    "A practical comparison of n8n and LangGraph for AI automation — when to use each, how they differ architecturally, and a decision framework for engineers choosing between them.",
  openGraph: {
    title: "n8n vs LangGraph: Choosing the Right Tool for AI Automation",
    description:
      "Practical comparison with architecture diagrams and a decision framework. n8n for workflow orchestration, LangGraph for stateful agent systems.",
  },
};

export default function ArticlePage() {
  return <ArticleClient />;
}
