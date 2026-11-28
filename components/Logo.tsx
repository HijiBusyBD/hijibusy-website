"use client";

import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  variant?: "dark" | "light";
  showTagline?: boolean;
}

/**
 * HijiBusy Logo — matches the supplied logo image exactly:
 *
 * - "HijiBusy" wordmark in deep navy #0B2D7B, all one word
 * - Bold rounded sans-serif (Montserrat ExtraBold)
 * - Orange arc (#FF7A00) sweeps from above the "H", peaks above the "i" dot,
 *   then descends back — a thick smooth swoosh over the top-left of the wordmark
 * - No icon, no circle, no colour split — just wordmark + arc
 * - Tagline "Work Smarter, Grow Faster." in small italic below (optional)
 */
export default function Logo({ className = "", variant = "dark", showTagline = true }: LogoProps) {
  const isLight = variant === "light";
  const navyColor = isLight ? "#FFFFFF" : "#0B2D7B";
  const taglineColor = isLight ? "rgba(191,219,254,0.9)" : "#6B7A99";

  return (
    <Link
      href="/"
      className={`inline-flex flex-col items-start group focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 rounded-lg ${className}`}
      aria-label="HijiBusy — go to homepage"
    >
      <svg
        viewBox="0 0 260 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 w-auto"
        aria-hidden="true"
      >
        {/*
          Orange arc — thick smooth swoosh curving from above "H" (x≈12)
          up to peak above the "i" dot (x≈110, y≈2), then back down to x≈210.
          Matches the supplied logo image exactly.
        */}
        <path
          d="M 14 30 Q 112 -4 210 26"
          stroke="#FF7A00"
          strokeWidth="6.5"
          strokeLinecap="round"
          fill="none"
        />

        {/*
          "HijiBusy" wordmark — Montserrat ExtraBold, navy blue.
          fontSize 48 fits within the 260-wide viewBox.
          Baseline at y=70 gives enough room above for the arc.
        */}
        <text
          x="0"
          y="70"
          fontFamily="Montserrat, 'Plus Jakarta Sans', system-ui, sans-serif"
          fontSize="48"
          fontWeight="800"
          letterSpacing="-1"
          fill={navyColor}
        >HijiBusy</text>
      </svg>

      {/* Tagline below — italic, small */}
      {showTagline && (
        <span
          className="text-[9px] italic font-semibold tracking-wide mt-0.5 pl-0.5"
          style={{
            color: taglineColor,
            fontFamily: "Montserrat, system-ui, sans-serif",
          }}
        >
          Work Smarter, Grow Faster.
        </span>
      )}
    </Link>
  );
}
