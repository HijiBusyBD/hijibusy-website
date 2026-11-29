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
        viewBox: 310 × 95
        Font-size 52 → "HijiBusy" ≈ 295px wide at Montserrat ExtraBold
        Text baseline y=88, leaving 36px above for the arc peak at y=4.
        Arc: M 2 36 C 2 4, 200 4, 200 36
          — both ends at y=36 (just above cap-line of 52px text ≈ cap-height ~37px)
          — peak at y=4 (tall arch, well above letters)
          — right end at x=200 ≈ above the "B" in "Busy" (≈67% of word width)
        strokeWidth=3.5 — thin as in reference
      */}
      <svg
        viewBox="0 0 310 95"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-auto"
        aria-hidden="true"
      >
        {/*
          Asymmetric arc matching reference exactly:
          - Starts at the right bar of "H" at cap-height level (x=28, y=36)
          - Peaks high above the "i" dot (control points pull to y=0)
          - Ends just above the "B" capital (x=108, y=20) — higher than start
          - Left side steep, right side gentle — the brand swoosh shape
        */}
        <path
          d="M 28 36 C 28 0, 90 0, 108 20"
          stroke="#FF7A00"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        {/* "HijiBusy" wordmark — all navy */}
        <text
          x="0"
          y="88"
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
