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
          Strategy: render "Hiji" and "Busy" separately so we know
          the boundary between them. At fontSize=48, Montserrat ExtraBold:
          "H"  ≈ 36px, "i" ≈ 16px, "j" ≈ 16px, "i" ≈ 16px  → "Hiji" ≈ 84px
          "Busy" starts at x≈84.

          The arc spans from above the RIGHT bar of "H" (x≈30)
          to above the dot of the second "i" in "Hiji" (x≈78),
          peaking at x≈54, y=4.
          It sits entirely over "Hiji" and does not touch "Busy".
        */}

        {/* Orange arc: H right-bar → second i dot, over "Hiji" only */}
        <path
          d="M 30 24 Q 54 4 78 22"
          stroke="#FF7A00"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />

        {/* "Hiji" in navy */}
        <text
          x="0"
          y="70"
          fontFamily="Montserrat, 'Plus Jakarta Sans', system-ui, sans-serif"
          fontSize="48"
          fontWeight="800"
          letterSpacing="-1"
          fill={navyColor}
        >Hiji</text>

        {/* "Busy" in navy, immediately after — x=84 estimated */}
        <text
          x="84"
          y="70"
          fontFamily="Montserrat, 'Plus Jakarta Sans', system-ui, sans-serif"
          fontSize="48"
          fontWeight="800"
          letterSpacing="-1"
          fill={navyColor}
        >Busy</text>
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
