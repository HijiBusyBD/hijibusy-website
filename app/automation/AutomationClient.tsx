"use client";

import React from "react";
import Link from "next/link";
import { automationProducts, siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import {
  Workflow, Bot, Package, Download, MessageSquare, Shield, FileText, Zap, ArrowRight,
} from "lucide-react";

const categories = [
  "All",
  "Business Automation",
  "AI Agent Templates",
  "MCP & Integration",
];

export default function AutomationClient() {
  const { t, isBengali } = useLanguage();
  const bn = isBengali ? "font-bengali" : "";

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      {/* Hero */}
      <section className="relative border-b border-gray-800 py-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(249,115,22,0.08),transparent)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium mb-5">
            <Workflow className="w-4 h-4" />
            <span className={bn}>{t("Automation Lab", "অটোমেশন ল্যাব")}</span>
          </div>
          <h1 className={`text-4xl sm:text-5xl font-bold text-white mb-5 ${bn}`}>
            {t(
              "Production AI Automation Products",
              "প্রোডাকশন AI অটোমেশন পণ্য"
            )}
          </h1>
          <p className={`text-lg text-gray-400 max-w-2xl leading-relaxed mb-8 ${bn}`}>
            {t(
              "Workflow packs, agent templates, MCP server kits, and integration blueprints. Built, tested, documented. Download, adapt, deploy to your environment.",
              "ওয়ার্কফ্লো প্যাক, এজেন্ট টেমপ্লেট, MCP সার্ভার কিট এবং ইন্টিগ্রেশন ব্লুপ্রিন্ট। তৈরি, পরীক্ষিত, ডকুমেন্টেড। ডাউনলোড, অভিযোজন, আপনার পরিবেশে ডেপ্লয় করুন।"
            )}
          </p>

          {/* Features grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: FileText, label: t("Full documentation", "সম্পূর্ণ ডকুমেন্টেশন") },
              { icon: Zap, label: t("Designed for production", "প্রোডাকশনের জন্য ডিজাইন") },
              { icon: Shield, label: t("License included", "লাইসেন্স অন্তর্ভুক্ত") },
              { icon: Download, label: t("Secure digital delivery", "নিরাপদ ডিজিটাল ডেলিভারি") },
            ].map((f) => (
              <div key={f.label} className="flex items-center gap-2.5 bg-gray-900 border border-gray-800 rounded-xl px-4 py-3">
                <f.icon className="w-4 h-4 text-orange-400 flex-shrink-0" />
                <span className={`text-sm text-gray-300 ${bn}`}>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured product — Starter Kit */}
        <div className="mb-10">
          <h2 className={`text-xl font-bold text-white mb-5 ${bn}`}>
            {t("Featured Product", "বৈশিষ্ট্যযুক্ত পণ্য")}
          </h2>
          <div className="bg-gradient-to-b from-orange-950/30 to-gray-900 border border-orange-500/25 rounded-2xl p-7">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`text-xs font-medium text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded-full border border-orange-500/20 ${bn}`}>
                {t("n8n Workflow Pack", "n8n ওয়ার্কফ্লো প্যাক")}
              </span>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20 ${bn}`}>
                {t("In Development — Join Waitlist", "তৈরি হচ্ছে — ওয়েটলিস্টে যোগ দিন")}
              </span>
            </div>
            <h3 className={`text-xl font-bold text-white mb-3 ${bn}`}>
              {t("HijiBusy AI Automation Starter Kit", "হিজিবিজি AI অটোমেশন স্টার্টার কিট")}
            </h3>
            <p className={`text-gray-400 leading-relaxed mb-5 max-w-2xl ${bn}`}>
              {t(
                "A practical collection of tested n8n automation workflows — AI email triage, research automation and document extraction. Independently installable with full documentation.",
                "পরীক্ষিত n8n অটোমেশন ওয়ার্কফ্লোর একটি ব্যবহারিক সংগ্রহ — AI ইমেইল ট্রিয়াজ, রিসার্চ অটোমেশন এবং ডকুমেন্ট এক্সট্রাকশন। সম্পূর্ণ ডকুমেন্টেশন সহ স্বাধীনভাবে ইনস্টলযোগ্য।"
              )}
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["n8n", "OpenAI", "Gmail / IMAP", "Webhook"].map((tech) => (
                <span key={tech} className="text-xs text-gray-400 bg-gray-800 px-2.5 py-1 rounded-lg border border-gray-700">
                  {tech}
                </span>
              ))}
            </div>
            <Link
              href="/automation/starter-kit"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm transition-all ${bn}`}
            >
              <span>{t("View product & join waitlist", "পণ্য দেখুন ও ওয়েটলিস্টে যোগ দিন")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className={`text-xl font-bold text-white ${bn}`}>
            {t("More Products", "আরও পণ্য")}
          </h2>
          <span className={`text-sm text-amber-400 bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20 ${bn}`}>
            {t("Coming soon", "শীঘ্রই আসছে")}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {automationProducts.slice(1).map((prod) => (
            <div
              key={prod.id}
              className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden card-hover"
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className={`text-xs font-medium text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded-full border border-orange-500/20 ${bn}`}>
                    {t(prod.category, prod.bengaliCategory)}
                  </span>
                  <span className="text-xs text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    {t("Planned", "পরিকল্পিত")}
                  </span>
                </div>

                <h3 className={`text-lg font-bold text-white mb-3 ${bn}`}>
                  {t(prod.title, prod.bengaliTitle)}
                </h3>
                <p className={`text-sm text-gray-400 leading-relaxed mb-5 ${bn}`}>
                  {t(prod.description, prod.bengaliDescription)}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {prod.techStack.map((tech) => (
                    <span key={tech} className="text-xs text-gray-400 bg-gray-800 px-2.5 py-1 rounded-lg border border-gray-700">
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="space-y-2">
                  {(isBengali ? prod.bengaliFeatures : prod.features).map((f, i) => (
                    <li key={i} className={`text-sm text-gray-400 flex items-start gap-2 ${bn}`}>
                      <span className="text-orange-500 mt-0.5 flex-shrink-0">▸</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-gray-800 px-6 py-4 bg-gray-900/60 flex items-center justify-between">
                <span className={`text-sm text-gray-500 ${bn}`}>
                  {t(prod.priceNote, prod.bengaliPriceNote)}
                </span>
                <a
                  href={siteConfig.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors ${bn}`}
                >
                  <MessageSquare className="w-4 h-4" />
                  {t("Notify me", "আমাকে জানান")}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Planned categories */}
        <div className="mt-14">
          <h2 className={`text-xl font-bold text-white mb-6 ${bn}`}>
            {t("Planned Product Categories", "পরিকল্পিত পণ্য বিভাগ")}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {[
              t("n8n Workflow Packs", "n8n ওয়ার্কফ্লো প্যাক"),
              t("AI Agent Templates", "AI এজেন্ট টেমপ্লেট"),
              t("LangGraph Starter Kits", "LangGraph স্টার্টার কিট"),
              t("MCP Server Templates", "MCP সার্ভার টেমপ্লেট"),
              t("Business Automation Kits", "বিজনেস অটোমেশন কিট"),
              t("AI Customer Support Systems", "AI কাস্টমার সাপোর্ট সিস্টেম"),
              t("Document Processing Workflows", "ডকুমেন্ট প্রসেসিং ওয়ার্কফ্লো"),
              t("Multi-Agent Blueprints", "মাল্টি-এজেন্ট ব্লুপ্রিন্ট"),
              t("AI Research Automation", "AI রিসার্চ অটোমেশন"),
              t("Strands Agents Examples", "Strands Agents উদাহরণ"),
              t("OpenAI Agents SDK Resources", "OpenAI Agents SDK রিসোর্স"),
              t("Self-Hosted AI Workflows", "সেলফ-হোস্টেড AI ওয়ার্কফ্লো"),
            ].map((cat) => (
              <div
                key={cat}
                className={`bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-sm text-gray-400 ${bn}`}
              >
                {cat}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
