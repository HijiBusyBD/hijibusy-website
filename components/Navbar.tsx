"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { navigationLinks, siteConfig } from "@/data/siteData";
import { Menu, X, MessageSquare, Globe, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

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

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-gray-950/95 backdrop-blur-md border-b border-gray-800 shadow-lg"
          : "bg-gray-950 border-b border-gray-800/60"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          <Logo variant="light" />

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navigationLinks.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              const label = isBengali ? item.bengali : item.name;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    active
                      ? "bg-blue-600/15 text-blue-400 font-semibold"
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  } ${isBengali ? "font-bengali text-[14px]" : ""}`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop right actions */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Language switcher */}
            <div
              className="flex items-center bg-gray-800 p-0.5 rounded-full border border-gray-700"
              role="group"
              aria-label="Language selection"
            >
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-200 ${
                  language === "en"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-400 hover:text-gray-200"
                }`}
                aria-pressed={language === "en"}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("bn")}
                className={`px-3 py-1 text-xs font-semibold rounded-full font-bengali transition-all duration-200 ${
                  language === "bn"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-400 hover:text-gray-200"
                }`}
                aria-pressed={language === "bn"}
              >
                বাংলা
              </button>
            </div>

            {/* Primary CTA */}
            <Link
              href="/academy"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all duration-200"
            >
              <span>{t("Explore Academy", "একাডেমি দেখুন")}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile right side */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage(language === "en" ? "bn" : "en")}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-full bg-gray-800 border border-gray-700 text-gray-300"
              aria-label="Toggle language"
            >
              <Globe className="w-3 h-3 text-blue-400" />
              <span className={language === "bn" ? "font-bengali" : ""}>
                {language === "en" ? "বাংলা" : "EN"}
              </span>
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 text-gray-300 hover:text-white rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`lg:hidden bg-gray-950 border-t border-gray-800 px-4 pt-3 pb-6 space-y-1 animate-slideDown${menuOpen ? "" : " hidden"}`}
      >
        {/* Language toggle */}
        <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-gray-900 border border-gray-800 mb-3">
          <span className="text-xs text-gray-400 font-medium">
            {isBengali ? "ভাষা বেছে নিন" : "Select Language"}
          </span>
          <div className="flex items-center bg-gray-800 p-0.5 rounded-full border border-gray-700">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
                language === "en" ? "bg-blue-600 text-white" : "text-gray-400"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage("bn")}
              className={`px-3 py-1 text-xs font-semibold rounded-full font-bengali transition-all ${
                language === "bn" ? "bg-blue-600 text-white" : "text-gray-400"
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>

        {navigationLinks.map((item) => {
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          const label = isBengali ? item.bengali : item.name;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                active
                  ? "bg-blue-600/15 text-blue-400 font-semibold"
                  : "text-gray-300 hover:bg-gray-900 hover:text-white"
              } ${isBengali ? "font-bengali" : ""}`}
            >
              {label}
            </Link>
          );
        })}

        <div className="pt-4 border-t border-gray-800 space-y-2">
          <Link
            href="/academy"
            onClick={() => setMenuOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm"
          >
            <span>{t("Explore Academy", "একাডেমি দেখুন")}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gray-800 text-gray-200 font-semibold text-sm"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>{t("Contact on WhatsApp", "হোয়াটসঅ্যাপে যোগাযোগ করুন")}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
