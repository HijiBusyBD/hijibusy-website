"use client";

import React from "react";
import Link from "next/link";
import { featuredProducts, siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { Laptop, Monitor, Wifi, Keyboard, Network, Wrench, MessageSquare, ArrowRight, Shield } from "lucide-react";

const productIconMap: Record<string, React.ReactNode> = {
  laptop:   <Laptop   className="w-10 h-10 text-brand-royal" />,
  desktop:  <Monitor  className="w-10 h-10 text-brand-royalDark" />,
  router:   <Wifi     className="w-10 h-10 text-brand-sky" />,
  keyboard: <Keyboard className="w-10 h-10 text-ink-body" />,
  switch:   <Network  className="w-10 h-10 text-brand-sky" />,
  tools:    <Wrench   className="w-10 h-10 text-emerald-600" />,
};

export default function ProductShowcase() {
  const { t, isBengali } = useLanguage();

  return (
    <section className="py-20 bg-white" id="products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-brand-sky uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-md border border-brand-sky/20 inline-block mb-3">
              {t("Hardware & Equipment", "হার্ডওয়্যার ও সরঞ্জাম")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-royalDark tracking-tight">
              {t("Products & Technology Supplies", "পণ্য ও প্রযুক্তি সরঞ্জাম")}
            </h2>
            <p className={`text-base text-ink-muted mt-2 ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "From individual laptops and creator workstations to networking switches and precision electronics repair tools, sourced with genuine warranty.",
                "ব্যক্তিগত ল্যাপটপ ও ক্রিয়েটর ওয়ার্কস্টেশন থেকে নেটওয়ার্কিং সুইচ ও ইলেকট্রনিক্স মেরামত টুলস পর্যন্ত — সব আসল ওয়ারেন্টিসহ।"
              )}
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-page hover:bg-blue-50 text-brand-royalDark font-semibold text-sm border border-blue-100 shadow-sm transition-all"
          >
            <span>{t("View Full Catalog", "পুরো ক্যাটালগ দেখুন")}</span>
            <ArrowRight className="w-4 h-4 text-brand-royal" />
          </Link>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-surface-page rounded-2xl p-6 border border-blue-100 hover:border-brand-sky/50 hover:bg-white shadow-card hover:shadow-cardHover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="h-36 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center relative mb-5 transition-colors">
                  {productIconMap[product.imagePlaceholder] ?? <Laptop className="w-10 h-10 text-brand-royal" />}
                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[10px] font-bold text-brand-royalDark px-2 py-0.5 rounded shadow-sm border border-blue-100">
                      {product.badge}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 text-[10px] font-medium text-ink-muted bg-white/80 px-2 py-0.5 rounded">
                    {product.category}
                  </span>
                </div>

                <h3 className="text-base font-bold text-brand-royalDark leading-snug mb-2">{product.name}</h3>
                <p className="text-xs text-ink-muted leading-relaxed mb-4">{product.spec}</p>
              </div>

              <div className="pt-4 border-t border-blue-50 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-xs text-ink-muted">
                  <Shield className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{t("Quality Inspected", "মান যাচাইকৃত")}</span>
                </div>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello HijiBusy, I want to inquire about: " + product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{t("Inquire Availability", "স্টক জিজ্ঞাসা করুন")}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
