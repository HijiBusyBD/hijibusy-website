"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { navigationLinks, siteConfig } from "@/data/siteData";
import { Menu, X, MessageSquare, PhoneCall, Globe, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const navBengali: Record<string, string> = {
  "/": "হোম",
  "/about": "পরিচিতি",
  "/products": "পণ্যসমূহ",
  "/services": "সার্ভিসেস",
  "/training": "ট্রেনিং",
  "/digital-services": "ডিজিটাল সেবা",
  "/contact": "যোগাযোগ",
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, isBengali, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-200 ${scrolled ? "shadow-topbar bg-white/97 backdrop-blur-md" : "bg-white"} border-b border-blue-100`}>

      {/* ── Top utility bar ───────────────────────────────────────────── */}
      <div className="bg-brand-royal text-white text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between">
          <span className="text-blue-200">
            <span className="font-bold text-brand-orange">{siteConfig.name}</span>
            {" "}— {t(siteConfig.tagline, siteConfig.bengaliTagline)}
          </span>
          <div className="flex items-center gap-5">
            <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-1.5 text-blue-100 hover:text-white transition-colors">
              <PhoneCall className="w-3.5 h-3.5 text-brand-orange" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 transition-colors font-medium">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{t("WhatsApp Support", "হোয়াটসঅ্যাপ সহায়তা")}</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── Main navbar ───────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">

          <Logo />

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {navigationLinks.map((item) => {
              const active = pathname === item.href;
              const label = isBengali ? (navBengali[item.href] ?? item.name) : item.name;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    active
                      ? "bg-brand-royal text-white font-semibold"
                      : "text-ink-body hover:text-brand-royal hover:bg-blue-50"
                  } ${isBengali ? "font-bengali text-[15px]" : ""}`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop right actions */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Language switcher */}
            <div className="flex items-center bg-gray-100 p-0.5 rounded-full border border-gray-200" role="group" aria-label="Language selection">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-200 ${language === "en" ? "bg-brand-royal text-white shadow-sm" : "text-ink-muted hover:text-ink-dark"}`}
                aria-pressed={language === "en"}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("bn")}
                className={`px-3 py-1 text-xs font-semibold rounded-full font-bengali transition-all duration-200 ${language === "bn" ? "bg-brand-royal text-white shadow-sm" : "text-ink-muted hover:text-ink-dark"}`}
                aria-pressed={language === "bn"}
              >
                বাংলা
              </button>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-all duration-200"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t("WhatsApp Us", "হোয়াটসঅ্যাপ")}</span>
            </a>
          </div>

          {/* Mobile right side */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage(language === "en" ? "bn" : "en")}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-full bg-gray-100 border border-gray-200 text-ink-body"
              aria-label="Toggle language"
            >
              <Globe className="w-3 h-3 text-brand-royal" />
              <span className={language === "bn" ? "font-bengali" : ""}>{language === "en" ? "বাংলা" : "EN"}</span>
            </button>

            <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="p-2 text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100 sm:hidden" aria-label="WhatsApp">
              <MessageSquare className="w-5 h-5" />
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 text-ink-body hover:text-brand-royal rounded-lg hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-brand-royal"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile drawer ─────────────────────────────────────────────── */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`lg:hidden bg-white border-t border-blue-100 px-4 pt-3 pb-6 space-y-1 animate-slideDown${menuOpen ? "" : " hidden"}`}
      >
        {/* Language toggle in drawer */}
        <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-blue-50 border border-blue-100 mb-3">
          <span className="text-xs text-ink-muted font-medium">{isBengali ? "ভাষা বেছে নিন" : "Select Language"}</span>
          <div className="flex items-center bg-white p-0.5 rounded-full border border-gray-200 shadow-sm">
            <button type="button" onClick={() => setLanguage("en")} className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${language === "en" ? "bg-brand-royal text-white" : "text-ink-muted"}`}>English</button>
            <button type="button" onClick={() => setLanguage("bn")} className={`px-3 py-1 text-xs font-semibold rounded-full font-bengali transition-all ${language === "bn" ? "bg-brand-royal text-white" : "text-ink-muted"}`}>বাংলা</button>
          </div>
        </div>

        {navigationLinks.map((item) => {
          const active = pathname === item.href;
          const label = isBengali ? (navBengali[item.href] ?? item.name) : item.name;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${active ? "bg-brand-royal text-white font-semibold" : "text-ink-dark hover:bg-blue-50 hover:text-brand-royal"} ${isBengali ? "font-bengali" : ""}`}
            >
              {label}
            </Link>
          );
        })}

        <div className="pt-4 border-t border-gray-100 space-y-2">
          <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm shadow-sm">
            <MessageSquare className="w-5 h-5" />
            <span>{t(`Chat on WhatsApp (${siteConfig.phoneDisplay})`, `হোয়াটসঅ্যাপ: ${siteConfig.phoneDisplay}`)}</span>
          </a>
          <a href={`tel:${siteConfig.phone}`} className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gray-100 text-ink-dark font-semibold text-sm hover:bg-gray-200">
            <PhoneCall className="w-4 h-4 text-brand-royal" />
            <span>{t("Call Us: ", "কল করুন: ")}{siteConfig.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
