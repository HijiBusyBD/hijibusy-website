"use client";

import React from "react";
import Link from "next/link";
import {
  academySpecializations, featuredCourses, professionalPrograms, siteConfig,
} from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import {
  Sparkles, Workflow, Bot, Database, Server, Shield, Eye, Code2,
  BookOpen, Clock, ChevronRight, ArrowRight, MessageSquare, GraduationCap,
} from "lucide-react";

const specIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles, Workflow, Bot, Database, Server, Shield, Eye, Code2,
};

const specColorMap: Record<string, { card: string; icon: string; badge: string }> = {
  violet: { card: "border-violet-500/20 hover:border-violet-500/40", icon: "text-violet-400", badge: "bg-violet-500/10 text-violet-400 border-violet-500/20" },
  blue:   { card: "border-blue-500/20 hover:border-blue-500/40",     icon: "text-blue-400",   badge: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
  cyan:   { card: "border-cyan-500/20 hover:border-cyan-500/40",     icon: "text-cyan-400",   badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" },
  emerald:{ card: "border-emerald-500/20 hover:border-emerald-500/40",icon:"text-emerald-400",badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
  orange: { card: "border-orange-500/20 hover:border-orange-500/40", icon: "text-orange-400", badge: "bg-orange-500/10 text-orange-400 border-orange-500/20" },
  red:    { card: "border-red-500/20 hover:border-red-500/40",       icon: "text-red-400",    badge: "bg-red-500/10 text-red-400 border-red-500/20" },
  pink:   { card: "border-pink-500/20 hover:border-pink-500/40",     icon: "text-pink-400",   badge: "bg-pink-500/10 text-pink-400 border-pink-500/20" },
  indigo: { card: "border-indigo-500/20 hover:border-indigo-500/40", icon: "text-indigo-400", badge: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" },
};

export default function AcademyClient() {
  const { t, isBengali } = useLanguage();
  const bn = isBengali ? "font-bengali" : "";

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">

      {/* Hero */}
      <section className="relative overflow-hidden py-20 border-b border-gray-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(59,130,246,0.1),transparent)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
            <GraduationCap className="w-4 h-4" />
            <span className={bn}>{t("HijiBusy Academy", "হিজিবিজি একাডেমি")}</span>
          </div>
          <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 tracking-tight ${bn}`}>
            {t("AI Engineering Education", "AI ইঞ্জিনিয়ারিং শিক্ষা")}
          </h1>
          <p className={`text-lg text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed ${bn}`}>
            {t(
              "8 specializations, 5 professional programs, and 78+ courses covering the full AI engineering stack — from your first prompt to production multi-agent systems.",
              "৮টি স্পেশালাইজেশন, ৫টি প্রফেশনাল প্রোগ্রাম এবং ৭৮+ কোর্স সম্পূর্ণ AI ইঞ্জিনিয়ারিং স্ট্যাক কভার করে — আপনার প্রথম প্রম্পট থেকে প্রোডাকশন মাল্টি-এজেন্ট সিস্টেম পর্যন্ত।"
            )}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#specializations"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all ${bn}`}
            >
              <span>{t("Browse Specializations", "স্পেশালাইজেশন দেখুন")}</span>
              <ChevronRight className="w-4 h-4" />
            </a>
            <Link
              href="/academy/programs"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 font-semibold text-sm transition-all border border-gray-700 ${bn}`}
            >
              <span>{t("Professional Programs", "প্রফেশনাল প্রোগ্রাম")}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section id="specializations" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-2xl sm:text-3xl font-bold text-white mb-10 ${bn}`}>
          {t("Specializations", "স্পেশালাইজেশনসমূহ")}
        </h2>
        <div className="space-y-6">
          {academySpecializations.map((spec) => {
            const Icon = specIconMap[spec.icon] || Bot;
            const c = specColorMap[spec.color] || specColorMap.blue;
            return (
              <div
                key={spec.id}
                id={spec.id}
                className={`bg-gray-900 border ${c.card} rounded-2xl p-7 transition-all duration-200`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-xl bg-gray-800 flex items-center justify-center flex-shrink-0 ${c.icon}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className={`text-lg font-bold text-white mb-1 ${bn}`}>
                        {t(spec.title, spec.bengaliTitle)}
                      </h3>
                      <p className={`text-sm text-gray-400 leading-relaxed max-w-2xl ${bn}`}>
                        {t(spec.description, spec.bengaliDescription)}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 mt-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full border ${c.badge} ${bn}`}>
                          {t(spec.level, spec.bengaliLevel)}
                        </span>
                        <span className={`text-xs text-gray-500 ${bn}`}>
                          {spec.courseCount} {t("courses planned", "কোর্স পরিকল্পিত")}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/academy/courses"
                    className={`flex-shrink-0 inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${c.icon} hover:opacity-80 whitespace-nowrap ${bn}`}
                  >
                    <span>{t("View Courses", "কোর্স দেখুন")}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured courses */}
      <section className="py-20 bg-gray-900/50 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className={`text-2xl sm:text-3xl font-bold text-white ${bn}`}>
              {t("Featured Courses", "বৈশিষ্ট্যযুক্ত কোর্স")}
            </h2>
            <Link
              href="/academy/courses"
              className={`text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1 ${bn}`}
            >
              {t("All courses", "সব কোর্স")} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.filter((c) => c.featured).map((course) => (
              <div
                key={course.id}
                className="bg-gray-950 border border-gray-800 rounded-2xl p-6 card-hover flex flex-col"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className={`text-xs font-medium text-blue-400 leading-tight ${bn}`}>
                    {t(course.specialization, course.specialization)}
                  </span>
                  <span className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${
                    course.status === "available"
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  } ${bn}`}>
                    {course.status === "available" ? t("Available", "পাওয়া যাচ্ছে") : t("Coming Soon", "শীঘ্রই আসছে")}
                  </span>
                </div>
                <h3 className={`text-base font-semibold text-white mb-2 ${bn}`}>
                  {t(course.title, course.bengaliTitle)}
                </h3>
                <p className={`text-sm text-gray-400 leading-relaxed mb-4 flex-grow ${bn}`}>
                  {t(course.description, course.bengaliDescription)}
                </p>
                <div className="mt-auto">
                  <p className={`text-xs font-medium text-gray-500 mb-2 ${bn}`}>
                    {t("Prerequisites", "পূর্বশর্ত")}
                  </p>
                  <p className={`text-xs text-gray-400 ${bn}`}>
                    {t(course.prerequisites, course.bengaliPrerequisites)}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-gray-500 mt-4 pt-4 border-t border-gray-800">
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Programs preview */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className={`text-2xl sm:text-3xl font-bold text-white mb-2 ${bn}`}>
              {t("Professional Programs", "প্রফেশনাল প্রোগ্রাম")}
            </h2>
            <p className={`text-gray-400 text-sm ${bn}`}>
              {t("Multi-month structured programs with real projects and capstones.", "বাস্তব প্রজেক্ট ও ক্যাপস্টোন সহ বহু-মাসের কাঠামোবদ্ধ প্রোগ্রাম।")}
            </p>
          </div>
          <Link
            href="/academy/programs"
            className={`text-sm text-violet-400 hover:text-violet-300 flex items-center gap-1 ${bn}`}
          >
            {t("All programs", "সব প্রোগ্রাম")} <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {professionalPrograms.map((prog) => (
            <div
              key={prog.id}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 card-hover"
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-medium text-violet-400 bg-violet-500/10 px-2.5 py-1 rounded-full border border-violet-500/20 ${bn}`}>
                  {t(prog.level, prog.bengaliLevel)}
                </span>
                <span className={`text-xs text-gray-500 flex items-center gap-1 ${bn}`}>
                  <Clock className="w-3.5 h-3.5" />
                  {t(prog.duration, prog.bengaliDuration)}
                </span>
              </div>
              <h3 className={`text-base font-semibold text-white mb-2 ${bn}`}>
                {t(prog.title, prog.bengaliTitle)}
              </h3>
              <p className={`text-sm text-gray-400 leading-relaxed mb-4 ${bn}`}>
                {t(prog.description, prog.bengaliDescription)}
              </p>
              <ul className="space-y-1.5">
                {(isBengali ? prog.bengaliModules : prog.modules).slice(0, 4).map((m, i) => (
                  <li key={i} className={`text-xs text-gray-500 flex items-start gap-2 ${bn}`}>
                    <span className="text-blue-500 mt-0.5 flex-shrink-0">▸</span>
                    {m}
                  </li>
                ))}
                {prog.modules.length > 4 && (
                  <li className={`text-xs text-gray-600 ${bn}`}>
                    +{prog.modules.length - 4} {t("more modules", "আরও মডিউল")}
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-gray-800 bg-gray-900/40">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className={`text-2xl font-bold text-white mb-4 ${bn}`}>
            {t("Have questions about enrollment?", "ভর্তি সম্পর্কে প্রশ্ন আছে?")}
          </h2>
          <p className={`text-gray-400 mb-6 ${bn}`}>
            {t(
              "Courses are launching soon. Contact us on WhatsApp to express interest or ask about specific programs.",
              "কোর্সগুলো শীঘ্রই চালু হচ্ছে। আগ্রহ প্রকাশ করতে বা নির্দিষ্ট প্রোগ্রাম সম্পর্কে জিজ্ঞেস করতে WhatsApp-এ যোগাযোগ করুন।"
            )}
          </p>
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-all ${bn}`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>{t("Contact on WhatsApp", "WhatsApp-এ যোগাযোগ করুন")}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
