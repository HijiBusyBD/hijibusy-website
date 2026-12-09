"use client";

import React from "react";
import Link from "next/link";
import {
  automationProducts,
  whyHijiBusy,
  professionalPrograms,
  siteConfig,
} from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import {
  Sparkles, Workflow, Bot, Database, Server, Shield, Eye, Code2,
  ArrowRight, ChevronRight, Layers, Rocket, Zap, Globe,
  BookOpen, MessageSquare, Clock, FileText, Rss, Cpu,
} from "lucide-react";

const whyIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers, Rocket, Zap, Globe,
};

export default function HomePageClient() {
  const { t, isBengali } = useLanguage();
  const bn = isBengali ? "font-bengali" : "";

  return (
    <div className="bg-gray-950 text-gray-100">

      {/* ── Hero ────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/40 via-gray-950 to-gray-950 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(59,130,246,0.15),transparent)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            <span className={bn}>
              {t("Practical AI Engineering Products & Education", "ব্যবহারিক AI ইঞ্জিনিয়ারিং পণ্য ও শিক্ষা")}
            </span>
          </div>

          {/* Headline */}
          <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 ${bn}`}>
            {t(
              <>Build. Learn.<br /><span className="gradient-text">Automate. Grow.</span></>,
              <>তৈরি করুন। শিখুন।<br /><span className="gradient-text">স্বয়ংক্রিয় করুন। বাড়ুন।</span></>
            )}
          </h1>

          {/* Sub-headline */}
          <p className={`text-xl sm:text-2xl font-medium text-gray-300 mb-5 ${bn}`}>
            {t(
              "Practical AI Engineering Products & Education",
              "ব্যবহারিক AI ইঞ্জিনিয়ারিং পণ্য ও শিক্ষা"
            )}
          </p>

          {/* Description */}
          <p className={`text-base sm:text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed ${bn}`}>
            {t(
              "Build intelligent workflows, develop production-ready AI systems and accelerate your technical journey with practical digital products and self-paced learning.",
              "বুদ্ধিমান ওয়ার্কফ্লো তৈরি করুন, প্রোডাকশন-রেডি AI সিস্টেম ডেভেলপ করুন এবং ব্যবহারিক ডিজিটাল পণ্য ও সেলফ-পেসড লার্নিং দিয়ে আপনার প্রযুক্তি যাত্রা ত্বরান্বিত করুন।"
            )}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/automation"
              className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-base transition-all duration-200 shadow-lg shadow-orange-600/25 hover:shadow-orange-500/35 ${bn}`}
            >
              <Workflow className="w-5 h-5" />
              <span>{t("Explore Automation Lab", "অটোমেশন ল্যাব দেখুন")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/academy"
              className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-100 font-semibold text-base transition-all duration-200 border border-gray-700 hover:border-gray-600 ${bn}`}
            >
              <BookOpen className="w-5 h-5 text-blue-400" />
              <span>{t("Explore Academy", "একাডেমি দেখুন")}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Automation Lab Preview ───────────────────────────────────────────── */}
      <section className="py-20 bg-gray-900/50 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <p className={`text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3 ${bn}`}>
                {t("Automation Lab", "অটোমেশন ল্যাব")}
              </p>
              <h2 className={`text-3xl sm:text-4xl font-bold text-white mb-5 ${bn}`}>
                {t(
                  "AI automation products for engineers",
                  "ইঞ্জিনিয়ারদের জন্য AI অটোমেশন পণ্য"
                )}
              </h2>
              <p className={`text-gray-400 leading-relaxed mb-8 ${bn}`}>
                {t(
                  "Workflow packs, agent templates, MCP server kits, and integration blueprints — designed for production use. Download, adapt, deploy to your environment.",
                  "ওয়ার্কফ্লো প্যাক, এজেন্ট টেমপ্লেট, MCP সার্ভার কিট এবং ইন্টিগ্রেশন ব্লুপ্রিন্ট — প্রোডাকশন ব্যবহারের জন্য ডিজাইন করা। ডাউনলোড, অভিযোজন, আপনার পরিবেশে ডেপ্লয় করুন।"
                )}
              </p>
              <Link
                href="/automation"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm transition-all ${bn}`}
              >
                <span>{t("Browse Automation Lab", "অটোমেশন ল্যাব দেখুন")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-10 lg:mt-0 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {automationProducts.slice(0, 4).map((prod) => (
                <div
                  key={prod.id}
                  className="bg-gray-900 border border-gray-800 rounded-xl p-5 card-hover"
                >
                  <span className={`text-xs font-medium text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-full border border-orange-500/20 ${bn}`}>
                    {t(prod.category, prod.bengaliCategory)}
                  </span>
                  <h4 className={`text-sm font-semibold text-white mt-3 mb-2 leading-snug ${bn}`}>
                    {t(prod.title, prod.bengaliTitle)}
                  </h4>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {prod.techStack.map((tech) => (
                      <span key={tech} className="text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Ecosystem Overview ───────────────────────────────────────────────── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className={`text-3xl sm:text-4xl font-bold text-white mb-4 ${bn}`}>
            {t("The HijiBusy Ecosystem", "হিজিবিজি ইকোসিস্টেম")}
          </h2>
          <p className={`text-gray-400 max-w-xl mx-auto ${bn}`}>
            {t(
              "Five divisions, one mission: make advanced AI engineering accessible and practical.",
              "পাঁচটি বিভাগ, একটি লক্ষ্য: উন্নত AI ইঞ্জিনিয়ারিং সহজলভ্য ও ব্যবহারিক করা।"
            )}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {[
            {
              icon: Workflow, color: "text-orange-400", bg: "border-orange-500/20 hover:border-orange-500/40",
              href: "/automation",
              title: t("Automation Lab", "অটোমেশন ল্যাব"),
              desc: t("AI workflow products, agent templates, MCP integrations.", "AI ওয়ার্কফ্লো পণ্য, এজেন্ট টেমপ্লেট, MCP ইন্টিগ্রেশন।"),
            },
            {
              icon: BookOpen, color: "text-blue-400", bg: "border-blue-500/20 hover:border-blue-500/40",
              href: "/academy",
              title: t("Academy", "একাডেমি"),
              desc: t("Self-paced AI engineering programs from beginner to expert.", "শুরু থেকে বিশেষজ্ঞ পর্যন্ত সেলফ-পেসড AI ইঞ্জিনিয়ারিং প্রোগ্রাম।"),
            },
            {
              icon: FileText, color: "text-emerald-400", bg: "border-emerald-500/20 hover:border-emerald-500/40",
              href: "/digital-products",
              title: t("Digital Foundry", "ডিজিটাল ফাউন্ড্রি"),
              desc: t("Technical guides, blueprints, prompt libraries, developer toolkits.", "টেকনিক্যাল গাইড, ব্লুপ্রিন্ট, প্রম্পট লাইব্রেরি, ডেভেলপার টুলকিট।"),
            },
            {
              icon: Rss, color: "text-cyan-400", bg: "border-cyan-500/20 hover:border-cyan-500/40",
              href: "/resources",
              title: t("Knowledge Hub", "নলেজ হাব"),
              desc: t("Technical articles, tutorials, and free resources for AI engineers.", "AI ইঞ্জিনিয়ারদের জন্য টেকনিক্যাল নিবন্ধ, টিউটোরিয়াল এবং বিনামূল্যে রিসোর্স।"),
            },
            {
              icon: Cpu, color: "text-purple-400", bg: "border-purple-500/20 hover:border-purple-500/40",
              href: "/software",
              title: t("Software", "সফটওয়্যার"),
              desc: t("AI-native micro-SaaS tools — demand-validated before we build.", "AI-নেটিভ মাইক্রো-SaaS টুলস — তৈরির আগে চাহিদা যাচাইকৃত।"),
            },
          ].map((div) => (
            <Link
              key={div.href}
              href={div.href}
              className={`group bg-gray-900 border ${div.bg} rounded-2xl p-6 card-hover transition-all duration-200 block`}
            >
              <div className={`${div.color} mb-4`}>
                <div.icon className="w-7 h-7" />
              </div>
              <h3 className={`font-semibold text-white text-sm leading-snug mb-2 ${bn}`}>
                {div.title}
              </h3>
              <p className={`text-xs text-gray-400 leading-relaxed ${bn}`}>
                {div.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Academy Flagship Programs ────────────────────────────────────────── */}
      <section className="py-20 bg-gray-900/50 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className={`text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3 ${bn}`}>
              {t("HijiBusy Academy", "হিজিবিজি একাডেমি")}
            </p>
            <h2 className={`text-3xl sm:text-4xl font-bold text-white mb-4 ${bn}`}>
              {t("Flagship Learning Programs", "ফ্ল্যাগশিপ লার্নিং প্রোগ্রাম")}
            </h2>
            <p className={`text-gray-400 max-w-xl mx-auto ${bn}`}>
              {t(
                "Structured programs designed for engineers who want to go deep. Pre-launch — register your interest.",
                "গভীরে যেতে চান এমন ইঞ্জিনিয়ারদের জন্য কাঠামোবদ্ধ প্রোগ্রাম। প্রি-লঞ্চ — আপনার আগ্রহ নিবন্ধন করুন।"
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {professionalPrograms.slice(0, 3).map((prog) => (
              <div key={prog.id} className="bg-gray-950 border border-gray-800 rounded-2xl p-6 card-hover">
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-medium text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20 ${bn}`}>
                    {t(prog.level, prog.bengaliLevel)}
                  </span>
                  <span className={`text-xs text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 ${bn}`}>
                    {t("Pre-launch", "প্রি-লঞ্চ")}
                  </span>
                </div>
                <h3 className={`text-base font-semibold text-white mb-2 leading-snug ${bn}`}>
                  {t(prog.title, prog.bengaliTitle)}
                </h3>
                <p className={`text-sm text-gray-400 leading-relaxed mb-4 ${bn}`}>
                  {t(prog.description, prog.bengaliDescription)}
                </p>
                <div className="text-xs text-gray-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span className={bn}>{t(prog.duration, prog.bengaliDuration)}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/academy"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-all ${bn}`}
            >
              <span>{t("Explore Academy", "একাডেমি দেখুন")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className={`text-3xl sm:text-4xl font-bold text-white mb-4 ${bn}`}>
            {t("Why HijiBusy", "কেন হিজিবিজি")}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyHijiBusy.map((item) => {
            const Icon = whyIconMap[item.icon] || Zap;
            return (
              <div key={item.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className={`font-semibold text-white text-sm mb-2 leading-snug ${bn}`}>
                  {t(item.title, item.bengaliTitle)}
                </h3>
                <p className={`text-sm text-gray-400 leading-relaxed ${bn}`}>
                  {t(item.description, item.bengaliDescription)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-b from-blue-950/30 to-gray-950 border-t border-gray-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className={`text-3xl sm:text-4xl font-bold text-white mb-5 ${bn}`}>
            {t(
              "Ready to build practical AI engineering skills?",
              "ব্যবহারিক AI ইঞ্জিনিয়ারিং দক্ষতা তৈরি করতে প্রস্তুত?"
            )}
          </h2>
          <p className={`text-gray-400 mb-8 leading-relaxed ${bn}`}>
            {t(
              "Explore the Automation Lab, browse digital products, or register interest in an Academy program. Contact us on WhatsApp — we respond during working hours.",
              "অটোমেশন ল্যাব দেখুন, ডিজিটাল পণ্য ব্রাউজ করুন, বা একটি একাডেমি প্রোগ্রামে আগ্রহ নিবন্ধন করুন। WhatsApp-এ যোগাযোগ করুন — আমরা কর্মঘণ্টায় সাড়া দিই।"
            )}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/automation"
              className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-base transition-all shadow-lg shadow-orange-600/25 ${bn}`}
            >
              <span>{t("Explore Automation Lab", "অটোমেশন ল্যাব দেখুন")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-100 font-semibold text-base transition-all border border-gray-700 ${bn}`}
            >
              <MessageSquare className="w-5 h-5 text-emerald-400" />
              <span>{t("Chat on WhatsApp", "WhatsApp-এ কথা বলুন")}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
