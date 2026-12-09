"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { MessageSquare, Mail, ExternalLink } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const { t, isBengali } = useLanguage();

  const divisions = [
    { label: t("Academy", "একাডেমি"), href: "/academy" },
    { label: t("Automation Lab", "অটোমেশন ল্যাব"), href: "/automation" },
    { label: t("Digital Products", "ডিজিটাল পণ্য"), href: "/digital-products" },
    { label: t("Software", "সফটওয়্যার"), href: "/software" },
    { label: t("Resources", "রিসোর্স"), href: "/resources" },
  ];

  const academy = [
    { label: t("Specializations", "স্পেশালাইজেশন"), href: "/academy" },
    { label: t("Professional Programs", "প্রফেশনাল প্রোগ্রাম"), href: "/academy/programs" },
    { label: t("Course Catalog", "কোর্স ক্যাটালগ"), href: "/academy/courses" },
    { label: t("Learning Paths", "লার্নিং পাথ"), href: "/academy/learning-paths" },
  ];

  const company = [
    { label: t("About", "পরিচিতি"), href: "/about" },
    { label: t("Contact", "যোগাযোগ"), href: "/contact" },
  ];

  const legal = [
    { label: t("Terms of Service", "সেবার শর্তাবলী"), href: "/legal/terms" },
    { label: t("Privacy Policy", "গোপনীয়তা নীতি"), href: "/legal/privacy" },
    { label: t("Refund Policy", "ফেরত নীতি"), href: "/legal/refund" },
    { label: t("Digital Product License", "ডিজিটাল পণ্য লাইসেন্স"), href: "/legal/license" },
  ];

  return (
    <footer className="bg-gray-950 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Logo variant="light" showTagline={false} />
            <p className={`mt-4 text-sm text-gray-400 leading-relaxed max-w-sm ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "AI-native education and digital products. Learn AI engineering, build intelligent systems, and automate everything.",
                "AI-নেটিভ শিক্ষা ও ডিজিটাল পণ্য। AI ইঞ্জিনিয়ারিং শিখুন, বুদ্ধিমান সিস্টেম তৈরি করুন এবং সবকিছু স্বয়ংক্রিয় করুন।"
              )}
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-sm text-gray-300 hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-sm text-gray-300 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                <span>Email</span>
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-sm text-gray-300 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <ExternalLink className="w-4 h-4 text-gray-400" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Divisions */}
          <div>
            <h3 className={`text-sm font-semibold text-gray-200 mb-4 ${isBengali ? "font-bengali" : ""}`}>
              {t("Divisions", "বিভাগসমূহ")}
            </h3>
            <ul className="space-y-2.5">
              {divisions.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-sm text-gray-400 hover:text-blue-400 transition-colors ${isBengali ? "font-bengali" : ""}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academy */}
          <div>
            <h3 className={`text-sm font-semibold text-gray-200 mb-4 ${isBengali ? "font-bengali" : ""}`}>
              {t("Academy", "একাডেমি")}
            </h3>
            <ul className="space-y-2.5">
              {academy.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-sm text-gray-400 hover:text-blue-400 transition-colors ${isBengali ? "font-bengali" : ""}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className={`text-sm font-semibold text-gray-200 mb-4 ${isBengali ? "font-bengali" : ""}`}>
              {t("Company", "প্রতিষ্ঠান")}
            </h3>
            <ul className="space-y-2.5">
              {company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-sm text-gray-400 hover:text-blue-400 transition-colors ${isBengali ? "font-bengali" : ""}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-1"
              >
                <span>{siteConfig.email}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className={`text-sm font-semibold text-gray-200 mb-4 ${isBengali ? "font-bengali" : ""}`}>
              {t("Legal", "আইনি")}
            </h3>
            <ul className="space-y-2.5">
              {legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-sm text-gray-400 hover:text-blue-400 transition-colors ${isBengali ? "font-bengali" : ""}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className={`text-sm text-gray-500 ${isBengali ? "font-bengali" : ""}`}>
            {t(
              `© ${new Date().getFullYear()} HijiBusy. All rights reserved.`,
              `© ${new Date().getFullYear()} হিজিবিজি। সর্বস্বত্ব সংরক্ষিত।`
            )}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/legal/terms" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
              {t("Terms", "শর্তাবলী")}
            </Link>
            <Link href="/legal/privacy" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
              {t("Privacy", "গোপনীয়তা")}
            </Link>
            <Link href="/legal/refund" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
              {t("Refunds", "ফেরত")}
            </Link>
            <p className={`text-xs text-gray-600 ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "Certificates issued by HijiBusy are certificates of course completion.",
                "হিজিবিজি কর্তৃক ইস্যু করা সার্টিফিকেট কোর্স সম্পন্নের সনদ।"
              )}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
