import React from "react";
import Link from "next/link";
import { featuredProducts, siteConfig } from "@/data/siteData";
import { Laptop, Monitor, Wifi, Keyboard, Network, Wrench, MessageSquare, ArrowRight, Shield } from "lucide-react";

const productIconMap: Record<string, React.ReactNode> = {
  laptop: <Laptop className="w-10 h-10 text-brand-royal" />,
  desktop: <Monitor className="w-10 h-10 text-brand-royalDark" />,
  router: <Wifi className="w-10 h-10 text-brand-sky" />,
  keyboard: <Keyboard className="w-10 h-10 text-slate-700" />,
  switch: <Network className="w-10 h-10 text-brand-sky" />,
  tools: <Wrench className="w-10 h-10 text-emerald-600" />,
};

export default function ProductShowcase() {
  return (
    <section className="py-20 bg-white" id="products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-brand-sky uppercase tracking-widest bg-brand-skyLight px-3 py-1 rounded-md border border-brand-sky/20 inline-block mb-3">
              Hardware &amp; Equipment
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-royalDark tracking-tight">
              Products &amp; Technology Supplies
            </h2>
            <p className="text-base text-slate-600 mt-2">
              From individual laptops and creator workstations to networking switches and precision electronics repair tools, sourced with genuine warranty.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-muted hover:bg-slate-100 text-brand-royalDark font-semibold text-sm border border-slate-200 shadow-sm transition-all"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-4 h-4 text-brand-royal" />
          </Link>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-surface-muted rounded-2xl p-6 border border-slate-200 hover:border-brand-sky/50 hover:bg-white shadow-subtle hover:shadow-cardHover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Visual Placeholder Header */}
                <div className="h-36 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center relative mb-5 transition-colors">
                  <div>
                    {productIconMap[product.imagePlaceholder] ?? <Laptop className="w-10 h-10 text-brand-royal" />}
                  </div>
                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[10px] font-bold text-brand-royalDark px-2 py-0.5 rounded shadow-sm border border-slate-200">
                      {product.badge}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 text-[10px] font-medium text-slate-400 bg-white/80 px-2 py-0.5 rounded">
                    {product.category}
                  </span>
                </div>

                <h3 className="text-base font-bold text-brand-royalDark leading-snug mb-2">
                  {product.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {product.spec}
                </p>
              </div>

              {/* Inquiry Action */}
              <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Shield className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Quality Inspected</span>
                </div>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20HijiBusy%20Team%2C%20I%20would%20like%20to%20inquire%20about%20availability%20and%20pricing%20for%3A%20${encodeURIComponent(product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Inquire Availability</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
