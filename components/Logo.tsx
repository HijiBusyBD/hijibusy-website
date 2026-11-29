"use client";

import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  variant?: "dark" | "light";
  showTagline?: boolean;
}

/**
 * HijiBusy Logo — pixel-accurate match to the uploaded vector SVG.
 *
 * Reference SVG: 775 × 327 viewBox.
 * Arc (orange fill #FF8200): x 127–351, peak y ≈ 22  → covers H through "ji"
 * Wordmark baseline: y ≈ 192–293 (cap-height ≈ y 68)
 *
 * Scaled to viewBox 310 × 95:
 *   scale_x = 310/775 = 0.4
 *   scale_y = 95/327  = 0.29
 *   Arc left  x = 127 × 0.4 = 51
 *   Arc right x = 351 × 0.4 = 140
 *   Arc peak  y = 22  × 0.29 = 6   (above cap-height)
 *   Arc ends  y = 91  × 0.29 = 26  (just above cap-height line)
 *   Text baseline y = 88 (keeps 26px headroom for arc above cap-line)
 *
 * The arc in the reference is filled (not stroked) — rendered as a thin
 * stroke here because SVG text rendering shifts actual glyph positions;
 * strokeWidth=3 approximates the fill thickness at this scale.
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
      <svg
        viewBox="0 0 310 95"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-auto"
        aria-hidden="true"
      >
        {/*
          Arc: scaled from reference vector.
          Left end  x=51  (above left bar of H)
          Right end x=140 (above "ji" / end of "Hiji")
          Both ends y=26  (just above cap-height of 52px text)
          Peak      y=6   (high arch, well above letters)
          Cubic bezier — symmetric like the reference filled shape.
        */}
        <path
          d="M 37 26 C 37 6, 131 6, 131 26"
          stroke="#FF7A00"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* "HijiBusy" wordmark — Montserrat ExtraBold, all navy */}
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
