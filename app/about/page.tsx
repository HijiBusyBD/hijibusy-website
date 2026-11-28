import React from "react";
import Link from "next/link";
import { siteConfig, businessCategories } from "@/data/siteData";
import { ShieldCheck, Target, HeartHandshake, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: `About Us | ${siteConfig.name} (${siteConfig.bengaliName})`,
  description: `Learn about HijiBusy (হিজিবিজি) — Bangladesh's integrated Business & Technology Center bridging retail, professional IT service, training, and digital solutions.`,
};

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Hero Banner */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-electric-50 border border-electric-200/60 text-xs font-semibold text-electric-700">
            <span>About HijiBusy</span>
            <span>•</span>
            <span className="font-bengali text-cyan-dark">হিজিবিজি সম্পর্কে জানুন</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-navy-800 tracking-tight leading-tight">
            Building a Modern Technology Hub for Bangladesh
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            HijiBusy is a community-focused technology and digital services center designed to bring technology, products, professional services, and practical education closer to people.
          </p>
        </div>

        {/* Brand Positioning: The 4-in-1 Center */}
        <div className="bg-navy-800 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-electric-600/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl space-y-6">
            <span className="text-xs uppercase tracking-widest text-cyan-accent font-mono font-bold">
              Our Core Identity
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              More than a computer shop. More than a training center.
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              In Bangladesh, customers often struggle with fragmented tech services: one place sells computers but cannot fix complex hardware, another fixes laptops but has no spare parts, a third teaches basic computer courses with outdated slides, and citizen digital applications are done at crowded, unreliable booths.
            </p>
            <p className="text-slate-300 text-base leading-relaxed">
              <strong className="text-white">HijiBusy solves this fragmentation</strong> by integrating technology retail, precision engineering repair, cutting-edge hands-on education, and citizen digital services into a single unified destination.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <span className="px-3 py-1.5 rounded-lg bg-slate-700/60 text-xs font-semibold text-cyan-accent border border-slate-600">
                1. Computer &amp; Tech Store
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-700/60 text-xs font-semibold text-cyan-accent border border-slate-600">
                2. Sales &amp; Service Center
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-700/60 text-xs font-semibold text-cyan-accent border border-slate-600">
                3. Practical Training Center
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-700/60 text-xs font-semibold text-cyan-accent border border-slate-600">
                4. Citizen Digital Services
              </span>
            </div>
          </div>
        </div>

        {/* The 4 Business Pillars Breakdown */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-navy-800">
              Our Four Business Areas
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Every area operates with high professional standards, transparent pricing, and direct customer care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {businessCategories.map((item, idx) => (
              <div key={item.id} className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-electric-600 px-2.5 py-1 rounded bg-electric-50">
                    Pillar 0{idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-cyan-dark">{item.bengaliTitle}</span>
                </div>
                <h3 className="text-xl font-bold text-navy-800">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2">
                  <Link
                    href={item.link}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-electric-600 hover:text-electric-700"
                  >
                    <span>View {item.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Our Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="w-10 h-10 rounded-xl bg-electric-50 text-electric-600 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-navy-800 mb-2">Honesty &amp; Transparency</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              No hidden repair costs, no swapped components, and no deceptive course promises. We prioritize long-term community trust above all.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-dark flex items-center justify-center mb-4">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-navy-800 mb-2">Practical Competency</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We value working code, working hardware, and real skills over theoretical certificates. Our training labs reflect real production setups.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-navy-800 mb-2">Community Empowerment</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We exist to unlock digital possibilities for local students, freelancers, parents, and businesses right here in Bangladesh.
            </p>
          </div>
        </div>

        {/* CTA Strip */}
        <div className="bg-gradient-to-r from-blue-600 to-electric-600 rounded-3xl p-8 sm:p-10 text-white text-center space-y-4 shadow-lg">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Ready to Connect with HijiBusy?
          </h2>
          <p className="text-blue-100 text-sm max-w-xl mx-auto">
            Get in touch directly through our hotline, visit our center, or chat with us on WhatsApp for rapid technical support and course advice.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-white text-electric-700 font-bold text-sm shadow hover:bg-blue-50 transition-colors"
            >
              Chat on WhatsApp ({siteConfig.phoneDisplay})
            </a>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-electric-700 hover:bg-electric-800 text-white font-bold text-sm transition-colors border border-blue-400/40"
            >
              Contact Us Directly
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
