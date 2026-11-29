"use client";

import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  variant?: "dark" | "light";
  showTagline?: boolean;
}

/**
 * HijiBusy Logo — matches the brand identity image:
 *
 * "HijiBusy" in navy #0B2D7B, Montserrat ExtraBold
 * Orange arc (#FF7A00): thin, asymmetric — starts low-left above "H",
 * rises to a high peak above "ji", descends to above the "B" in "Busy".
 * Tagline "Work Smarter, Grow Faster." in navy italic below, medium size.
 */
export default function Logo({ className = "", variant = "dark", showTagline = true }: LogoProps) {
  const isLight = variant === "light";
  const navyColor = isLight ? "#FFFFFF" : "#0B2D7B";
  const taglineColor = isLight ? "rgba(191,219,254,0.85)" : "#0B2D7B";

  return (
    <Link
      href="/"
      className={`inline-flex flex-col items-start group focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 rounded-lg ${className}`}
      aria-label="HijiBusy — go to homepage"
    >
      {/*
        Viewbox: 280 × 90
        Arc: tall near-semicircle. Both ends at y≈38 (just above cap-height).
        Peak at y=2 (high above letters). Spans from x=4 (left of H) to x=168 (above B).
        strokeWidth=3.5 — medium-thin as in reference image.
      */}
      <svg
        viewBox="0 0 280 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-auto"
        aria-hidden="true"
      >
        {/* Orange arc — tall semicircular arch over H through i */}
        <path
          d="M 4 38 C 4 2, 168 2, 168 38"
          stroke="#FF7A00"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* "HijiBusy" wordmark — all navy, one piece */}
        <text
          x="0"
          y="82"
          fontFamily="Montserrat, 'Plus Jakarta Sans', system-ui, sans-serif"
          fontSize="52"
          fontWeight="800"
          letterSpacing="-1"
          fill={navyColor}
        >HijiBusy</text>
      </svg>

      {/* Tagline — italic navy, prominent size matching reference image */}
      {showTagline && (
        <span
          className="text-[13px] italic font-semibold tracking-wide mt-0.5 pl-0.5"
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
