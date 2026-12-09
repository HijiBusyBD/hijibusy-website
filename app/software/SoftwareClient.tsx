"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import {
  Cpu, MessageSquare, CheckCircle, ArrowRight,
  Bot, FileSearch, Activity, Zap, Users, Code2,
} from "lucide-react";

const products = [
  {
    id: "research-assistant",
    icon: FileSearch,
    color: "blue",
    name: "AI Research Assistant",
    bengaliName: "AI রিসার্চ অ্যাসিস্ট্যান্ট",
    tagline: "Research faster. Know what matters.",
    bengaliTagline: "দ্রুত রিসার্চ করুন। গুরুত্বপূর্ণটি জানুন।",
    description:
      "A web-based tool that takes a research question, searches multiple sources, extracts key information, and delivers a structured report with citations. Designed for engineers, analysts and founders who do regular research.",
    bengaliDescription:
      "একটি ওয়েব-ভিত্তিক টুল যা একটি রিসার্চ প্রশ্ন নেয়, একাধিক সোর্স সার্চ করে, মূল তথ্য বের করে এবং উদ্ধৃতি সহ একটি কাঠামোবদ্ধ রিপোর্ট দেয়। নিয়মিত রিসার্চ করা ইঞ্জিনিয়ার, বিশ্লেষক ও ফাউন্ডারদের জন্য।",
    features: [
      "Multi-source search with configurable depth",
      "Structured output with citations",
      "Export to Markdown or PDF",
      "Save and revisit past research sessions",
      "API access for automation integration",
    ],
    bengaliFeatures: [
      "কনফিগারযোগ্য গভীরতার সাথে মাল্টি-সোর্স সার্চ",
      "উদ্ধৃতি সহ কাঠামোবদ্ধ আউটপুট",
      "Markdown বা PDF-এ এক্সপোর্ট",
      "পুরানো রিসার্চ সেশন সংরক্ষণ ও পুনরায় দেখা",
      "অটোমেশন ইন্টিগ্রেশনের জন্য API অ্যাক্সেস",
    ],
    audience: "Researchers, analysts, founders, AI engineers",
    bengaliAudience: "রিসার্চার, বিশ্লেষক, ফাউন্ডার, AI ইঞ্জিনিয়ার",
    status: "validation",
    pricingNote: "Free tier planned · Pro tier from $9/month",
    bengaliPricingNote: "ফ্রি টায়ার পরিকল্পিত · প্রো টায়ার $৯/মাস থেকে",
  },
  {
    id: "agent-monitor",
    icon: Activity,
    color: "purple",
    name: "Agent Observability Monitor",
    bengaliName: "এজেন্ট অবজারভেবিলিটি মনিটর",
    tagline: "See what your AI agents are actually doing.",
    bengaliTagline: "আপনার AI এজেন্ট আসলে কী করছে তা দেখুন।",
    description:
      "A lightweight monitoring dashboard for LangGraph, OpenAI Agents SDK and similar agentic systems. Tracks agent runs, tool calls, errors, latency and cost — without requiring LangSmith or vendor lock-in.",
    bengaliDescription:
      "LangGraph, OpenAI Agents SDK এবং অনুরূপ এজেন্টিক সিস্টেমের জন্য একটি হালকা মনিটরিং ড্যাশবোর্ড। LangSmith বা ভেন্ডর লক-ইন ছাড়াই এজেন্ট রান, টুল কল, ত্রুটি, লেটেন্সি এবং খরচ ট্র্যাক করে।",
    features: [
      "Run traces with tool call history",
      "Error rate and latency dashboards",
      "API cost tracking per run and per agent",
      "Webhook alerts on failure",
      "Self-hostable — your data stays with you",
    ],
    bengaliFeatures: [
      "টুল কল হিস্ট্রি সহ রান ট্রেস",
      "এরর রেট এবং লেটেন্সি ড্যাশবোর্ড",
      "প্রতি রান ও প্রতি এজেন্ট API খরচ ট্র্যাকিং",
      "ব্যর্থতায় ওয়েবহুক অ্যালার্ট",
      "সেলফ-হোস্টেবল — আপনার ডেটা আপনার কাছে থাকে",
    ],
    audience: "AI engineers building agentic systems",
    bengaliAudience: "এজেন্টিক সিস্টেম তৈরি করা AI ইঞ্জিনিয়ার",
    status: "concept",
    pricingNote: "Free self-hosted · Cloud from $15/month",
    bengaliPricingNote: "ফ্রি সেলফ-হোস্টেড · ক্লাউড $১৫/মাস থেকে",
  },
  {
    id: "doc-intelligence",
    icon: FileSearch,
    color: "emerald",
    name: "Document Intelligence API",
    bengaliName: "ডকুমেন্ট ইন্টেলিজেন্স API",
    tagline: "Extract structure from unstructured documents.",
    bengaliTagline: "অসংগঠিত ডকুমেন্ট থেকে কাঠামো বের করুন।",
    description:
      "An API service that accepts PDF, DOCX or plain text documents and returns structured JSON — extracted fields, summaries, entities and classifications — defined by a schema you provide. Built for developers integrating document processing into their applications.",
    bengaliDescription:
      "একটি API সার্ভিস যা PDF, DOCX বা প্লেইন টেক্সট ডকুমেন্ট গ্রহণ করে এবং কাঠামোবদ্ধ JSON ফেরত দেয় — আপনার দেওয়া স্কিমা অনুযায়ী এক্সট্র্যাক্টেড ফিল্ড, সারসংক্ষেপ, এনটিটি এবং শ্রেণীবিভাগ।",
    features: [
      "Schema-defined structured extraction",
      "Supports PDF, DOCX, plain text",
      "Batch processing via API",
      "Configurable LLM provider (OpenAI / Anthropic)",
      "Webhook delivery of results",
    ],
    bengaliFeatures: [
      "স্কিমা-নির্ধারিত কাঠামোবদ্ধ এক্সট্রাকশন",
      "PDF, DOCX, প্লেইন টেক্সট সাপোর্ট",
      "API-এর মাধ্যমে ব্যাচ প্রসেসিং",
      "কনফিগারযোগ্য LLM প্রোভাইডার (OpenAI / Anthropic)",
      "ফলাফলের ওয়েবহুক ডেলিভারি",
    ],
    audience: "Developers, data engineers, operations teams",
    bengaliAudience: "ডেভেলপার, ডেটা ইঞ্জিনিয়ার, অপারেশন টিম",
    status: "concept",
    pricingNote: "API credits model — pricing TBD",
    bengaliPricingNote: "API ক্রেডিট মডেল — মূল্য নির্ধারিত হবে",
  },
];

const statusConfig = {
  validation: {
    label: "Validating demand",
    bengali: "চাহিদা যাচাই করা হচ্ছে",
    color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  },
  concept: {
    label: "Concept stage",
    bengali: "কনসেপ্ট পর্যায়",
    color: "text-gray-400 bg-gray-800 border-gray-700",
  },
  building: {
    label: "In development",
    bengali: "তৈরি হচ্ছে",
    color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  },
};

const colorMap: Record<string, string> = {
  blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  purple: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
};

export default function SoftwareClient() {
  const { t, isBengali } = useLanguage();
  const bn = isBengali ? "font-bengali" : "";
  const [interest, setInterest] = useState<Record<string, boolean>>({});

  const handleInterest = (productId: string, productName: string) => {
    const text = encodeURIComponent(
      `HijiBusy Software Interest\n\nProduct: ${productName}\nI would like to be notified when this launches.`
    );
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${text}`, "_blank");
    setInterest((prev) => ({ ...prev, [productId]: true }));
  };

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">

      {/* Hero */}
      <section className="relative border-b border-gray-800 py-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(139,92,246,0.07),transparent)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-5">
            <Cpu className="w-4 h-4" />
            <span className={bn}>{t("HijiBusy Software", "হিজিবিজি সফটওয়্যার")}</span>
          </div>
          <h1 className={`text-4xl sm:text-5xl font-bold text-white mb-5 ${bn}`}>
            {t("AI-Native Software Tools", "AI-নেটিভ সফটওয়্যার টুলস")}
          </h1>
          <p className={`text-lg text-gray-400 max-w-2xl leading-relaxed mb-8 ${bn}`}>
            {t(
              "Proprietary software products for AI engineers, developers and digital businesses. Each product is validated by real demand before we build it — we launch one product at a time, done properly.",
              "AI ইঞ্জিনিয়ার, ডেভেলপার এবং ডিজিটাল ব্যবসার জন্য মালিকানা সফটওয়্যার পণ্য। প্রতিটি পণ্য তৈরির আগে প্রকৃত চাহিদা দ্বারা যাচাই করা হয় — আমরা একটি করে পণ্য লঞ্চ করি, সঠিকভাবে।"
            )}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
            {[
              { icon: Bot, label: t("AI-native architecture", "AI-নেটিভ আর্কিটেকচার") },
              { icon: Users, label: t("Demand-validated first", "চাহিদা-যাচাইকৃত প্রথমে") },
              { icon: Code2, label: t("API-first design", "API-ফার্স্ট ডিজাইন") },
            ].map((f) => (
              <div key={f.label} className="flex items-center gap-2.5 bg-gray-900 border border-gray-800 rounded-xl px-4 py-3">
                <f.icon className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <span className={`text-sm text-gray-300 ${bn}`}>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-3">
          <h2 className={`text-xl font-bold text-white ${bn}`}>
            {t("Product Pipeline", "পণ্য পাইপলাইন")}
          </h2>
          <span className={`text-xs px-2.5 py-1 rounded-full border font-medium text-amber-400 bg-amber-500/10 border-amber-500/20 ${bn}`}>
            {t("No products available yet", "এখনো কোনো পণ্য উপলব্ধ নেই")}
          </span>
        </div>

        <div className="space-y-6">
          {products.map((product) => {
            const Icon = product.icon;
            const sc = statusConfig[product.status as keyof typeof statusConfig];
            const iconColor = colorMap[product.color] || colorMap.blue;
            const done = interest[product.id];

            return (
              <div key={product.id} className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
                <div className="p-7">
                  {/* Header */}
                  <div className="flex flex-wrap items-start gap-3 mb-5">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${iconColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className={`font-bold text-white text-lg ${bn}`}>
                          {t(product.name, product.bengaliName)}
                        </h3>
                        <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${sc.color}`}>
                          {t(sc.label, sc.bengali)}
                        </span>
                      </div>
                      <p className={`text-sm text-gray-500 italic ${bn}`}>
                        {t(product.tagline, product.bengaliTagline)}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className={`text-gray-400 leading-relaxed mb-6 max-w-2xl ${bn}`}>
                    {t(product.description, product.bengaliDescription)}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Features */}
                    <div>
                      <p className={`text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 ${bn}`}>
                        {t("Planned features", "পরিকল্পিত বৈশিষ্ট্য")}
                      </p>
                      <ul className="space-y-2">
                        {(isBengali ? product.bengaliFeatures : product.features).map((f, i) => (
                          <li key={i} className={`text-sm text-gray-400 flex items-start gap-2 ${bn}`}>
                            <CheckCircle className="w-3.5 h-3.5 text-gray-600 flex-shrink-0 mt-0.5" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Meta */}
                    <div className="space-y-4">
                      <div>
                        <p className={`text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 ${bn}`}>
                          {t("Target users", "লক্ষ্য ব্যবহারকারী")}
                        </p>
                        <p className={`text-sm text-gray-400 ${bn}`}>
                          {t(product.audience, product.bengaliAudience)}
                        </p>
                      </div>
                      <div>
                        <p className={`text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 ${bn}`}>
                          {t("Indicative pricing", "আনুমানিক মূল্য")}
                        </p>
                        <p className={`text-sm text-gray-400 ${bn}`}>
                          {t(product.pricingNote, product.bengaliPricingNote)}
                        </p>
                      </div>

                      {/* CTA */}
                      {done ? (
                        <div className="flex items-center gap-2 text-emerald-400 text-sm">
                          <CheckCircle className="w-4 h-4" />
                          <span className={bn}>{t("Interest registered", "আগ্রহ নিবন্ধিত")}</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleInterest(product.id, product.name)}
                          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 text-sm font-medium text-gray-200 transition-all ${bn}`}
                        >
                          <MessageSquare className="w-4 h-4 text-emerald-400" />
                          {t("Notify me when this launches", "লঞ্চ হলে জানান")}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Architecture principles */}
      <section className="py-14 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-xl font-bold text-white mb-6 ${bn}`}>
            {t("How we build software", "আমরা কীভাবে সফটওয়্যার তৈরি করি")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: Zap,
                en: "Validate before building",
                bn: "তৈরির আগে যাচাই করুন",
                desc_en: "Every product starts with a demand validation phase. We do not build speculatively.",
                desc_bn: "প্রতিটি পণ্য একটি চাহিদা যাচাই পর্যায় দিয়ে শুরু হয়। আমরা অনুমানের ভিত্তিতে তৈরি করি না।",
              },
              {
                icon: Code2,
                en: "API-first",
                bn: "API-ফার্স্ট",
                desc_en: "Every product ships with a documented API so it integrates with automation workflows from day one.",
                desc_bn: "প্রতিটি পণ্য একটি ডকুমেন্টেড API সহ শিপ হয় যাতে এটি প্রথম দিন থেকে অটোমেশন ওয়ার্কফ্লোর সাথে ইন্টিগ্রেট করে।",
              },
              {
                icon: Bot,
                en: "AI-native",
                bn: "AI-নেটিভ",
                desc_en: "Products use LLMs, agents and automation as core infrastructure — not as bolted-on features.",
                desc_bn: "পণ্যগুলো LLM, এজেন্ট এবং অটোমেশনকে মূল অবকাঠামো হিসেবে ব্যবহার করে — সংযুক্ত বৈশিষ্ট্য হিসেবে নয়।",
              },
              {
                icon: Users,
                en: "One product at a time",
                bn: "একসময়ে একটি পণ্য",
                desc_en: "We launch one product properly rather than many products poorly. Quality over quantity.",
                desc_bn: "আমরা একটি পণ্য সঠিকভাবে লঞ্চ করি, অনেক পণ্য খারাপভাবে নয়। পরিমাণের চেয়ে মান।",
              },
              {
                icon: Activity,
                en: "Transparent roadmap",
                bn: "স্বচ্ছ রোডম্যাপ",
                desc_en: "Products are clearly labelled as concept, validation, development or available. No false \"coming soon\" timelines.",
                desc_bn: "পণ্যগুলো স্পষ্টভাবে কনসেপ্ট, যাচাই, উন্নয়ন বা উপলব্ধ হিসেবে লেবেল করা হয়। কোনো মিথ্যা 'শীঘ্রই আসছে' সময়সীমা নেই।",
              },
              {
                icon: Cpu,
                en: "Minimal operating cost",
                bn: "ন্যূনতম পরিচালন খরচ",
                desc_en: "Products are designed to run with minimal infrastructure — serverless, usage-based pricing, low fixed costs.",
                desc_bn: "পণ্যগুলো ন্যূনতম অবকাঠামো সহ চালানোর জন্য ডিজাইন করা — সার্ভারলেস, ব্যবহার-ভিত্তিক মূল্য, কম স্থির খরচ।",
              },
            ].map((item) => (
              <div key={item.en} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-3">
                  <item.icon className="w-4 h-4 text-purple-400" />
                </div>
                <h3 className={`font-semibold text-white text-sm mb-2 ${bn}`}>
                  {t(item.en, item.bn)}
                </h3>
                <p className={`text-sm text-gray-500 leading-relaxed ${bn}`}>
                  {t(item.desc_en, item.desc_bn)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className={`text-2xl font-bold text-white mb-4 ${bn}`}>
            {t("Have a problem worth solving?", "সমাধানযোগ্য কোনো সমস্যা আছে?")}
          </h2>
          <p className={`text-gray-400 max-w-lg mx-auto mb-8 ${bn}`}>
            {t(
              "If you are an AI engineer or developer with a workflow problem that a small focused tool could solve, we want to hear about it.",
              "আপনি যদি একজন AI ইঞ্জিনিয়ার বা ডেভেলপার হন যার একটি ওয়ার্কফ্লো সমস্যা আছে যা একটি ছোট কেন্দ্রীভূত টুল সমাধান করতে পারে, আমরা এটি শুনতে চাই।"
            )}
          </p>
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm transition-all ${bn}`}
          >
            <MessageSquare className="w-4 h-4" />
            {t("Share your problem via WhatsApp", "WhatsApp-এ আপনার সমস্যা শেয়ার করুন")}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
