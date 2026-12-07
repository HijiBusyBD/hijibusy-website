"use client";

import React from "react";
import { digitalProducts, siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { Package, FileText, Download, MessageSquare, ArrowRight } from "lucide-react";

export default function DigitalProductsClient() {
  const { t, isBengali } = useLanguage();
  const bn = isBengali ? "font-bengali" : "";

  const categories = [
    { label: t("Technical Guides", "টেকনিক্যাল গাইড"), desc: t("Architecture guides, field manuals, and decision frameworks.", "আর্কিটেকচার গাইড, ফিল্ড ম্যানুয়াল এবং সিদ্ধান্ত ফ্রেমওয়ার্ক।") },
    { label: t("Prompt Libraries", "প্রম্পট লাইব্রেরি"), desc: t("Tested prompt templates for real engineering tasks.", "বাস্তব ইঞ্জিনিয়ারিং টাস্কের জন্য পরীক্ষিত প্রম্পট টেমপ্লেট।") },
    { label: t("Developer Toolkits", "ডেভেলপার টুলকিট"), desc: t("Code templates, project starters, and automation blueprints.", "কোড টেমপ্লেট, প্রজেক্ট স্টার্টার এবং অটোমেশন ব্লুপ্রিন্ট।") },
    { label: t("AI Engineering Guides", "AI ইঞ্জিনিয়ারিং গাইড"), desc: t("Deep technical guides on specific AI engineering topics.", "নির্দিষ্ট AI ইঞ্জিনিয়ারিং বিষয়ের গভীর টেকনিক্যাল গাইড।") },
  ];

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      {/* Hero */}
      <section className="border-b border-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-5">
            <Package className="w-4 h-4" />
            <span className={bn}>{t("Digital Foundry", "ডিজিটাল ফাউন্ড্রি")}</span>
          </div>
          <h1 className={`text-4xl sm:text-5xl font-bold text-white mb-5 ${bn}`}>
            {t("Digital Products", "ডিজিটাল পণ্য")}
          </h1>
          <p className={`text-lg text-gray-400 max-w-2xl leading-relaxed ${bn}`}>
            {t(
              "Reusable intellectual property for AI engineers and developers. Technical e-books, guides, prompt libraries, architecture blueprints, and developer toolkits.",
              "AI ইঞ্জিনিয়ার ও ডেভেলপারদের জন্য পুনর্ব্যবহারযোগ্য বুদ্ধিবৃত্তিক সম্পদ। টেকনিক্যাল ই-বুক, গাইড, প্রম্পট লাইব্রেরি, আর্কিটেকচার ব্লুপ্রিন্ট এবং ডেভেলপার টুলকিট।"
            )}
          </p>
        </div>
      </section>

      {/* Category overview */}
      <section className="py-14 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-xl font-bold text-white mb-6 ${bn}`}>
            {t("Product Categories", "পণ্য বিভাগ")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <div key={cat.label} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-3">
                  <FileText className="w-4 h-4 text-emerald-400" />
                </div>
                <h3 className={`font-semibold text-white text-sm mb-1.5 ${bn}`}>{cat.label}</h3>
                <p className={`text-xs text-gray-400 leading-relaxed ${bn}`}>{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className={`text-xl font-bold text-white ${bn}`}>
            {t("Products — Preview", "পণ্যসমূহ — প্রিভিউ")}
          </h2>
          <span className={`text-sm text-amber-400 bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20 ${bn}`}>
            {t("Launching soon", "শীঘ্রই চালু হচ্ছে")}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {digitalProducts.map((prod) => (
            <div
              key={prod.id}
              className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden card-hover flex flex-col"
            >
              {/* Cover placeholder */}
              <div className="h-28 bg-gradient-to-br from-emerald-900/30 to-blue-900/30 border-b border-gray-800 flex items-center justify-center">
                <FileText className="w-10 h-10 text-gray-700" />
              </div>

              <div className="p-5 flex flex-col flex-grow">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 ${bn}`}>
                    {t(prod.category, prod.bengaliCategory)}
                  </span>
                  <span className="text-xs text-gray-500">{prod.format}</span>
                </div>

                <h3 className={`text-base font-bold text-white mb-2 leading-snug ${bn}`}>
                  {t(prod.title, prod.bengaliTitle)}
                </h3>
                <p className={`text-sm text-gray-400 leading-relaxed mb-4 flex-grow ${bn}`}>
                  {t(prod.description, prod.bengaliDescription)}
                </p>

                <div className="mb-4">
                  <p className={`text-xs font-medium text-gray-500 mb-2 ${bn}`}>
                    {t("Audience", "লক্ষ্য পাঠক")}
                  </p>
                  <p className={`text-xs text-gray-400 ${bn}`}>
                    {t(prod.audience, prod.bengaliAudience)}
                  </p>
                </div>

                <ul className="space-y-1.5 mb-5">
                  {(isBengali ? prod.bengaliHighlights : prod.highlights).map((h, i) => (
                    <li key={i} className={`text-xs text-gray-400 flex items-start gap-2 ${bn}`}>
                      <span className="text-emerald-500 mt-0.5 flex-shrink-0">▸</span>
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-800">
                  <span className={`text-sm font-semibold text-amber-400 ${bn}`}>
                    {t("Coming Soon", "শীঘ্রই আসছে")}
                  </span>
                  <a
                    href={siteConfig.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors ${bn}`}
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    {t("Notify me", "আমাকে জানান")}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Planned categories */}
        <div className="mt-14 p-8 bg-gray-900 border border-gray-800 rounded-2xl">
          <h3 className={`text-lg font-bold text-white mb-5 ${bn}`}>
            {t("More products coming", "আরও পণ্য আসছে")}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              t("Cloud Architecture Templates", "ক্লাউড আর্কিটেকচার টেমপ্লেট"),
              t("DevOps Playbooks", "DevOps প্লেবুক"),
              t("AI Context Templates", "AI কনটেক্সট টেমপ্লেট"),
              t("Business Productivity Kits", "বিজনেস প্রোডাক্টিভিটি কিট"),
              t("AI Security Checklists", "AI সিকিউরিটি চেকলিস্ট"),
              t("Programming Resources", "প্রোগ্রামিং রিসোর্স"),
              t("Technical Project Kits", "টেকনিক্যাল প্রজেক্ট কিট"),
              t("Research Documentation", "রিসার্চ ডকুমেন্টেশন"),
              t("LLMOps Runbooks", "LLMOps রানবুক"),
            ].map((item) => (
              <div key={item} className={`text-sm text-gray-400 flex items-center gap-2 ${bn}`}>
                <span className="text-gray-600">▸</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
