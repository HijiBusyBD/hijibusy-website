import React from "react";
import { whyChooseHijiBusy } from "@/data/siteData";
import { Layers, Cpu, ShieldCheck, HeartHandshake, Users } from "lucide-react";

const whyIconMap: Record<string, React.ReactNode> = {
  Layers: <Layers className="w-6 h-6 text-brand-sky" />,
  Cpu: <Cpu className="w-6 h-6 text-brand-sky" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
  HeartHandshake: <HeartHandshake className="w-6 h-6 text-rose-500" />,
  Users: <Users className="w-6 h-6 text-brand-royal" />,
};

export default function WhyUsSection() {
  return (
    <section className="py-20 bg-white" id="why-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold text-brand-sky uppercase tracking-widest bg-brand-skyLight px-3 py-1 rounded-md border border-brand-sky/20 inline-block">
              Why HijiBusy?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-royalDark tracking-tight leading-tight">
              Designed Around Real People and Practical Needs
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              We started HijiBusy because technology in Bangladesh is often too theoretical, scattered across untrustworthy shops, or overly complex.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              By combining genuine hardware, transparent repairs, industry-level skill coaching, and everyday digital services in one modern center, we provide a hub you can depend on.
            </p>
            <div className="pt-3">
              <div className="inline-flex items-center gap-3 p-4 rounded-xl bg-brand-skyLight border border-brand-sky/20">
                <span className="text-2xl">🇧🇩</span>
                <div className="text-xs">
                  <div className="font-bold text-brand-royalDark">Community-First Technology Hub</div>
                  <div className="text-slate-500">Committed to digital inclusion across Bangladesh</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Value Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {whyChooseHijiBusy.map((item, index) => (
              <div
                key={item.id}
                className={`p-6 rounded-2xl border border-slate-200 hover:border-brand-sky/50 hover:shadow-card transition-all duration-200 ${
                  index === 0
                    ? "sm:col-span-2 bg-gradient-to-r from-brand-skyLight via-white to-white"
                    : "bg-surface-muted hover:bg-white"
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center mb-4 shadow-subtle">
                  {whyIconMap[item.icon] ?? <ShieldCheck className="w-6 h-6 text-brand-royal" />}
                </div>
                <h3 className="text-base font-bold text-brand-royalDark mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
