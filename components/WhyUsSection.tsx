"use client";

import React from "react";
import { whyChooseHijiBusy } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { Layers, Cpu, ShieldCheck, HeartHandshake, Users } from "lucide-react";

const whyIconMap: Record<string, React.ReactNode> = {
  Layers:        <Layers        className="w-6 h-6 text-brand-sky" />,
  Cpu:           <Cpu           className="w-6 h-6 text-brand-sky" />,
  ShieldCheck:   <ShieldCheck   className="w-6 h-6 text-emerald-600" />,
  HeartHandshake:<HeartHandshake className="w-6 h-6 text-rose-500" />,
  Users:         <Users         className="w-6 h-6 text-brand-royal" />,
};

export default function WhyUsSection() {
  const { t, isBengali } = useLanguage();

  return (
    <section className="py-20 bg-white" id="why-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column */}
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold text-brand-sky uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-md border border-brand-sky/20 inline-block">
              {t("Why HijiBusy?", "কেন হিজিবিজি?")}
            </span>
            <h2 className={`text-3xl sm:text-4xl font-extrabold text-brand-royalDark tracking-tight leading-tight ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "Designed Around Real People and Practical Needs",
                "মানুষের প্রয়োজনকে গুরুত্ব দিয়েই হিজিবিজির যাত্রা।"
              )}
            </h2>
            <p className={`text-ink-muted text-base leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "We started HijiBusy because technology in Bangladesh is often too theoretical, scattered across untrustworthy shops, or overly complex.",
                "প্রযুক্তি, শিক্ষা ও প্রয়োজনীয় সেবা পেতে মানুষকে যেন এক জায়গা থেকে আরেক জায়গায় ছুটতে না হয়—এই ভাবনা থেকেই হিজিবিজির উদ্যোগ।"
              )}
            </p>
            <p className={`text-ink-muted text-sm leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "By combining genuine hardware, transparent repairs, industry-level skill coaching, and everyday digital services in one modern center, we provide a hub you can depend on.",
                "আমরা চাই, নির্ভরযোগ্য প্রযুক্তিপণ্য, স্বচ্ছ মেরামত সেবা, ব্যবহারিক প্রশিক্ষণ এবং দৈনন্দিন ডিজিটাল সহায়তা একই জায়গায় পৌঁছে দিতে।"
              )}
            </p>
            <div className="pt-3">
              <div className="inline-flex items-center gap-3 p-4 rounded-xl bg-blue-50 border border-brand-sky/20">
                <span className="text-2xl">🇧🇩</span>
                <div className="text-xs">
                  <div className="font-bold text-brand-royalDark">
                    {t("Community-First Technology Hub", "কমিউনিটি-প্রথম প্রযুক্তি কেন্দ্র")}
                  </div>
                  <div className={`text-ink-muted ${isBengali ? "font-bengali" : ""}`}>
                    {t("Committed to digital inclusion across Bangladesh", "সারা বাংলাদেশে ডিজিটাল অন্তর্ভুক্তির প্রতিশ্রুতি")}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Value Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {whyChooseHijiBusy.map((item, index) => (
              <div
                key={item.id}
                className={`p-6 rounded-2xl border border-blue-100 hover:border-brand-sky/50 hover:shadow-card transition-all duration-200 ${
                  index === 0
                    ? "sm:col-span-2 bg-gradient-to-r from-blue-50 via-white to-white"
                    : "bg-surface-page hover:bg-white"
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-blue-100 flex items-center justify-center mb-4 shadow-sm">
                  {whyIconMap[item.icon] ?? <ShieldCheck className="w-6 h-6 text-brand-royal" />}
                </div>
                <h3 className={`text-base font-bold text-brand-royalDark mb-2 ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? (item.bengaliTitle ?? item.title) : item.title}
                </h3>
                <p className={`text-xs sm:text-sm text-ink-muted leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? (item.bengaliDescription ?? item.description) : item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
