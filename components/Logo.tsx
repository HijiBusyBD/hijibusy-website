import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  variant?: "dark" | "light";
  showTagline?: boolean;
}

export default function Logo({ className = "", variant = "dark", showTagline = true }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 rounded-lg ${className}`}
      aria-label="HijiBusy — go to homepage"
    >
      {/*
        Logo icon — matches Brand Identity Guidelines Board:
        - Blue circle base
        - White "B" letterform suggestion (vertical strokes)
        - Orange sunburst rays at top (the "spark" on the i/B)
        - Yellow accent dot at apex
      */}
      <div className="relative w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full bg-brand-blue shadow-sm group-hover:scale-105 transition-transform duration-200">
        <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Orange sunburst rays — matches board's spark mark */}
          <line x1="20" y1="4"  x2="20" y2="1"  stroke="#FF7A00" strokeWidth="2" strokeLinecap="round"/>
          <line x1="27" y1="6"  x2="29" y2="4"  stroke="#FF7A00" strokeWidth="2" strokeLinecap="round"/>
          <line x1="13" y1="6"  x2="11" y2="4"  stroke="#FF7A00" strokeWidth="2" strokeLinecap="round"/>
          <line x1="31" y1="12" x2="33" y2="11" stroke="#FFC107" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="9"  y1="12" x2="7"  y2="11" stroke="#FFC107" strokeWidth="1.5" strokeLinecap="round"/>
          {/* White H / B letterform */}
          <rect x="12" y="13" width="5"  height="18" rx="2.5" fill="white"/>
          <rect x="23" y="13" width="5"  height="18" rx="2.5" fill="white"/>
          <rect x="12" y="19" width="16" height="6"  rx="2.5" fill="white"/>
          {/* Orange apex dot — the brand spark */}
          <circle cx="20" cy="8" r="2.5" fill="#FF7A00"/>
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-tight">
        <div className="flex items-baseline gap-1">
          <span className={`text-[1.25rem] font-extrabold tracking-tight leading-none ${isLight ? "text-white" : "text-brand-blue"}`}>
            Hiji<span className="text-brand-orange">Busy</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className={`text-[8.5px] font-bold tracking-widest uppercase ${isLight ? "text-blue-200" : "text-brand-blue/55"}`}>
            Biz &amp; Tech Center
          </span>
          {showTagline && (
            <span className="text-[9px] font-bold px-1 py-0 rounded bg-brand-orange/10 text-brand-orange border border-brand-orange/20 leading-tight font-bengali">
              হিজিবিজি
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
