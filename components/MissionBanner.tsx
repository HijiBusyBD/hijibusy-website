"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { GraduationCap, Sparkles, ArrowRight } from "lucide-react";

export default function MissionBanner() {
  const { t, isBengali } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-brand-royal text-white py-16 sm:py-20">
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: "radial-gradient(#FFD500 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-sky/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-blue-100">
          <GraduationCap className="w-4 h-4 text-brand-yellow" />
          <span>{t("Training & Technology Center", "ট্রেনিং ও প্রযুক্তি কেন্দ্র")}</span>
        </div>

        <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight ${isBengali ? "font-bengali" : ""}`}>
          {t(siteConfig.heroSlogan, siteConfig.bengaliSlogan)}
        </h2>

        <p className="text-sm uppercase tracking-widest text-blue-200 font-semibold">
          {t(siteConfig.tagline, siteConfig.bengaliTagline)}
        </p>

        <blockquote className={`text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed italic ${isBengali ? "font-bengali not-italic" : ""}`}>
          &ldquo;{t(
            siteConfig.mission,
            "প্রযুক্তি, খাবার, শিক্ষা ও দৈনন্দিন প্রয়োজনের জন্য একটি গন্তব্য — বরিশাল ও তার বাইরে সমাজকে সেবা করছি।"
          )}&rdquo;
        </blockquote>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-blue-200">
          <div className={`flex items-center gap-2 ${isBengali ? "font-bengali" : ""}`}>
            <Sparkles className="w-4 h-4 text-brand-yellow" />
            <span>{t("Accessible Technology for Everyone", "সবার জন্য সহজলভ্য প্রযুক্তি")}</span>
          </div>
          <span className="hidden sm:inline text-blue-500">•</span>
          <div className={`flex items-center gap-2 ${isBengali ? "font-bengali" : ""}`}>
            <span className="text-lg">🇧🇩</span>
            <span>{t("Empowering Bangladeshi Communities", "বাংলাদেশি সমাজকে ক্ষমতায়ন")}</span>
          </div>
        </div>

        <Link
          href="/training"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm transition-colors shadow-glowOrange"
        >
          <GraduationCap className="w-4 h-4" />
          <span>{t("Explore Training Programs", "ট্রেনিং প্রোগ্রাম দেখুন")}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
