"use client";

import React, { useState } from "react";
import { siteConfig, catalog, productCategories } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import {
  Search,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export default function ProductsPage() {
  const { isBengali, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categoryBnMap: Record<string, string> = {
    "Computers & Laptops":          "কম্পিউটার ও ল্যাপটপ",
    "Accessories & Peripherals":    "অ্যাক্সেসরিজ ও পেরিফেরাল",
    "Networking & Server":          "নেটওয়ার্কিং ও সার্ভার",
    "Tools & Components":           "টুলস ও কম্পোনেন্ট",
    "Mobile & Gadgets":             "মোবাইল ও গ্যাজেট",
  };

  const filteredProducts = catalog.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.categorySlug === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.specs.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* ── Header ── */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-brand-royal">
            <span>{t("Computer & Technology Store", "কম্পিউটার ও প্রযুক্তি স্টোর")}</span>
            <span>•</span>
            <span className="font-bengali text-brand-orange">প্রযুক্তি পণ্য</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-royal tracking-tight">
            {t("Reliable Technology Products & Supplies", "বিশ্বস্ত প্রযুক্তি পণ্য ও সরঞ্জাম")}
          </h1>
          <p className={`text-base text-ink-muted leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
            {t(
              "We curate genuine computers, laptops, networking equipment, server components, and technician repair tools. All products are backed by authentic warranties and testing.",
              "আমরা আসল কম্পিউটার, ল্যাপটপ, নেটওয়ার্কিং সরঞ্জাম, সার্ভার কম্পোনেন্ট এবং টেকনিশিয়ান টুলস সরবরাহ করি। সব পণ্যে প্রামাণিক ওয়ারেন্টি ও পরীক্ষা করা হয়।"
            )}
          </p>
        </div>

        {/* ── Filter & Search ── */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-blue-100 shadow-card space-y-4">
          <div className="flex flex-col md:flex-row items-center gap-4 justify-between">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t("Search products, specs...", "পণ্য বা স্পেসিফিকেশন খুঁজুন...")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-blue-100 focus:outline-none focus:border-brand-orange"
              />
            </div>
            <div className="text-xs text-ink-muted flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>{t("Real-time availability & quotes via WhatsApp.", "হোয়াটসঅ্যাপে তাৎক্ষণিক দাম ও স্টক জানুন।")}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {productCategories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat.slug
                    ? "bg-brand-royal text-white shadow-sm"
                    : "bg-blue-50 text-ink-body hover:bg-blue-100"
                } ${isBengali ? "font-bengali" : ""}`}
              >
                {isBengali ? cat.labelBn : cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Products Grid ── */}
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-blue-100">
            <p className="text-ink-muted text-sm">
              {t("No products matched your search filter.", "কোনো পণ্য পাওয়া যায়নি।")}
            </p>
            <button
              onClick={() => { setSelectedCategory("all"); setSearchQuery(""); }}
              className="mt-3 text-xs font-bold text-brand-orange hover:underline"
            >
              {t("Reset filters", "ফিল্টার রিসেট করুন")}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 border border-blue-100 hover:border-brand-royal/40 shadow-card hover:shadow-cardHover transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-[11px] font-semibold text-ink-muted bg-blue-50 px-2.5 py-0.5 rounded-md ${isBengali ? "font-bengali" : ""}`}>
                      {isBengali ? (categoryBnMap[item.category] ?? item.category) : item.category}
                    </span>
                    {item.badge && (
                      <span className="text-[10px] font-bold text-brand-orange bg-orange-50 border border-orange-100 px-2 py-0.5 rounded-md">
                        {t(item.badge, item.badge)}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-brand-royal leading-snug mb-2">{item.name}</h3>
                  <p className="text-xs text-ink-muted leading-relaxed mb-4">{item.specs}</p>
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-medium mb-5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{item.warranty}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-blue-50">
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello HijiBusy, I want to inquire about: " + item.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{t("Inquire Price & Availability", "দাম ও স্টক জিজ্ঞাসা করুন")}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Custom Procurement Banner ── */}
        <div className="bg-brand-royalDark text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold">
              {t(
                "Looking for a specific component or bulk procurement?",
                "নির্দিষ্ট কম্পোনেন্ট বা বাল্ক অর্ডার দরকার?"
              )}
            </h3>
            <p className={`text-xs sm:text-sm text-blue-300 max-w-xl ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "We supply custom office desktop fleets, enterprise server equipment, specialized network racks, and maker components upon order.",
                "কাস্টম অফিস ডেস্কটপ, এন্টারপ্রাইজ সার্ভার, নেটওয়ার্ক র‍্যাক এবং মেকার কম্পোনেন্ট অর্ডারে সরবরাহ করা হয়।"
              )}
            </p>
          </div>
          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello HijiBusy Team, I have a custom hardware procurement inquiry.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-semibold text-xs whitespace-nowrap transition-colors"
          >
            {t("Request Custom Procurement Quote", "কাস্টম কোটেশন চান")}
          </a>
        </div>

      </div>
    </div>
  );
}
