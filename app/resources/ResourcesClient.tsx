"use client";

import React from "react";
import { siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { Rss, MessageSquare, ArrowRight, Clock } from "lucide-react";
import Link from "next/link";

const topicAreas = [
  "Agentic AI Engineering",
  "AI Automation",
  "RAG Engineering",
  "LLM Engineering",
  "MCP",
  "AI Infrastructure",
  "Cloud & DevOps",
  "Practical AI Education",
  "AI Security",
  "Multimodal AI",
];

export default function ResourcesClient() {
  const { t, isBengali } = useLanguage();
  const bn = isBengali ? "font-bengali" : "";

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      {/* Hero */}
      <section className="border-b border-gray-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-5">
            <Rss className="w-4 h-4" />
            <span className={bn}>{t("Knowledge Hub", "নলেজ হাব")}</span>
          </div>
          <h1 className={`text-4xl sm:text-5xl font-bold text-white mb-5 ${bn}`}>
            {t("Resources", "রিসোর্স")}
          </h1>
          <p className={`text-lg text-gray-400 max-w-2xl leading-relaxed ${bn}`}>
            {t(
              "Technical articles, tutorials and guides on AI engineering, automation and emerging technology. English and Bengali.",
              "AI ইঞ্জিনিয়ারিং, অটোমেশন এবং উদীয়মান প্রযুক্তির উপর টেকনিক্যাল নিবন্ধ, টিউটোরিয়াল এবং গাইড। ইংরেজি ও বাংলায়।"
            )}
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured article */}
        <div className="mb-10">
          <h2 className={`text-sm font-semibold text-gray-500 uppercase tracking-wide mb-5 ${bn}`}>
            {t("Latest Article", "সর্বশেষ নিবন্ধ")}
          </h2>
          <Link
            href="/resources/article/n8n-vs-langgraph"
            className="group block bg-gray-900 border border-gray-800 hover:border-blue-500/30 rounded-2xl p-7 transition-all"
          >
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                {t("AI Automation", "AI অটোমেশন")}
              </span>
              <span className="text-xs font-medium text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded-full border border-orange-500/20">
                {t("Architecture Guide", "আর্কিটেকচার গাইড")}
              </span>
            </div>
            <h3 className={`text-xl font-bold text-white group-hover:text-blue-300 transition-colors mb-3 ${bn}`}>
              {t(
                "n8n vs LangGraph: Choosing the Right Tool for AI Automation",
                "n8n বনাম LangGraph: AI অটোমেশনের জন্য সঠিক টুল বেছে নেওয়া"
              )}
            </h3>
            <p className={`text-gray-400 leading-relaxed mb-5 max-w-2xl ${bn}`}>
              {t(
                "A practical comparison with architecture tables and a decision framework. When to use each, how they differ, and how to combine them effectively in production.",
                "আর্কিটেকচার টেবিল এবং একটি সিদ্ধান্ত কাঠামো সহ একটি ব্যবহারিক তুলনা। কখন কোনটি ব্যবহার করবেন, তারা কীভাবে আলাদা, এবং প্রোডাকশনে তাদের কার্যকরভাবে কীভাবে একত্রিত করবেন।"
              )}
            </p>
            <div className="flex items-center justify-between">
              <div className={`flex flex-wrap items-center gap-4 text-xs text-gray-500 ${bn}`}>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {t("12 min read", "১২ মিনিট পড়া")}
                </span>
                <span>Sohag Mahamud</span>
                <span>{t("December 2024", "ডিসেম্বর ২০২৪")}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm text-blue-400 group-hover:text-blue-300 transition-colors font-medium">
                {t("Read", "পড়ুন")} <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>

        {/* Upcoming topics */}
        <div className="border-t border-gray-800 pt-10">
          <h2 className={`text-sm font-semibold text-gray-500 uppercase tracking-wide mb-5 ${bn}`}>
            {t("More articles coming", "আরও নিবন্ধ আসছে")}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {topicAreas.map((topic) => (
              <div key={topic} className="text-sm text-gray-500 flex items-center gap-2 bg-gray-900/50 border border-gray-800/50 rounded-xl px-4 py-3">
                <span className="text-blue-700">▸</span>
                {topic}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 font-semibold text-sm transition-all border border-gray-700 ${bn}`}
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>{t("Get notified via WhatsApp", "WhatsApp-এ আপডেট পান")}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
