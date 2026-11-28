"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/siteData";
import { MessageSquare, X } from "lucide-react";

export default function WhatsAppFloating() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Tooltip card — toggle on click/tap, hover on desktop */}
      {showTooltip && (
        <div className="mb-3 p-4 bg-white rounded-2xl shadow-xl border border-slate-200 max-w-xs animate-fadeIn text-xs text-slate-700">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-1.5 font-bold text-slate-900">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>HijiBusy Support</span>
            </div>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-slate-400 hover:text-slate-600 p-0.5"
              aria-label="Close WhatsApp prompt"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-slate-600 mb-2 leading-relaxed">
            Need computer repair, products, training details, or digital application support? Chat with us directly on WhatsApp!
          </p>
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors"
          >
            Start WhatsApp Chat
          </a>
        </div>
      )}

      {/* Main floating button — click/tap toggles tooltip; actual WhatsApp link is inside tooltip */}
      <button
        type="button"
        onClick={() => setShowTooltip(!showTooltip)}
        onMouseEnter={() => setShowTooltip(true)}
        className="group relative flex items-center gap-2.5 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
        aria-label="Open WhatsApp chat with HijiBusy"
        aria-expanded={showTooltip}
      >
        <div className="relative">
          <MessageSquare className="w-5 h-5 fill-white/20" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-300 rounded-full border-2 border-emerald-600"></span>
        </div>
        <span className="text-sm font-semibold pr-1 hidden sm:inline-block">
          Chat on WhatsApp
        </span>
      </button>
    </div>
  );
}
