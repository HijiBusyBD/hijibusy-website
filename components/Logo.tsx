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
        viewBox="0 0 220 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-auto"
        aria-hidden="true"
      >
        {/*
          Orange arc — thick smooth swoosh curving from above "H" (x≈10)
          up to peak above the "i" dot (x≈95, y≈4), then back down to x≈170.
          Matches the logo image: a wide arc, thick stroke, rounded caps.
        */}
        <path
          d="M 12 28 Q 95 -8 178 24"
          stroke="#FF7A00"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />

        {/*
          "HijiBusy" wordmark — Montserrat ExtraBold, navy blue.
          All one word, same colour throughout.
          Baseline at y=66 to leave room for the arc above.
        */}
        <text
          x="0"
          y="66"
          fontFamily="Montserrat, 'Plus Jakarta Sans', system-ui, sans-serif"
          fontSize="52"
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
