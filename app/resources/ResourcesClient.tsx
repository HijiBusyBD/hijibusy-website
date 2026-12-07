"use client";

import React from "react";
import { siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { BookOpen, Rss, MessageSquare, ArrowRight } from "lucide-react";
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-5">
            <Rss className="w-4 h-4" />
            <span className={bn}>{t("Knowledge Hub", "নলেজ হাব")}</span>
          </div>
          <h1 className={`text-4xl sm:text-5xl font-bold text-white mb-5 ${bn}`}>
            {t("Resources", "রিসোর্স")}
          </h1>
          <p className={`text-lg text-gray-400 max-w-2xl leading-relaxed ${bn}`}>
            {t(
              "Technical articles, tutorials, guides, and in-depth content on AI engineering, automation, and emerging technology. English and Bengali.",
              "AI ইঞ্জিনিয়ারিং, অটোমেশন এবং উদীয়মান প্রযুক্তির উপর টেকনিক্যাল নিবন্ধ, টিউটোরিয়াল, গাইড এবং গভীর কন্টেন্ট। ইংরেজি ও বাংলায়।"
            )}
          </p>
        </div>
      </section>

      {/* Coming soon state */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-10">
          <BookOpen className="w-12 h-12 text-gray-700 mx-auto mb-5" />
          <h2 className={`text-2xl font-bold text-white mb-4 ${bn}`}>
            {t("Content launching soon", "কন্টেন্ট শীঘ্রই চালু হচ্ছে")}
          </h2>
          <p className={`text-gray-400 max-w-lg mx-auto mb-8 leading-relaxed ${bn}`}>
            {t(
              "The Resources section is under active development. We are building a content library with deep technical articles connecting theory to production AI engineering practice.",
              "রিসোর্স বিভাগ সক্রিয়ভাবে তৈরি হচ্ছে। আমরা একটি কন্টেন্ট লাইব্রেরি তৈরি করছি যা তত্ত্ব থেকে প্রোডাকশন AI ইঞ্জিনিয়ারিং অনুশীলনে সংযুক্ত করে।"
            )}
          </p>

          <div className="text-left mb-8">
            <p className={`text-sm font-semibold text-gray-300 mb-4 text-center ${bn}`}>
              {t("Topics we will cover", "যে বিষয়গুলো আমরা কভার করব")}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {topicAreas.map((topic) => (
                <div key={topic} className="text-sm text-gray-400 flex items-center gap-2">
                  <span className="text-blue-500">▸</span>
                  {topic}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/academy"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all ${bn}`}
            >
              <span>{t("Explore Academy", "একাডেমি দেখুন")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 font-semibold text-sm transition-all border border-gray-700 ${bn}`}
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>{t("Stay updated via WhatsApp", "WhatsApp-এ আপডেট পান")}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
