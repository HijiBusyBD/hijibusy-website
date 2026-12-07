"use client";

import React, { useState } from "react";
import Link from "next/link";
import { featuredCourses, academySpecializations, siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { BookOpen, Clock, ArrowLeft, MessageSquare } from "lucide-react";

// Full course catalog data (all 78+ planned courses listed by specialization)
const allCourseTitles: Record<string, string[]> = {
  "applied-genai": [
    "Introduction to Artificial Intelligence",
    "Generative AI Fundamentals",
    "ChatGPT, Claude and Gemini in Practice",
    "Prompt Engineering",
    "Context Engineering Fundamentals",
    "AI-Assisted Productivity",
    "AI Research and Information Verification",
    "Responsible AI and AI Literacy",
  ],
  "ai-automation": [
    "Workflow Automation Fundamentals",
    "n8n Automation Engineering",
    "API Integration and Webhooks",
    "AI-Powered Business Automation",
    "Building AI Workflows",
    "MCP Integration and Automation",
    "Automated Content and Research Systems",
    "Enterprise Workflow Architecture",
  ],
  "agentic-ai": [
    "Foundations of Agentic AI",
    "LLM Tool Calling and Function Execution",
    "Agent Architecture and Design Patterns",
    "LangGraph Fundamentals",
    "Advanced LangGraph Development",
    "OpenAI Agents SDK",
    "Google Agent Development Kit",
    "Strands Agents",
    "CrewAI and Multi-Agent Systems",
    "Agent Memory and State Management",
    "Multi-Agent Orchestration",
    "Human-in-the-Loop Architecture",
    "Agent Evaluation and Reliability",
    "Production-Ready Agent Deployment",
  ],
  "llm-rag": [
    "Large Language Model Fundamentals",
    "LLM APIs and Application Development",
    "Embeddings and Semantic Search",
    "Vector Database Engineering",
    "RAG Architecture",
    "Advanced Retrieval Strategies",
    "Hybrid Search and Reranking",
    "Production-Grade RAG",
    "Graph RAG Fundamentals",
    "Multimodal RAG",
    "LLM Evaluation",
    "Model Fine-Tuning Fundamentals",
    "LoRA and QLoRA",
    "Advanced LLM Application Architecture",
  ],
  "ai-infra": [
    "Linux for AI Engineers",
    "Python for AI Engineering",
    "Docker for AI Applications",
    "Kubernetes Fundamentals",
    "Cloud Architecture for AI",
    "AWS for AI Engineers",
    "GPU Infrastructure Fundamentals",
    "Self-Hosted LLM Deployment",
    "Ollama and Open-Weight Models",
    "vLLM and Model Serving",
    "Inference Optimization",
    "AI Monitoring and Observability",
    "LLMOps and MLOps",
    "Production AI Infrastructure",
  ],
  "ai-security": [
    "AI Security Fundamentals",
    "Prompt Injection and Defense",
    "Secure AI Agent Architecture",
    "AI Data Privacy",
    "Secure Tool Execution",
    "AI Red Teaming",
    "LLM Application Security",
    "AI Governance and Responsible AI",
    "AI Audit and Observability",
    "Enterprise AI Risk Management",
  ],
  "multimodal": [
    "Multimodal AI Fundamentals",
    "Computer Vision with AI",
    "Vision-Language Models",
    "Speech Recognition",
    "Text-to-Speech Systems",
    "Real-Time Voice Agents",
    "Video Intelligence",
    "Multimodal RAG",
    "Edge AI Fundamentals",
    "Physical AI and Robotics Introduction",
  ],
  "ai-swe": [
    "AI-Assisted Programming",
    "Agentic Coding Fundamentals",
    "AI-Driven Software Development",
    "Specification-Driven Development",
    "Repository-Aware Coding Agents",
    "Automated Testing with AI",
    "AI Code Review and Refactoring",
    "AI-Powered DevOps",
    "Secure AI-Assisted Development",
    "Building Software with Autonomous Agents",
  ],
};

export default function CoursesClient() {
  const { t, isBengali } = useLanguage();
  const bn = isBengali ? "font-bengali" : "";
  const [activeSpec, setActiveSpec] = useState("all");

  const specs = [
    { id: "all", label: t("All Specializations", "সব স্পেশালাইজেশন") },
    ...academySpecializations.map((s) => ({
      id: s.id,
      label: t(s.title, s.bengaliTitle),
    })),
  ];

  const detailedCourses = featuredCourses;

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      <section className="border-b border-gray-800 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/academy"
            className={`inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-blue-400 mb-6 transition-colors ${bn}`}
          >
            <ArrowLeft className="w-4 h-4" />
            {t("Back to Academy", "একাডেমিতে ফিরুন")}
          </Link>
          <h1 className={`text-4xl font-bold text-white mb-3 ${bn}`}>
            {t("Course Catalog", "কোর্স ক্যাটালগ")}
          </h1>
          <p className={`text-gray-400 max-w-2xl ${bn}`}>
            {t(
              "78+ courses across 8 specializations. All courses are planned and launching progressively — courses marked 'Coming Soon' are not yet available for enrollment.",
              "৮টি স্পেশালাইজেশনে ৭৮+ কোর্স। সমস্ত কোর্স পরিকল্পিত এবং ধীরে ধীরে চালু হচ্ছে — 'শীঘ্রই আসছে' চিহ্নিত কোর্সগুলো এখনো ভর্তির জন্য পাওয়া যাচ্ছে না।"
            )}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {specs.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSpec(s.id)}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeSpec === s.id
                  ? "bg-blue-600 text-white"
                  : "bg-gray-800 text-gray-400 hover:text-gray-200 hover:bg-gray-700 border border-gray-700"
              } ${bn}`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Featured courses with full detail */}
        {(activeSpec === "all" || detailedCourses.some((c) =>
          academySpecializations.find((s) => s.id === activeSpec && s.title === c.specialization)
        )) && (
          <>
            <h2 className={`text-lg font-semibold text-white mb-5 ${bn}`}>
              {t("Featured Courses — Full Detail", "বৈশিষ্ট্যযুক্ত কোর্স — সম্পূর্ণ বিবরণ")}
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
              {detailedCourses
                .filter((c) => {
                  if (activeSpec === "all") return true;
                  const spec = academySpecializations.find((s) => s.id === activeSpec);
                  return spec && c.specialization === spec.title;
                })
                .map((course) => (
                  <div
                    key={course.id}
                    className="bg-gray-900 border border-gray-800 rounded-2xl p-6"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span className={`text-xs font-medium text-blue-400 ${bn}`}>
                        {course.specialization}
                      </span>
                      <span className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${
                        course.status === "available"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      }`}>
                        {course.status === "available" ? t("Available", "পাওয়া যাচ্ছে") : t("Coming Soon", "শীঘ্রই আসছে")}
                      </span>
                    </div>
                    <h3 className={`text-base font-bold text-white mb-2 ${bn}`}>
                      {t(course.title, course.bengaliTitle)}
                    </h3>
                    <p className={`text-sm text-gray-400 mb-4 ${bn}`}>
                      {t(course.description, course.bengaliDescription)}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                      <span className={`flex items-center gap-1 ${bn}`}>
                        <BookOpen className="w-3.5 h-3.5" />
                        {t(course.level, course.bengaliLevel)}
                      </span>
                      <span className={`flex items-center gap-1 ${bn}`}>
                        <Clock className="w-3.5 h-3.5" />
                        {t(course.duration, course.bengaliDuration)}
                      </span>
                    </div>
                    <div>
                      <p className={`text-xs font-semibold text-gray-300 mb-2 ${bn}`}>
                        {t("Curriculum", "পাঠ্যক্রম")}
                      </p>
                      <ul className="space-y-1">
                        {(isBengali ? course.bengaliCurriculum : course.curriculum).map((item, i) => (
                          <li key={i} className={`text-xs text-gray-400 flex items-start gap-2 ${bn}`}>
                            <span className="text-blue-500 mt-0.5 flex-shrink-0">▸</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
            </div>
          </>
        )}

        {/* Full course list by specialization */}
        {academySpecializations
          .filter((s) => activeSpec === "all" || activeSpec === s.id)
          .map((spec) => {
            const courses = allCourseTitles[spec.id] || [];
            return (
              <div key={spec.id} className="mb-12">
                <h2 className={`text-lg font-bold text-white mb-5 flex items-center gap-2 ${bn}`}>
                  {t(spec.title, spec.bengaliTitle)}
                  <span className="text-sm font-normal text-gray-500">
                    ({courses.length} {t("courses", "কোর্স")})
                  </span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {courses.map((title) => {
                    const hasDetail = detailedCourses.some((c) => c.title === title);
                    return (
                      <div
                        key={title}
                        className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3.5 flex items-start justify-between gap-3"
                      >
                        <span className={`text-sm text-gray-300 leading-snug ${bn}`}>{title}</span>
                        <span className="flex-shrink-0 text-xs text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 whitespace-nowrap">
                          {t("Soon", "শীঘ্রই")}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

        {/* CTA */}
        <div className="mt-10 p-8 bg-gray-900 border border-gray-800 rounded-2xl text-center">
          <h3 className={`text-lg font-bold text-white mb-3 ${bn}`}>
            {t("Get notified when courses launch", "কোর্স চালু হলে জানুন")}
          </h3>
          <p className={`text-gray-400 mb-5 text-sm ${bn}`}>
            {t(
              "Contact us on WhatsApp to express interest in a specific course or specialization.",
              "নির্দিষ্ট কোর্স বা স্পেশালাইজেশনে আগ্রহ প্রকাশ করতে WhatsApp-এ যোগাযোগ করুন।"
            )}
          </p>
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-all ${bn}`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>{t("Contact on WhatsApp", "WhatsApp-এ যোগাযোগ করুন")}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
