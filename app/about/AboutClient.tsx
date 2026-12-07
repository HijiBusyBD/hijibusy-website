"use client";

import React from "react";
import Link from "next/link";
import { siteConfig, whyHijiBusy } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { Layers, Rocket, Zap, Globe, ArrowRight, MessageSquare } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers, Rocket, Zap, Globe,
};

export default function AboutClient() {
  const { t, isBengali } = useLanguage();
  const bn = isBengali ? "font-bengali" : "";

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      {/* Hero */}
      <section className="border-b border-gray-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className={`text-4xl sm:text-5xl font-bold text-white mb-5 ${bn}`}>
            {t("About HijiBusy", "হিজিবিজি সম্পর্কে")}
          </h1>
          <p className={`text-lg text-gray-400 leading-relaxed mb-6 ${bn}`}>
            {t(
              "HijiBusy is an AI-native digital product and technology education company — built to help individuals, developers, professionals, and businesses master practical AI engineering, intelligent automation, and advanced technical education.",
              "হিজিবিজি একটি AI-নেটিভ ডিজিটাল পণ্য ও প্রযুক্তি শিক্ষা প্রতিষ্ঠান — ব্যক্তি, ডেভেলপার, পেশাদার এবং ব্যবসা প্রতিষ্ঠানকে ব্যবহারিক AI ইঞ্জিনিয়ারিং, বুদ্ধিমান অটোমেশন এবং উন্নত প্রযুক্তি শিক্ষায় দক্ষ করতে নির্মিত।"
            )}
          </p>
          <p className={`text-gray-400 leading-relaxed ${bn}`}>
            {t(
              "Founded in Bangladesh and built for a global audience. We create courses, automation products, digital tools, and technical resources — entirely online, designed for people serious about building real AI systems.",
              "বাংলাদেশে প্রতিষ্ঠিত এবং বৈশ্বিক দর্শকের জন্য নির্মিত। আমরা কোর্স, অটোমেশন পণ্য, ডিজিটাল টুলস এবং টেকনিক্যাল রিসোর্স তৈরি করি — সম্পূর্ণ অনলাইনে, বাস্তব AI সিস্টেম তৈরিতে গুরুত্ব দেওয়া মানুষদের জন্য ডিজাইন করা।"
            )}
          </p>
        </div>
      </section>

      {/* Mission & Philosophy */}
      <section className="py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-2xl font-bold text-white mb-6 ${bn}`}>
          {t("Philosophy", "দর্শন")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { en: "Learn by building.", bn: "তৈরি করে শিখুন।" },
            { en: "Build practical solutions.", bn: "ব্যবহারিক সমাধান তৈরি করুন।" },
            { en: "Automate intelligently.", bn: "বুদ্ধিমানের সাথে স্বয়ংক্রিয় করুন।" },
            { en: "Create reusable digital assets.", bn: "পুনর্ব্যবহারযোগ্য ডিজিটাল সম্পদ তৈরি করুন।" },
            { en: "Make advanced technology accessible.", bn: "উন্নত প্রযুক্তি সবার কাছে পৌঁছে দিন।" },
            { en: "Build once and sell repeatedly.", bn: "একবার তৈরি করুন, বারবার বিক্রি করুন।" },
          ].map((item) => (
            <div
              key={item.en}
              className="bg-gray-900 border border-gray-800 rounded-xl px-5 py-4 flex items-center gap-3"
            >
              <span className="text-blue-500 flex-shrink-0">▸</span>
              <span className={`text-gray-200 font-medium ${bn}`}>
                {t(item.en, item.bn)}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Five divisions */}
      <section className="py-14 border-y border-gray-800 bg-gray-900/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-2xl font-bold text-white mb-6 ${bn}`}>
            {t("Five Business Divisions", "পাঁচটি ব্যবসায়িক বিভাগ")}
          </h2>
          <div className="space-y-4">
            {[
              {
                name: "HijiBusy Academy",
                en: "AI engineering education — 8 specializations, professional programs, and 78+ courses covering the full AI engineering stack.",
                bn: "AI ইঞ্জিনিয়ারিং শিক্ষা — ৮টি স্পেশালাইজেশন, প্রফেশনাল প্রোগ্রাম এবং ৭৮+ কোর্স সম্পূর্ণ AI ইঞ্জিনিয়ারিং স্ট্যাক কভার করে।",
                href: "/academy",
              },
              {
                name: "Automation Lab",
                en: "A digital marketplace for practical AI automation products — n8n workflows, agent templates, MCP servers, and business automation kits.",
                bn: "ব্যবহারিক AI অটোমেশন পণ্যের একটি ডিজিটাল মার্কেটপ্লেস — n8n ওয়ার্কফ্লো, এজেন্ট টেমপ্লেট, MCP সার্ভার এবং বিজনেস অটোমেশন কিট।",
                href: "/automation",
              },
              {
                name: "Digital Foundry",
                en: "Reusable intellectual property — technical e-books, AI engineering guides, developer toolkits, and architecture blueprints.",
                bn: "পুনর্ব্যবহারযোগ্য বুদ্ধিবৃত্তিক সম্পদ — টেকনিক্যাল ই-বুক, AI ইঞ্জিনিয়ারিং গাইড, ডেভেলপার টুলকিট এবং আর্কিটেকচার ব্লুপ্রিন্ট।",
                href: "/digital-products",
              },
              {
                name: "Micro-SaaS (Future)",
                en: "Proprietary subscription software — AI research tools, document intelligence, workflow monitoring, and developer productivity (planned).",
                bn: "মালিকানাধীন সাবস্ক্রিপশন সফটওয়্যার — AI রিসার্চ টুলস, ডকুমেন্ট ইন্টেলিজেন্স, ওয়ার্কফ্লো মনিটরিং (পরিকল্পিত)।",
                href: "#",
              },
              {
                name: "Media & Knowledge Hub",
                en: "Technical content — AI news, engineering tutorials, automation guides, and developer resources. English and Bengali.",
                bn: "টেকনিক্যাল কন্টেন্ট — AI নিউজ, ইঞ্জিনিয়ারিং টিউটোরিয়াল, অটোমেশন গাইড এবং ডেভেলপার রিসোর্স। ইংরেজি ও বাংলায়।",
                href: "/resources",
              },
            ].map((div) => (
              <div key={div.name} className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-start gap-4">
                <span className="text-blue-400 mt-1 flex-shrink-0">▸</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-white text-sm mb-1">{div.name}</h3>
                  <p className={`text-sm text-gray-400 leading-relaxed ${bn}`}>
                    {t(div.en, div.bn)}
                  </p>
                </div>
                {div.href !== "#" && (
                  <Link
                    href={div.href}
                    className="flex-shrink-0 text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
                  >
                    {t("Visit", "দেখুন")} <ArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why HijiBusy */}
      <section className="py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-2xl font-bold text-white mb-6 ${bn}`}>
          {t("Why HijiBusy", "কেন হিজিবিজি")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {whyHijiBusy.map((item) => {
            const Icon = iconMap[item.icon] || Zap;
            return (
              <div key={item.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-blue-400" />
                  </div>
                  <h3 className={`font-semibold text-white text-sm ${bn}`}>
                    {t(item.title, item.bengaliTitle)}
                  </h3>
                </div>
                <p className={`text-sm text-gray-400 leading-relaxed ${bn}`}>
                  {t(item.description, item.bengaliDescription)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-gray-800 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-2xl font-bold text-white mb-5 ${bn}`}>
            {t("Contact", "যোগাযোগ")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Email</p>
              <a href={`mailto:${siteConfig.email}`} className="text-blue-400 hover:text-blue-300 text-sm">
                {siteConfig.email}
              </a>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">WhatsApp</p>
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 text-sm ${bn}`}
              >
                <MessageSquare className="w-4 h-4" />
                {t("Chat on WhatsApp", "WhatsApp-এ কথা বলুন")}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
