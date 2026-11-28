"use client";

import React, { useState } from "react";
import { siteConfig, catalog, productCategories, type CatalogProduct } from "@/data/siteData";
import {
  Laptop,
  Monitor,
  Wifi,
  Keyboard,
  Network,
  Wrench,
  Search,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  HardDrive,
  Cpu,
  Layers,
} from "lucide-react";


export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredProducts = catalog.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.categorySlug === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.specs.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-electric-50 border border-electric-200/60 text-xs font-semibold text-electric-700">
            <span>Computer &amp; Technology Store</span>
            <span>•</span>
            <span className="font-bengali text-cyan-dark">কম্পিউটার ও প্রযুক্তি স্টোর</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-navy-800 tracking-tight">
            Reliable Technology Products &amp; Supplies
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            We curate genuine computers, laptops, networking equipment, server components, and technician repair tools. All products are backed by authentic warranties and testing.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row items-center gap-4 justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products, specs, components..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-100"
              />
            </div>

            {/* Note regarding pricing & availability */}
            <div className="text-xs text-slate-500 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Real-time availability &amp; customized quotes provided instantly via WhatsApp.</span>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {productCategories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat.slug
                    ? "bg-navy-800 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
            <p className="text-slate-500 text-sm">No products matched your search filter.</p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="mt-3 text-xs font-bold text-electric-600 hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-electric-500/50 shadow-subtle hover:shadow-cardHover transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md">
                      {item.category}
                    </span>
                    {item.badge && (
                      <span className="text-[10px] font-bold text-electric-700 bg-electric-50 border border-electric-200/60 px-2 py-0.5 rounded-md">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-navy-800 leading-snug mb-2">
                    {item.name}
                  </h3>

                  {/* Specs */}
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {item.specs}
                  </p>

                  {/* Warranty Tag */}
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-medium mb-5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{item.warranty}</span>
                  </div>
                </div>

                {/* WhatsApp Direct Inquiry Button */}
                <div className="pt-4 border-t border-slate-100">
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20HijiBusy%20Team%2C%20I%20would%20like%20to%20inquire%20about%20availability%2C%20pricing%20and%20specifications%20for%3A%20${encodeURIComponent(item.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Inquire Price &amp; Availability</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Custom Procurement Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold">
              Looking for a specific component or bulk procurement?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
              We supply custom office desktop fleets, enterprise server equipment, specialized network racks, and maker components upon order.
            </p>
          </div>
          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20HijiBusy%20Team%2C%20I%20have%20a%20custom%20hardware%20procurement%20inquiry.`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-electric-600 hover:bg-electric-500 text-white font-semibold text-xs whitespace-nowrap transition-colors"
          >
            Request Custom Procurement Quote
          </a>
        </div>
      </div>
    </div>
  );
}
