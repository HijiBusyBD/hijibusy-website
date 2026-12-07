"use client";

import React from "react";
import Link from "next/link";
import { professionalPrograms, siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { Clock, MessageSquare, GraduationCap, ChevronRight, ArrowLeft } from "lucide-react";

export default function ProgramsClient() {
  const { t, isBengali } = useLanguage();
  const bn = isBengali ? "font-bengali" : "";

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      {/* Header */}
      <section className="border-b border-gray-800 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/academy"
            className={`inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-blue-400 mb-6 transition-colors ${bn}`}
          >
            <ArrowLeft className="w-4 h-4" />
            {t("Back to Academy", "একাডেমিতে ফিরুন")}
          </Link>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-medium mb-5">
            <GraduationCap className="w-4 h-4" />
            <span className={bn}>{t("Professional Programs", "প্রফেশনাল প্রোগ্রাম")}</span>
          </div>
          <h1 className={`text-4xl sm:text-5xl font-bold text-white mb-5 ${bn}`}>
            {t("Advanced Learning Programs", "উন্নত লার্নিং প্রোগ্রাম")}
          </h1>
          <p className={`text-lg text-gray-400 max-w-2xl leading-relaxed ${bn}`}>
            {t(
              "Structured multi-month programs for engineers who want to go deep. Each program includes a full curriculum, practical labs, real projects, and a capstone.",
              "গভীরে যেতে চান এমন ইঞ্জিনিয়ারদের জন্য কাঠামোবদ্ধ বহু-মাসের প্রোগ্রাম। প্রতিটি প্রোগ্রামে সম্পূর্ণ পাঠ্যক্রম, ব্যবহারিক ল্যাব, বাস্তব প্রজেক্ট এবং একটি ক্যাপস্টোন রয়েছে।"
            )}
          </p>
          <p className={`text-sm text-amber-400 mt-4 bg-amber-500/10 inline-block px-3 py-1.5 rounded-lg border border-amber-500/20 ${bn}`}>
            {t(
              "All programs are upcoming. Certificates issued by HijiBusy are certificates of course completion.",
              "সব প্রোগ্রাম শীঘ্রই আসছে। হিজিবিজি কর্তৃক ইস্যু করা সার্টিফিকেট কোর্স সম্পন্নের সনদ।"
            )}
          </p>
        </div>
      </section>

      {/* Programs */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-10">
          {professionalPrograms.map((prog, idx) => (
            <div
              key={prog.id}
              className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden"
            >
              <div className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="text-xs font-bold text-gray-500 bg-gray-800 px-2.5 py-1 rounded">
                        {t("Program", "প্রোগ্রাম")} {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className={`text-xs font-medium text-violet-400 bg-violet-500/10 px-2.5 py-1 rounded-full border border-violet-500/20 ${bn}`}>
                        {t(prog.level, prog.bengaliLevel)}
                      </span>
                      <span className={`text-xs text-gray-500 flex items-center gap-1 ${bn}`}>
                        <Clock className="w-3.5 h-3.5" />
                        {t(prog.duration, prog.bengaliDuration)}
                      </span>
                      <span className={`text-xs text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 ${bn}`}>
                        {t("Coming Soon", "শীঘ্রই আসছে")}
                      </span>
                    </div>
                    <h2 className={`text-2xl font-bold text-white mb-3 ${bn}`}>
                      {t(prog.title, prog.bengaliTitle)}
                    </h2>
                    <p className={`text-gray-400 leading-relaxed mb-6 max-w-2xl ${bn}`}>
                      {t(prog.description, prog.bengaliDescription)}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className={`text-sm font-semibold text-gray-200 mb-3 ${bn}`}>
                          {t("Program Modules", "প্রোগ্রাম মডিউল")}
                        </h3>
                        <ul className="space-y-2">
                          {(isBengali ? prog.bengaliModules : prog.modules).map((m, i) => (
                            <li key={i} className={`text-sm text-gray-400 flex items-start gap-2 ${bn}`}>
                              <span className="text-blue-500 mt-1 flex-shrink-0 text-xs">▸</span>
                              {m}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-gray-950 rounded-xl p-5 border border-gray-800">
                        <h3 className={`text-sm font-semibold text-gray-200 mb-3 ${bn}`}>
                          {t("Capstone Project", "ক্যাপস্টোন প্রজেক্ট")}
                        </h3>
                        <p className={`text-sm text-gray-300 leading-relaxed ${bn}`}>
                          {t(prog.capstone, prog.bengaliCapstone)}
                        </p>
                        <div className="mt-4 pt-4 border-t border-gray-800">
                          <p className={`text-xs text-gray-500 ${bn}`}>
                            {t(
                              "Portfolio deliverable · Completion criteria included",
                              "পোর্টফোলিও ডেলিভারেবল · সম্পন্নের মানদণ্ড অন্তর্ভুক্ত"
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-t border-gray-800 px-8 py-4 bg-gray-900/50 flex items-center justify-between">
                <p className={`text-xs text-gray-500 ${bn}`}>
                  {t("Notify me when available", "উপলব্ধ হলে আমাকে জানান")}
                </p>
                <a
                  href={siteConfig.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors ${bn}`}
                >
                  <MessageSquare className="w-4 h-4" />
                  {t("Express Interest on WhatsApp", "WhatsApp-এ আগ্রহ জানান")}
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
