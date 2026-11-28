import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import { siteConfig, navigationLinks, businessCategories } from "@/data/siteData";
import { Phone, Mail, Globe, MapPin, MessageSquare, ArrowUpRight, Clock, GraduationCap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-royalDark text-blue-100 border-t border-white/5">
      {/* ── CTA Banner ────────────────────────────────────────────────── */}
      <div className="bg-brand-royal border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-brand-orange text-xs font-bold tracking-widest uppercase mb-1">Training &amp; Technology Center</p>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {siteConfig.heroSlogan}
              </h3>
              <p className="text-sm text-blue-200 mt-1 max-w-xl">{siteConfig.heroSubheadline}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp: {siteConfig.phoneDisplay}</span>
              </a>
              <Link
                href="/training"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm transition-colors"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Explore Training</span>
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
            <p className="text-sm text-blue-300 leading-relaxed max-w-sm mt-3">
              HijiBusy (হিজিবিজি) is Bangladesh's integrated Business &amp; Technology Center — bridging technology retail, hardware engineering, practical IT education, and citizen digital services.
            </p>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs space-y-1 max-w-sm">
              <p className="text-brand-orange font-bold">{siteConfig.tagline}</p>
              <p className="text-blue-200 italic">"{siteConfig.mission}"</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-blue-300">
              <Clock className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <span>{siteConfig.workingHours}</span>
            </div>
          </div>

          {/* Pillars */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-4">Our 4 Pillars</h4>
            <ul className="space-y-2.5 text-sm">
              {businessCategories.map((item) => (
                <li key={item.id}>
                  <Link href={item.link} className="text-blue-300 hover:text-brand-orange transition-colors flex items-center justify-between group">
                    <span>{item.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-brand-orange" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-blue-300 hover:text-white transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-4">Contact</h4>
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
                  <span>WhatsApp Chat</span>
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
                <span className="flex items-start gap-2.5 text-blue-300/70 text-xs">
                  <MapPin className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                  <span>
                    Narayanpur Bazar Bus Stand, 1st Floor<br/>
                    Guthia, Wazirpur, Barishal — 8531
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-400">
          <p>&copy; {new Date().getFullYear()} HijiBusy (হিজিবিজি) — {siteConfig.domain}. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <span>Bangladesh Biz &amp; Tech Center</span>
            <span>•</span>
            <span>English &amp; বাংলা</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
