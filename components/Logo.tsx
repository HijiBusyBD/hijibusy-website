"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

interface LogoProps {
  className?: string;
  variant?: "dark" | "light";
  showTagline?: boolean;
}

/**
 * HijiBusy Logo — matches Brand Identity Guidelines Board exactly.
 *
 * Primary logo layout (board left panel):
 *   - "HijiBusy" wordmark in Montserrat ExtraBold
 *   - "Hiji" in HijiBusy Blue (#0B2D7B)
 *   - "Busy" in HijiBusy Orange (#FF7A00)
 *   - The dot on the first "i" is replaced by an orange sunburst spark
 *   - Tagline "Work Smarter, Grow Faster." in italic below
 *
 * Secondary / compact logo (board center panel):
 *   - Same wordmark
 *   - Bengali name হিজিবিজি below wordmark
 *   - "Biz & Tech Center" badge
 */
export default function Logo({ className = "", variant = "dark", showTagline = true }: LogoProps) {
  const isLight = variant === "light";
  const { isBengali } = useLanguage();

  const blue = isLight ? "#FFFFFF" : "#0B2D7B";
  const taglineColor = isLight ? "rgb(191,219,254)" : "#6B7A99"; // blue-200 or muted

  return (
    <Link
      href="/"
      className={`inline-flex flex-col items-start gap-0 group focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 rounded-lg ${className}`}
      aria-label="HijiBusy — go to homepage"
    >
      {/* ── Wordmark SVG ─────────────────────────────────────────────── */}
      {/*
        Viewbox: 160 × 38
        "Hiji" (blue) + "Busy" (orange) in Montserrat ExtraBold
        The "i" dot in position ~24,6 is replaced with the spark mark
      */}
      <svg
        viewBox="0 0 160 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-auto"
        aria-hidden="true"
      >
        {/* ── Spark mark — sits above the "i" dot position ── */}
        {/* Orange arc (the board's curved orange stroke above the letters) */}
        <path
          d="M 56 2 Q 68 -3 80 2"
          stroke="#FF7A00"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Central apex dot */}
        <circle cx="68" cy="1.5" r="2.2" fill="#FF7A00" />
        {/* Short sunburst rays */}
        <line x1="68" y1="4"  x2="68" y2="6.5" stroke="#FF7A00" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="61" y1="5"  x2="59.5" y2="7"  stroke="#FF7A00" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="75" y1="5"  x2="76.5" y2="7"  stroke="#FF7A00" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="58" y1="8"  x2="56.5" y2="9.5" stroke="#FFC107" strokeWidth="1"   strokeLinecap="round"/>
        <line x1="78" y1="8"  x2="79.5" y2="9.5" stroke="#FFC107" strokeWidth="1"   strokeLinecap="round"/>

        {/* ── Wordmark text ── */}
        {/* "Hiji" in brand blue */}
        <text
          x="0"
          y="34"
          fontFamily="Montserrat, 'Plus Jakarta Sans', system-ui, sans-serif"
          fontSize="28"
          fontWeight="800"
          letterSpacing="-0.5"
          fill={blue}
        >Hiji</text>
        {/* "Busy" in brand orange */}
        <text
          x="68"
          y="34"
          fontFamily="Montserrat, 'Plus Jakarta Sans', system-ui, sans-serif"
          fontSize="28"
          fontWeight="800"
          letterSpacing="-0.5"
          fill="#FF7A00"
        >Busy</text>
      </svg>

      {/* ── Tagline / descriptor row ─────────────────────────────────── */}
      <div className="flex items-center gap-2 mt-0.5 pl-0.5">
        {showTagline && (
          <span
            className="text-[9px] italic font-semibold tracking-wide"
            style={{ color: taglineColor, fontFamily: "Montserrat, system-ui, sans-serif" }}
          >
            Work Smarter, Grow Faster.
          </span>
        )}
        {isBengali && (
          <span
            className="text-[9px] font-bold font-bengali px-1.5 py-0.5 rounded"
            style={{
              background: isLight ? "rgba(255,122,0,0.15)" : "rgba(11,45,123,0.08)",
              color: isLight ? "#FF7A00" : "#0B2D7B",
            }}
          >
            হিজিবিজি
          </span>
        )}
      </div>
    </Link>
  );
}
