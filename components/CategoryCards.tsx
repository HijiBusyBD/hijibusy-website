"use client";

import React from "react";
import Link from "next/link";
import { businessCategories } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { ShoppingBag, Wrench, GraduationCap, Globe, ArrowRight, Check } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  ShoppingBag:   <ShoppingBag   className="w-6 h-6 text-brand-royal" />,
  Wrench:        <Wrench        className="w-6 h-6 text-brand-sky" />,
  GraduationCap: <GraduationCap className="w-6 h-6 text-brand-royal" />,
  Globe:         <Globe         className="w-6 h-6 text-brand-sky" />,
};

const accentMap: Record<string, { bar: string; badge: string }> = {
  store:    { bar: "bg-brand-royal",  badge: "bg-brand-royal/10 text-brand-royal border-brand-royal/20" },
  service:  { bar: "bg-brand-sky",    badge: "bg-brand-sky/10 text-brand-sky border-brand-sky/20" },
  training: { bar: "bg-brand-yellow", badge: "bg-brand-yellow/15 text-brand-royalDark border-brand-yellow/30" },
  digital:  { bar: "bg-brand-royal",  badge: "bg-brand-royal/10 text-brand-royal border-brand-royal/20" },
};

export default function CategoryCards() {
  const { t, isBengali } = useLanguage();

  return (
    <section className="py-16 sm:py-24 bg-white border-y border-blue-100" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-bold text-brand-sky uppercase tracking-widest mb-2">
            {t("Integrated Business & Technology Center", "সমন্বিত ব্যবসা ও প্রযুক্তি কেন্দ্র")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-royal tracking-tight">
            {t("Four Core Pillars. One Destination.", "এক ঠিকানায় চারটি সেবা, সম্ভাবনার নতুন দিগন্ত।")}
          </h2>
          <p className={`text-base text-ink-muted mt-3 leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
            {t(
              "HijiBusy brings together technology retail, hardware repair, practical education, and citizen digital services to empower individuals and businesses across Bangladesh.",
              "হিজিবিজি একই জায়গায় নিয়ে এসেছে প্রযুক্তিপণ্যের বিক্রয়, কম্পিউটার ও ইলেকট্রনিকস মেরামত, ব্যবহারিক প্রযুক্তি শিক্ষা এবং প্রয়োজনীয় ডিজিটাল সেবা। ব্যক্তি, শিক্ষার্থী, পরিবার ও ব্যবসাপ্রতিষ্ঠানের দৈনন্দিন প্রয়োজন মেটানোই আমাদের লক্ষ্য।"
            )}
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {businessCategories.map((item) => {
            const accent = accentMap[item.id] ?? accentMap.store;
            return (
              <div
                key={item.id}
                className="group bg-white rounded-2xl border border-blue-100 hover:border-brand-royal/40 hover:shadow-cardHover transition-all duration-300 flex flex-col overflow-hidden shadow-card"
              >
                <div className={`h-1 w-full ${accent.bar}`} />

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      {iconMap[item.icon] ?? <ShoppingBag className="w-6 h-6 text-brand-royal" />}
                    </div>
                    {item.bengaliTitle && (
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${accent.badge} font-bengali`}>
                        {item.bengaliTitle}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-brand-royal group-hover:text-brand-royalLight transition-colors mb-2">
                    {isBengali ? item.bengaliTitle : item.title}
                  </h3>

                  <p className={`text-sm text-ink-muted mb-4 leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? (item.bengaliDescription ?? item.description) : item.description}
                  </p>

                  <ul className="space-y-1.5 mb-6 pt-4 border-t border-blue-50 text-xs text-ink-body flex-grow">
                    {(isBengali ? (item.bengaliHighlights ?? item.highlights) : item.highlights).slice(0, 4).map((h, i) => (
                      <li key={i} className={`flex items-start gap-2 ${isBengali ? "font-bengali" : ""}`}>
                        <Check className="w-3.5 h-3.5 text-brand-sky mt-0.5 flex-shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={item.link}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-brand-royal hover:bg-brand-royalLight text-white font-semibold text-xs transition-colors duration-200"
                  >
                    <span>{isBengali ? (item.bengaliCtaLabel ?? item.bengaliTitle ?? item.ctaLabel) : (item.ctaLabel ?? item.title)}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
