"use client";

import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import { siteConfig, navigationLinks, businessCategories } from "@/data/siteData";
import { Phone, Mail, Globe, MapPin, MessageSquare, ArrowUpRight, Clock, GraduationCap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const navBengali: Record<string, string> = {
  "/": "হোম",
  "/about": "আমাদের সম্পর্কে",
  "/products": "পণ্যসমূহ",
  "/services": "সেবাসমূহ",
  "/training": "প্রশিক্ষণ",
  "/digital-services": "ডিজিটাল সেবা",
  "/contact": "যোগাযোগ",
};

export default function Footer() {
  const { t, isBengali } = useLanguage();
  return (
    <footer className="bg-brand-royalDark text-blue-100 border-t border-white/5">
      {/* ── CTA Banner ────────────────────────────────────────────────── */}
      <div className="bg-brand-royal border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-brand-orange text-xs font-bold tracking-widest uppercase mb-1">
                {t("Training & Technology Center", "ট্রেনিং ও প্রযুক্তি কেন্দ্র")}
              </p>
              <h3 className={`text-xl sm:text-2xl font-bold text-white ${isBengali ? "font-bengali" : ""}`}>
                {t(siteConfig.heroSlogan, siteConfig.bengaliSlogan)}
              </h3>
              <p className={`text-sm text-blue-200 mt-1 max-w-xl ${isBengali ? "font-bengali" : ""}`}>
                {t(siteConfig.heroSubheadline, siteConfig.bengaliHeroSubheadline ?? siteConfig.heroSubheadline)}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t(`WhatsApp: ${siteConfig.phoneDisplay}`, `হোয়াটসঅ্যাপ: ${siteConfig.phoneDisplay}`)}</span>
              </a>
              <Link
                href="/training"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm transition-colors"
              >
                <GraduationCap className="w-4 h-4" />
                <span>{t("Explore Training", "প্রশিক্ষণ কার্যক্রম দেখুন")}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main columns ──────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand col */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="light" />
            <p className={`text-sm text-blue-300 leading-relaxed max-w-sm mt-3 ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "HijiBusy (হিজিবিজি) is Bangladesh's integrated Business & Technology Center — bridging technology retail, hardware engineering, practical IT education, and citizen digital services.",
                "হিজিবিজি বাংলাদেশের একটি সমন্বিত ব্যবসা ও প্রযুক্তি কেন্দ্র—প্রযুক্তিপণ্য, হার্ডওয়্যার মেরামত, ব্যবহারিক আইটি শিক্ষা এবং নাগরিক ডিজিটাল সেবার সমন্বিত ঠিকানা।"
              )}
            </p>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs space-y-1 max-w-sm">
              <p className="text-brand-orange font-bold">{t(siteConfig.tagline, siteConfig.bengaliTagline)}</p>
              <p className={`text-blue-200 italic ${isBengali ? "font-bengali not-italic" : ""}`}>
                &ldquo;{t(siteConfig.mission, siteConfig.bengaliMission ?? siteConfig.mission)}&rdquo;
              </p>
            </div>
            <div className={`flex items-center gap-2 text-xs text-blue-300 ${isBengali ? "font-bengali" : ""}`}>
              <Clock className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <span>{t(siteConfig.workingHours, siteConfig.bengaliWorkingHours ?? siteConfig.workingHours)}</span>
            </div>
          </div>

          {/* Pillars */}
          <div>
            <h4 className={`text-white text-xs font-bold tracking-widest uppercase mb-4 ${isBengali ? "font-bengali normal-case" : ""}`}>
              {t("Our 4 Pillars", "আমাদের ৪টি স্তম্ভ")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {businessCategories.map((item) => (
                <li key={item.id}>
                  <Link href={item.link} className={`text-blue-300 hover:text-brand-orange transition-colors flex items-center justify-between group ${isBengali ? "font-bengali" : ""}`}>
                    <span>{isBengali ? (item.bengaliTitle ?? item.title) : item.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-brand-orange" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className={`text-white text-xs font-bold tracking-widest uppercase mb-4 ${isBengali ? "font-bengali normal-case" : ""}`}>
              {t("Navigation", "নেভিগেশন")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`text-blue-300 hover:text-white transition-colors ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? (navBengali[link.href] ?? link.name) : link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={`text-white text-xs font-bold tracking-widest uppercase mb-4 ${isBengali ? "font-bengali normal-case" : ""}`}>
              {t("Contact", "যোগাযোগ")}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`tel:${siteConfig.phone}`} className="flex items-start gap-2.5 text-blue-300 hover:text-white transition-colors">
                  <Phone className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 text-emerald-400 hover:text-emerald-300 transition-colors">
                  <MessageSquare className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{t("WhatsApp Chat", "হোয়াটসঅ্যাপ চ্যাট")}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-start gap-2.5 text-blue-300 hover:text-white transition-colors">
                  <Mail className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <span className="flex items-start gap-2.5 text-blue-300">
                  <Globe className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
                  <span>{siteConfig.domain}</span>
                </span>
              </li>
              <li>
                <span className={`flex items-start gap-2.5 text-blue-300/70 text-xs ${isBengali ? "font-bengali" : ""}`}>
                  <MapPin className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                  <span>
                    {isBengali ? (
                      <>নারায়ণপুর বাজার বাসস্ট্যান্ড, ১ম তলা<br/>গুঠিয়া, উজিরপুর, বরিশাল — ৮৫৩১</>
                    ) : (
                      <>Narayanpur Bazar Bus Stand, 1st Floor<br/>Guthia, Wazirpur, Barishal — 8531</>
                    )}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-400">
          <p className={isBengali ? "font-bengali" : ""}>
            {isBengali
              ? `© ${new Date().getFullYear()} HijiBusy (হিজিবিজি) — ${siteConfig.domain}। সর্বস্বত্ব সংরক্ষিত।`
              : `© ${new Date().getFullYear()} HijiBusy (হিজিবিজি) — ${siteConfig.domain}. All rights reserved.`}
          </p>
          <div className={`flex items-center gap-3 ${isBengali ? "font-bengali" : ""}`}>
            <span>{t("Bangladesh Biz & Tech Center", "বাংলাদেশ ব্যবসা ও প্রযুক্তি কেন্দ্র")}</span>
            <span>•</span>
            <span>English &amp; বাংলা</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
