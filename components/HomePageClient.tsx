"use client";

import React from "react";
import Link from "next/link";
import {
  academySpecializations,
  featuredCourses,
  professionalPrograms,
  automationProducts,
  whyHijiBusy,
  siteConfig,
} from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import {
  Sparkles, Workflow, Bot, Database, Server, Shield, Eye, Code2,
  ArrowRight, ChevronRight, Layers, Rocket, Zap, Globe,
  BookOpen, Package, MessageSquare, Clock,
} from "lucide-react";

const specIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles, Workflow, Bot, Database, Server, Shield, Eye, Code2,
};

const whyIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers, Rocket, Zap, Globe,
};

const specColorMap: Record<string, string> = {
  violet: "from-violet-500/20 to-violet-500/5 border-violet-500/20 hover:border-violet-500/40",
  blue:   "from-blue-500/20 to-blue-500/5 border-blue-500/20 hover:border-blue-500/40",
  cyan:   "from-cyan-500/20 to-cyan-500/5 border-cyan-500/20 hover:border-cyan-500/40",
  emerald:"from-emerald-500/20 to-emerald-500/5 border-emerald-500/20 hover:border-emerald-500/40",
  orange: "from-orange-500/20 to-orange-500/5 border-orange-500/20 hover:border-orange-500/40",
  red:    "from-red-500/20 to-red-500/5 border-red-500/20 hover:border-red-500/40",
  pink:   "from-pink-500/20 to-pink-500/5 border-pink-500/20 hover:border-pink-500/40",
  indigo: "from-indigo-500/20 to-indigo-500/5 border-indigo-500/20 hover:border-indigo-500/40",
};

const specIconColorMap: Record<string, string> = {
  violet: "text-violet-400",
  blue:   "text-blue-400",
  cyan:   "text-cyan-400",
  emerald:"text-emerald-400",
  orange: "text-orange-400",
  red:    "text-red-400",
  pink:   "text-pink-400",
  indigo: "text-indigo-400",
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            <span className={bn}>
              {t("AI-Native Education & Digital Products", "AI-নেটিভ শিক্ষা ও ডিজিটাল পণ্য")}
            </span>
          </div>

          {/* Headline */}
          <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 ${bn}`}>
            {t(
              <>Build Your<br /><span className="gradient-text">Digital Future.</span></>,
              <>আপনার<br /><span className="gradient-text">ডিজিটাল ভবিষ্যৎ</span> গড়ুন।</>
            )}
          </h1>

          {/* Sub-headline */}
          <p className={`text-xl sm:text-2xl font-medium text-gray-300 mb-5 ${bn}`}>
            {t(
              "Learn AI. Build Intelligent Systems. Automate Everything.",
              "AI শিখুন। বুদ্ধিমান সিস্টেম তৈরি করুন। সবকিছু স্বয়ংক্রিয় করুন।"
            )}
          </p>

          {/* Description */}
          <p className={`text-base sm:text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed ${bn}`}>
            {t(
              "Explore practical AI engineering, advanced automation, professional technology education and digital tools — designed to help you work smarter and grow faster.",
              "ব্যবহারিক AI ইঞ্জিনিয়ারিং, উন্নত অটোমেশন, পেশাদার প্রযুক্তি শিক্ষা এবং ডিজিটাল টুলস অন্বেষণ করুন — আপনাকে আরও স্মার্টভাবে কাজ করতে এবং দ্রুত বৃদ্ধি পেতে সাহায্য করার জন্য ডিজাইন করা হয়েছে।"
            )}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/academy"
              className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-base transition-all duration-200 shadow-lg shadow-blue-600/25 hover:shadow-blue-500/35 ${bn}`}
            >
              <BookOpen className="w-5 h-5" />
              <span>{t("Explore Academy", "একাডেমি দেখুন")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/digital-products"
              className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-100 font-semibold text-base transition-all duration-200 border border-gray-700 hover:border-gray-600 ${bn}`}
            >
              <Package className="w-5 h-5 text-blue-400" />
              <span>{t("Digital Products", "ডিজিটাল পণ্য")}</span>
            </Link>
          </div>

          {/* Stats strip */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-10 text-center">
            {[
              { n: "8", label: t("Specializations", "স্পেশালাইজেশন") },
              { n: "5", label: t("Pro Programs", "প্রো প্রোগ্রাম") },
              { n: "78+", label: t("Courses Planned", "পরিকল্পিত কোর্স") },
              { n: "EN + বাংলা", label: t("Bilingual", "দ্বিভাষিক") },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold text-white">{s.n}</div>
                <div className={`text-sm text-gray-400 mt-0.5 ${bn}`}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Academy Specializations ─────────────────────────────────────────── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className={`text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3 ${bn}`}>
            {t("HijiBusy Academy", "হিজিবিজি একাডেমি")}
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold text-white mb-4 ${bn}`}>
            {t("8 Engineering Specializations", "৮টি ইঞ্জিনিয়ারিং স্পেশালাইজেশন")}
          </h2>
          <p className={`text-gray-400 max-w-xl mx-auto ${bn}`}>
            {t(
              "From your first prompt to production multi-agent systems — structured learning paths built for engineers.",
              "আপনার প্রথম প্রম্পট থেকে প্রোডাকশন মাল্টি-এজেন্ট সিস্টেম পর্যন্ত — ইঞ্জিনিয়ারদের জন্য তৈরি কাঠামোবদ্ধ লার্নিং পাথ।"
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {academySpecializations.map((spec) => {
            const Icon = specIconMap[spec.icon] || Bot;
            const colorClass = specColorMap[spec.color] || specColorMap.blue;
            const iconColor = specIconColorMap[spec.color] || "text-blue-400";
            return (
              <Link
                key={spec.id}
                href={`/academy#${spec.id}`}
                className={`group relative bg-gradient-to-b ${colorClass} border rounded-2xl p-6 card-hover cursor-pointer transition-all duration-200`}
              >
                <div className={`${iconColor} mb-4`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className={`font-semibold text-white text-sm leading-snug mb-2 ${bn}`}>
                  {t(spec.title, spec.bengaliTitle)}
                </h3>
                <p className={`text-xs text-gray-400 leading-relaxed mb-3 ${bn}`}>
                  {t(spec.description, spec.bengaliDescription)}
                </p>
                <div className="flex items-center justify-between">
                  <span className={`text-xs text-gray-500 ${bn}`}>
                    {t(spec.level, spec.bengaliLevel)}
                  </span>
                  <span className={`text-xs font-medium ${iconColor}`}>
                    {spec.courseCount} {t("courses", "কোর্স")}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/academy"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 font-medium text-sm transition-all border border-gray-700 hover:border-gray-600 ${bn}`}
          >
            <span>{t("View All Courses & Programs", "সব কোর্স ও প্রোগ্রাম দেখুন")}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── Featured Courses ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-900/50 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className={`text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-3 ${bn}`}>
              {t("Featured Courses", "বৈশিষ্ট্যযুক্ত কোর্স")}
            </p>
            <h2 className={`text-3xl sm:text-4xl font-bold text-white mb-4 ${bn}`}>
              {t("Start with what matters", "যা গুরুত্বপূর্ণ তা দিয়ে শুরু করুন")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.filter((c) => c.featured).map((course) => (
              <div
                key={course.id}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-6 card-hover flex flex-col"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                    {t(course.specialization, course.specialization)}
                  </span>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    course.status === "available"
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  }`}>
                    {course.status === "available"
                      ? t("Available", "পাওয়া যাচ্ছে")
                      : t("Coming Soon", "শীঘ্রই আসছে")
                    }
                  </span>
                </div>

                <h3 className={`text-base font-semibold text-white mb-2 leading-snug ${bn}`}>
                  {t(course.title, course.bengaliTitle)}
                </h3>

                <p className={`text-sm text-gray-400 leading-relaxed mb-4 flex-grow ${bn}`}>
                  {t(course.description, course.bengaliDescription)}
                </p>

                <div className="flex items-center gap-4 text-xs text-gray-500 mt-auto">
                  <span className={`flex items-center gap-1 ${bn}`}>
                    <BookOpen className="w-3.5 h-3.5" />
                    {t(course.level, course.bengaliLevel)}
                  </span>
                  <span className={`flex items-center gap-1 ${bn}`}>
                    <Clock className="w-3.5 h-3.5" />
                    {t(course.duration, course.bengaliDuration)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/academy/courses"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-all ${bn}`}
            >
              <span>{t("Browse All Courses", "সব কোর্স দেখুন")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Professional Programs ────────────────────────────────────────────── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className={`text-violet-400 text-sm font-semibold uppercase tracking-widest mb-3 ${bn}`}>
            {t("Advanced Programs", "উন্নত প্রোগ্রাম")}
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold text-white mb-4 ${bn}`}>
            {t("Professional Learning Paths", "পেশাদার লার্নিং পাথ")}
          </h2>
          <p className={`text-gray-400 max-w-xl mx-auto ${bn}`}>
            {t(
              "Structured multi-month programs designed to take you from competent to expert. Each includes real projects, labs, and a capstone.",
              "দক্ষ থেকে বিশেষজ্ঞে নিয়ে যাওয়ার জন্য ডিজাইন করা কাঠামোবদ্ধ বহু-মাসের প্রোগ্রাম। প্রতিটিতে বাস্তব প্রজেক্ট, ল্যাব এবং একটি ক্যাপস্টোন রয়েছে।"
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {professionalPrograms.slice(0, 3).map((prog) => (
            <div
              key={prog.id}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 card-hover"
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`text-xs font-medium text-violet-400 bg-violet-500/10 px-2.5 py-1 rounded-full border border-violet-500/20 ${bn}`}>
                  {t(prog.level, prog.bengaliLevel)}
                </span>
                <span className={`text-xs text-gray-500 flex items-center gap-1 ${bn}`}>
                  <Clock className="w-3.5 h-3.5" />
                  {t(prog.duration, prog.bengaliDuration)}
                </span>
              </div>
              <h3 className={`text-base font-semibold text-white mb-3 leading-snug ${bn}`}>
                {t(prog.title, prog.bengaliTitle)}
              </h3>
              <p className={`text-sm text-gray-400 leading-relaxed mb-5 ${bn}`}>
                {t(prog.description, prog.bengaliDescription)}
              </p>
              <div className="border-t border-gray-800 pt-4">
                <p className={`text-xs text-gray-500 font-medium mb-2.5 ${bn}`}>
                  {t("Capstone project", "ক্যাপস্টোন প্রজেক্ট")}
                </p>
                <p className={`text-xs text-gray-300 leading-relaxed ${bn}`}>
                  {t(prog.capstone, prog.bengaliCapstone)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/academy/programs"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 font-medium text-sm transition-all border border-gray-700 hover:border-gray-600 ${bn}`}
          >
            <span>{t("View All Programs", "সব প্রোগ্রাম দেখুন")}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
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
                  "Production-ready AI automation products",
                  "প্রোডাকশন-রেডি AI অটোমেশন পণ্য"
                )}
              </h2>
              <p className={`text-gray-400 leading-relaxed mb-8 ${bn}`}>
                {t(
                  "Workflow packs, agent templates, MCP server kits, and integration blueprints — built, tested, and documented. Download, adapt, deploy.",
                  "ওয়ার্কফ্লো প্যাক, এজেন্ট টেমপ্লেট, MCP সার্ভার কিট এবং ইন্টিগ্রেশন ব্লুপ্রিন্ট — তৈরি, পরীক্ষিত এবং ডকুমেন্টেড। ডাউনলোড, অভিযোজন, ডেপ্লয় করুন।"
                )}
              </p>
              <Link
                href="/automation"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm transition-all ${bn}`}
              >
                <span>{t("Explore Automation Lab", "অটোমেশন ল্যাব দেখুন")}</span>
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

      {/* ── Why HijiBusy ─────────────────────────────────────────────────────── */}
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
              "Ready to build your AI engineering skills?",
              "আপনার AI ইঞ্জিনিয়ারিং দক্ষতা তৈরি করতে প্রস্তুত?"
            )}
          </h2>
          <p className={`text-gray-400 mb-8 leading-relaxed ${bn}`}>
            {t(
              "Explore the Academy, browse digital products, or reach out on WhatsApp — we respond during working hours.",
              "একাডেমি অন্বেষণ করুন, ডিজিটাল পণ্য ব্রাউজ করুন, বা WhatsApp-এ যোগাযোগ করুন — আমরা কর্মঘণ্টায় সাড়া দিই।"
            )}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/academy"
              className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-base transition-all shadow-lg shadow-blue-600/25 ${bn}`}
            >
              <span>{t("Start Learning", "শেখা শুরু করুন")}</span>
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
