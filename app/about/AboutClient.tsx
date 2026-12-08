"use client";

import React from "react";
import Link from "next/link";
import { siteConfig, whyHijiBusy } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { Layers, Rocket, Zap, Globe, ArrowRight, MessageSquare, Award, Cloud, Bot } from "lucide-react";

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
          <p className={`text-lg text-gray-400 leading-relaxed mb-5 ${bn}`}>
            {t(
              "HijiBusy is a practical AI engineering education and digital products company. We build courses, automation tools, technical guides and developer resources — entirely online, designed for engineers and developers who want to build real AI systems.",
              "হিজিবিজি একটি ব্যবহারিক AI ইঞ্জিনিয়ারিং শিক্ষা ও ডিজিটাল পণ্য প্রতিষ্ঠান। আমরা কোর্স, অটোমেশন টুলস, টেকনিক্যাল গাইড এবং ডেভেলপার রিসোর্স তৈরি করি — সম্পূর্ণ অনলাইনে, বাস্তব AI সিস্টেম তৈরি করতে চান এমন ইঞ্জিনিয়ার ও ডেভেলপারদের জন্য।"
            )}
          </p>
          <p className={`text-gray-400 leading-relaxed ${bn}`}>
            {t(
              "Founded in Bangladesh, built for a global audience. Our mission is to make advanced AI engineering knowledge, developer tools and intelligent automation genuinely accessible.",
              "বাংলাদেশে প্রতিষ্ঠিত, বৈশ্বিক দর্শকের জন্য তৈরি। আমাদের লক্ষ্য: উন্নত AI ইঞ্জিনিয়ারিং জ্ঞান, ডেভেলপার টুলস এবং বুদ্ধিমান অটোমেশন সত্যিকার অর্থে সহজলভ্য করা।"
            )}
          </p>
        </div>
      </section>

      {/* Founder */}
      <section className="py-16 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-2xl font-bold text-white mb-8 ${bn}`}>
            {t("Founder", "প্রতিষ্ঠাতা")}
          </h2>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
            <div className="flex flex-col sm:flex-row sm:items-start gap-6">
              {/* Avatar placeholder */}
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-orange-500 flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-0.5">
                  Md Mahamudur Rahman
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  Professionally known as{" "}
                  <span className="text-blue-400 font-medium">Sohag Mahamud</span>
                  {" "}· Founder, HijiBusy
                </p>

                <p className={`text-gray-300 leading-relaxed mb-5 ${bn}`}>
                  {t(
                    "Sohag Mahamud is an AI, Cloud and DevOps engineer with 15+ years of experience across AI/ML, enterprise systems, cloud infrastructure, telecom and technology innovation. He is an AWS Community Builder and a two-time AWS Certified professional, with practical experience in agentic AI, LLM applications, RAG, automation, cloud-native architecture and DevOps.",
                    "সোহাগ মাহামুদ একজন AI, Cloud ও DevOps ইঞ্জিনিয়ার, যার AI/ML, এন্টারপ্রাইজ সিস্টেম, ক্লাউড ইনফ্রাস্ট্রাকচার, টেলিকম এবং প্রযুক্তি উদ্ভাবনে ১৫+ বছরের অভিজ্ঞতা রয়েছে। তিনি একজন AWS Community Builder এবং দুইবার AWS Certified প্রফেশনাল, agentic AI, LLM অ্যাপ্লিকেশন, RAG, অটোমেশন, ক্লাউড-নেটিভ আর্কিটেকচার এবং DevOps-এ ব্যবহারিক অভিজ্ঞতা সহ।"
                  )}
                </p>

                <p className={`text-gray-400 leading-relaxed mb-6 ${bn}`}>
                  {t(
                    "He founded HijiBusy to make practical AI engineering knowledge, developer tools and intelligent automation accessible to a global community of builders.",
                    "তিনি হিজিবিজি প্রতিষ্ঠা করেছেন বিশ্বব্যাপী নির্মাতাদের সম্প্রদায়ের কাছে ব্যবহারিক AI ইঞ্জিনিয়ারিং জ্ঞান, ডেভেলপার টুলস এবং বুদ্ধিমান অটোমেশন সহজলভ্য করতে।"
                  )}
                </p>

                {/* Credential badges */}
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-medium">
                    <Award className="w-3.5 h-3.5" />
                    AWS Community Builder
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium">
                    <Cloud className="w-3.5 h-3.5" />
                    AWS Certified × 2
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium">
                    <Bot className="w-3.5 h-3.5" />
                    15+ Years Engineering
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-14 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-2xl font-bold text-white mb-6 ${bn}`}>
            {t("Philosophy", "দর্শন")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { en: "Learn by building.", bn: "তৈরি করে শিখুন।" },
              { en: "Build practical solutions.", bn: "ব্যবহারিক সমাধান তৈরি করুন।" },
              { en: "Automate intelligently.", bn: "বুদ্ধিমানের সাথে স্বয়ংক্রিয় করুন।" },
              { en: "Create reusable digital assets.", bn: "পুনর্ব্যবহারযোগ্য ডিজিটাল সম্পদ তৈরি করুন।" },
              { en: "Make advanced technology accessible.", bn: "উন্নত প্রযুক্তি সবার কাছে পৌঁছে দিন।" },
              { en: "Build once, deliver repeatedly.", bn: "একবার তৈরি করুন, বারবার পৌঁছে দিন।" },
            ].map((item) => (
              <div
                key={item.en}
                className="bg-gray-900 border border-gray-800 rounded-xl px-5 py-4 flex items-center gap-3"
              >
                <span className="text-orange-500 flex-shrink-0">▸</span>
                <span className={`text-gray-200 font-medium text-sm ${bn}`}>
                  {t(item.en, item.bn)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section className="py-14 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-2xl font-bold text-white mb-6 ${bn}`}>
            {t("What We Build", "আমরা যা তৈরি করি")}
          </h2>
          <div className="space-y-3">
            {[
              {
                name: "Automation Lab",
                en: "AI workflow products, agent templates, MCP server kits and integration blueprints — downloadable, independently installable digital products.",
                bn: "AI ওয়ার্কফ্লো পণ্য, এজেন্ট টেমপ্লেট, MCP সার্ভার কিট এবং ইন্টিগ্রেশন ব্লুপ্রিন্ট — ডাউনলোডযোগ্য, স্বাধীনভাবে ইনস্টলযোগ্য ডিজিটাল পণ্য।",
                href: "/automation",
                badge: "Active",
                badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
              },
              {
                name: "Academy",
                en: "Self-paced professional AI engineering programs — agentic AI, automation, RAG, LLM engineering and AI infrastructure.",
                bn: "সেলফ-পেসড প্রফেশনাল AI ইঞ্জিনিয়ারিং প্রোগ্রাম — agentic AI, অটোমেশন, RAG, LLM ইঞ্জিনিয়ারিং এবং AI ইনফ্রাস্ট্রাকচার।",
                href: "/academy",
                badge: "Pre-launch",
                badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
              },
              {
                name: "Digital Foundry",
                en: "Technical guides, architecture blueprints, prompt libraries and developer toolkits.",
                bn: "টেকনিক্যাল গাইড, আর্কিটেকচার ব্লুপ্রিন্ট, প্রম্পট লাইব্রেরি এবং ডেভেলপার টুলকিট।",
                href: "/digital-products",
                badge: "Pre-launch",
                badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
              },
              {
                name: "Knowledge Hub",
                en: "Technical articles, tutorials and free resources for AI engineers.",
                bn: "AI ইঞ্জিনিয়ারদের জন্য টেকনিক্যাল নিবন্ধ, টিউটোরিয়াল এবং বিনামূল্যে রিসোর্স।",
                href: "/resources",
                badge: "Active",
                badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
              },
            ].map((div) => (
              <div key={div.name} className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-start gap-4">
                <span className="text-blue-400 mt-1 flex-shrink-0">▸</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-semibold text-white text-sm">{div.name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${div.badgeColor}`}>
                      {div.badge}
                    </span>
                  </div>
                  <p className={`text-sm text-gray-400 leading-relaxed ${bn}`}>
                    {t(div.en, div.bn)}
                  </p>
                </div>
                <Link
                  href={div.href}
                  className="flex-shrink-0 text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 mt-0.5"
                >
                  {t("Visit", "দেখুন")} <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why HijiBusy */}
      <section className="py-14 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
        </div>
      </section>

      {/* Contact */}
      <section className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-2xl font-bold text-white mb-5 ${bn}`}>
            {t("Contact", "যোগাযোগ")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
