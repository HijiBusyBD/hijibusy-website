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
 * HijiBusy Logo — built from the uploaded vector reference SVG.
 *
 * Both the wordmark paths and the arc path come from the same 775×327
 * coordinate space, so the arc is permanently aligned regardless of font
 * loading. The tagline glyphs (y ≈ 250-300) are excluded; tagline is
 * rendered as HTML below the SVG so it benefits from Montserrat when loaded.
 *
 * Color overrides:
 *   dark  variant: navy   #0B2D7B  (brand guideline; reference uses #08286B)
 *   light variant: white  #FFFFFF
 *   arc always: brand orange #FF7A00
 */
export default function Logo({ className = "", variant = "dark", showTagline = true }: LogoProps) {
  const isLight = variant === "light";
  const navyColor = isLight ? "#FFFFFF" : "#0B2D7B";
  const taglineColor = isLight ? "rgba(191,219,254,0.85)" : "#0B2D7B";
  const { isBengali } = useLanguage();
  const taglineText = isBengali
    ? "কাজ হোক আরও সহজ, অগ্রগতি হোক আরও দ্রুত।"
    : "Work Smarter, Grow Faster.";

  return (
    <Link
      href="/"
      className={`inline-flex group focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 rounded-lg ${className}`}
      aria-label="HijiBusy — go to homepage"
    >
      <svg
        viewBox="37 20 704 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-12 w-auto"
        aria-hidden="true"
      >
        {/* Orange arc — exact path from reference SVG, color updated to brand orange */}
        <path
          d="M 351,49 L 342,43 L 340,43 L 330,37 L 323,35 L 321,33 L 318,33 L 315,31 L 312,31 L 309,29 L 305,29 L 302,27 L 294,25 L 288,25 L 283,23 L 267,23 L 266,22 L 239,23 L 234,25 L 228,25 L 224,27 L 220,27 L 216,29 L 212,29 L 209,31 L 206,31 L 203,33 L 200,33 L 198,35 L 191,37 L 189,39 L 187,39 L 185,41 L 183,41 L 181,43 L 179,43 L 177,45 L 175,45 L 149,62 L 143,68 L 141,68 L 127,83 L 126,90 L 129,91 L 136,84 L 143,80 L 145,80 L 147,78 L 149,78 L 151,76 L 153,76 L 158,72 L 160,72 L 162,70 L 164,70 L 166,68 L 168,68 L 170,66 L 180,62 L 182,60 L 185,60 L 205,52 L 233,45 L 240,45 L 247,43 L 273,42 L 274,41 L 290,41 L 291,42 L 302,42 L 303,43 L 318,43 L 319,44 L 331,45 L 347,50 L 351,50 Z"
          fill="#FF7A00"
        />

        {/* Wordmark glyphs — exact paths from reference SVG, color updated to brand navy */}
        <g fill={navyColor} fillRule="evenodd">
          <path d="M 38,69 L 37,71 L 37,188 L 38,191 L 40,192 L 66,192 L 69,189 L 69,142 L 70,141 L 125,141 L 127,143 L 127,189 L 130,192 L 154,192 L 156,191 L 157,189 L 157,81 L 156,80 L 153,81 L 146,86 L 144,86 L 129,95 L 126,98 L 126,105 L 127,106 L 126,107 L 127,108 L 126,112 L 127,114 L 125,116 L 70,116 L 68,113 L 69,112 L 69,70 L 68,68 L 42,67 Z M 182,100 L 179,103 L 179,190 L 181,192 L 205,192 L 209,188 L 209,103 L 206,100 Z M 205,68 L 199,68 L 187,78 L 183,80 L 181,83 L 182,87 L 190,92 L 199,92 L 204,90 L 209,85 L 211,81 L 210,74 Z M 257,100 L 235,100 L 231,103 L 231,147 L 230,148 L 231,151 L 231,166 L 230,167 L 231,171 L 231,176 L 230,177 L 231,195 L 229,198 L 229,201 L 225,205 L 214,206 L 208,204 L 205,206 L 200,221 L 200,224 L 206,228 L 212,230 L 220,230 L 221,231 L 234,230 L 237,228 L 240,228 L 247,224 L 252,219 L 258,208 L 259,193 L 260,192 L 260,104 Z M 285,100 L 281,104 L 281,188 L 284,192 L 307,192 L 310,190 L 310,102 L 308,100 Z M 294,62 L 288,64 L 284,67 L 280,75 L 280,80 L 284,88 L 292,92 L 300,92 L 306,89 L 310,85 L 312,79 L 312,75 L 310,69 L 306,65 Z M 233,66 L 229,72 L 229,81 L 231,86 L 234,89 L 241,92 L 249,92 L 258,87 L 261,82 L 262,76 L 260,70 L 257,66 L 250,62 L 240,62 Z M 334,68 L 333,69 L 333,189 L 334,191 L 336,192 L 397,192 L 398,191 L 404,191 L 408,189 L 411,189 L 421,185 L 429,179 L 434,173 L 437,166 L 437,161 L 438,160 L 437,148 L 433,140 L 426,133 L 419,129 L 416,129 L 414,127 L 424,120 L 431,107 L 432,95 L 430,88 L 425,80 L 419,75 L 411,71 L 400,68 Z M 362,93 L 364,90 L 391,90 L 394,91 L 402,99 L 401,110 L 396,115 L 391,117 L 366,117 L 365,118 L 363,116 L 363,94 Z M 362,141 L 364,139 L 396,140 L 399,141 L 407,149 L 406,161 L 400,167 L 395,169 L 364,169 L 362,167 Z M 452,100 L 450,102 L 450,165 L 453,176 L 457,183 L 464,189 L 472,193 L 476,193 L 477,194 L 497,193 L 507,188 L 513,183 L 515,190 L 517,192 L 540,192 L 542,190 L 542,102 L 539,100 L 515,100 L 512,104 L 513,106 L 513,111 L 512,112 L 512,119 L 513,120 L 512,122 L 513,155 L 510,162 L 506,166 L 500,169 L 488,169 L 481,163 L 479,158 L 479,102 L 478,100 Z M 582,98 L 568,104 L 560,112 L 558,115 L 555,126 L 556,135 L 560,143 L 567,149 L 582,155 L 587,155 L 603,159 L 607,163 L 607,167 L 603,171 L 600,172 L 585,172 L 574,169 L 564,164 L 562,164 L 555,176 L 553,183 L 563,189 L 566,189 L 576,193 L 582,193 L 583,194 L 604,194 L 605,193 L 609,193 L 620,189 L 626,185 L 632,179 L 636,169 L 636,158 L 630,147 L 624,142 L 609,136 L 605,136 L 589,132 L 585,129 L 583,125 L 588,120 L 596,118 L 611,120 L 622,125 L 626,121 L 632,109 L 632,106 L 627,103 L 612,98 L 602,98 L 601,97 Z M 640,100 L 639,101 L 639,104 L 644,114 L 644,117 L 646,119 L 648,126 L 650,128 L 652,135 L 656,142 L 658,149 L 660,151 L 665,166 L 675,188 L 675,194 L 673,199 L 667,205 L 660,207 L 648,204 L 646,206 L 644,210 L 644,213 L 642,215 L 642,218 L 639,223 L 642,226 L 650,230 L 654,230 L 655,231 L 662,231 L 663,232 L 664,231 L 670,231 L 683,226 L 692,218 L 698,209 L 702,198 L 704,196 L 704,193 L 706,191 L 706,188 L 708,186 L 708,183 L 712,176 L 712,173 L 714,171 L 716,164 L 718,162 L 719,157 L 722,152 L 722,149 L 736,118 L 739,108 L 741,106 L 741,101 L 739,100 L 714,100 L 712,102 L 692,156 L 690,155 L 687,149 L 685,141 L 669,101 L 668,100 Z"/>
        </g>

        {showTagline && (
          <text
            x="389"
            y="248"
            textAnchor="middle"
            fontFamily="Montserrat, system-ui, sans-serif"
            fontSize="28"
            fontWeight="600"
            fontStyle="italic"
            letterSpacing="1"
            textLength="704"
            lengthAdjust="spacing"
            fill={taglineColor}
          >
            {taglineText}
          </text>
        )}
      </svg>
    </Link>
  );
}

