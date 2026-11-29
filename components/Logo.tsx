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
        Viewbox: 280 × 80
        Text baseline at y=72, font-size=52.
        Arc is a cubic bezier (C command) for the asymmetric rise-high-then-fall shape.

        Arc path explanation:
        M  8 42        — start: low-left, above the left stroke of "H"
        C 40  0        — first control point: pulls the curve steeply upward
          120  0       — second control point: holds the peak above "ji"
          162 24       — end: above the capital "B", higher than the start

        strokeWidth="4" — thin arc as seen in the image
      */}
      <svg
        viewBox="0 0 280 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-auto"
        aria-hidden="true"
      >
        {/* Orange arc — asymmetric cubic bezier */}
        <path
          d="M 8 42 C 40 0, 120 0, 162 24"
          stroke="#FF7A00"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        {/* "HijiBusy" wordmark — all navy, one piece */}
        <text
          x="0"
          y="72"
          fontFamily="Montserrat, 'Plus Jakarta Sans', system-ui, sans-serif"
          fontSize="52"
          fontWeight="800"
          letterSpacing="-1"
          fill={navyColor}
        >HijiBusy</text>
      </svg>

      {/* Tagline — italic navy, medium size, matches image */}
      {showTagline && (
        <span
          className="text-[11px] italic font-semibold tracking-wide -mt-0.5 pl-0.5"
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
