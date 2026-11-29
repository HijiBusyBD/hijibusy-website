"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, MessageSquare, GraduationCap, Wrench, ShoppingBag, Globe, CheckCircle2 } from "lucide-react";

export default function HeroSection() {
  const { t, isBengali } = useLanguage();

  const trustBadges = [
    { en: "Mobile & Tech Products",   bn: "মোবাইল ও প্রযুক্তি পণ্য" },
    { en: "AI, Cloud & Linux Labs",   bn: "AI, ক্লাউড ও লিনাক্স ল্যাব" },
    { en: "Citizen Digital Services", bn: "নাগরিক ডিজিটাল সেবা" },
  ];

  const pillars = [
    {
      icon: <ShoppingBag className="w-5 h-5" />,
      color: "text-brand-yellow", bg: "bg-brand-yellow/10",
      label: t("Tech Store", "প্রযুক্তি স্টোর"),
      sub: t("Phones, laptops, gadgets & components", "ফোন, ল্যাপটপ, গ্যাজেট"),
      badge: t("Store", "স্টোর"),
    },
    {
      icon: <Wrench className="w-5 h-5" />,
      color: "text-brand-sky", bg: "bg-brand-sky/10",
      label: t("Sales & Repair", "সেলস ও মেরামত"),
      sub: t("Hardware diagnostics & IT support", "হার্ডওয়্যার ও আইটি সাপোর্ট"),
      badge: t("Service", "সার্ভিস"),
    },
    {
      icon: <GraduationCap className="w-5 h-5" />,
      color: "text-emerald-300", bg: "bg-emerald-500/10",
      label: t("Training Center", "ট্রেনিং সেন্টার"),
      sub: t("AI, Cloud, Linux & DevOps labs", "AI, ক্লাউড, লিনাক্স ল্যাব"),
      badge: t("Academy", "একাডেমি"),
    },
    {
      icon: <Globe className="w-5 h-5" />,
      color: "text-purple-300", bg: "bg-purple-500/10",
      label: t("Digital Services", "ডিজিটাল সেবা"),
      sub: t("Applications, printing & assistance", "আবেদন, প্রিন্টিং ও সহায়তা"),
      badge: t("Digital", "ডিজিটাল"),
    },
  ];

  return (
    <section className="relative overflow-hidden bg-brand-royal pt-14 pb-20 lg:pt-20 lg:pb-28">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none" style={{ backgroundImage: "radial-gradient(#FFD500 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      <div className="absolute inset-0 bg-gradient-to-br from-brand-royalDark/60 via-transparent to-brand-sky/20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* Left — Messaging */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-blue-100 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-brand-yellow animate-ping" />
              <span>{t("Training & Technology Center · Bangladesh", "ট্রেনিং ও প্রযুক্তি কেন্দ্র · বাংলাদেশ")}</span>
              <span className="hidden sm:inline text-blue-300">|</span>
              <span className="hidden sm:inline font-bengali text-brand-yellow">{siteConfig.bengaliName}</span>
            </div>

            {/* Main headline */}
            <div className="space-y-2">
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] ${isBengali ? "font-bengali" : ""}`}>
                {t(siteConfig.heroHeadline, siteConfig.bengaliTagline)}
              </h1>
              <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-brand-yellow text-brand-royalDark font-bold text-sm sm:text-base shadow-glowYellow ${isBengali ? "font-bengali" : ""}`}>
                {t(siteConfig.heroSlogan, siteConfig.bengaliSlogan)}
              </div>
            </div>

            {/* Subheadline */}
            <p className={`text-lg text-blue-100 leading-relaxed max-w-2xl mx-auto lg:mx-0 ${isBengali ? "font-bengali" : ""}`}>
              {t(
                siteConfig.heroSubheadline,
                siteConfig.bengaliHeroSubheadline ?? "প্রযুক্তিপণ্য, কম্পিউটার ও আইটি সেবা, হাতে-কলমে প্রযুক্তি প্রশিক্ষণ, অনলাইন সেবা এবং নিত্যপ্রয়োজনীয় পণ্য--সবকিছু একই ছাদের নিচে।"
              )}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <Link
                href="/training"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm shadow-glowOrange transition-all duration-200 hover:-translate-y-0.5"
              >
                <GraduationCap className="w-4 h-4" />
                <span>{t("Explore Training", "প্রশিক্ষণ কার্যক্রম দেখুন")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/25 backdrop-blur-sm transition-all duration-200"
              >
                <Wrench className="w-4 h-4" />
                <span>{t("Our Services", "আমাদের সেবা")}</span>
              </Link>
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-semibold text-sm transition-all duration-200"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Trust badges */}
            <div className="pt-4 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-blue-200">
              {trustBadges.map((b) => (
                <div key={b.en} className={`flex items-center gap-2 justify-center lg:justify-start ${isBengali ? "font-bengali" : ""}`}>
                  <CheckCircle2 className="w-4 h-4 text-brand-yellow flex-shrink-0" />
                  <span>{isBengali ? b.bn : b.en}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual card matrix */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-white/10 backdrop-blur-sm p-6 sm:p-7 border border-white/20 shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 -mr-10 -mt-10 w-56 h-56 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-56 h-56 bg-brand-sky/15 rounded-full blur-3xl pointer-events-none" />

              {/* Console header */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                  <div className="w-3 h-3 rounded-full bg-green-400/70" />
                  <span className="text-xs font-mono text-blue-200 ml-2">hijibusy.system</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">ACTIVE</span>
              </div>

              {/* Four pillars */}
              <div className="relative z-10 grid grid-cols-2 gap-3 text-xs">
                {pillars.map((item) => (
                  <div key={item.label} className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-brand-yellow/40 transition-colors">
                    <div className={`flex items-center justify-between ${item.color} mb-2`}>
                      {item.icon}
                      <span className={`text-[9px] font-mono ${item.bg} px-1.5 py-0.5 rounded text-white`}>{item.badge}</span>
                    </div>
                    <div className={`font-bold text-white text-sm ${isBengali ? "font-bengali" : ""}`}>{item.label}</div>
                    <p className={`text-[11px] text-blue-200 mt-1 leading-snug ${isBengali ? "font-bengali" : ""}`}>{item.sub}</p>
                  </div>
                ))}
              </div>

              {/* Footer strip */}
              <div className="relative z-10 mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-blue-200">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{t("Verified Quality", "যাচাইকৃত মান")}</span>
                </div>
                <span className="font-mono text-brand-yellow">{siteConfig.domain}</span>
              </div>
            </div>

            {/* Floating badge */}
            <div className="hidden sm:flex absolute -bottom-4 -left-4 bg-white rounded-xl p-3 shadow-card items-center gap-2.5 border border-blue-100">
              <span className="text-2xl">🇧🇩</span>
              <div>
                <p className="text-xs font-bold text-brand-royal">{t("Rooted in Bangladesh", "বাংলাদেশের নিজস্ব")}</p>
                <p className={`text-[11px] text-ink-muted ${isBengali ? "font-bengali" : ""}`}>{t("Empowering local communities", "স্থানীয় সমাজকে ক্ষমতায়ন")}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
