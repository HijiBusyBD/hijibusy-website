import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── HijiBusy Brand Palette — v2 (Brand Identity Guidelines Board) ────────
        // Source: HijiBusy Brand Identity Recommendation board
        brand: {
          blue: "#0B2D7B",          // HijiBusy Blue — primary dominant colour
          blueDark: "#081E55",       // Deep navy — footer, dark backgrounds
          blueLight: "#1A3D8F",      // Hover state for blue
          orange: "#FF7A00",         // HijiBusy Orange — primary CTA & accents
          orangeHover: "#E06A00",    // Orange hover
          orangeText: "#7A3300",     // Dark text on orange backgrounds
          yellow: "#FFC107",         // Accent Yellow — secondary highlights only
          yellowHover: "#E6AC00",
          // Legacy aliases kept for smooth migration:
          royal: "#0B2D7B",
          royalDark: "#081E55",
          royalLight: "#1A3D8F",
          sky: "#FF7A00",            // "sky" slots now map to orange (CTA accent)
          skyLight: "#FFF3E8",       // Light orange tint for card backgrounds
        },
        // ── Surface & Neutrals ───────────────────────────────────────────────────
        surface: {
          page: "#F4F7FB",           // Light Gray — page background (from board)
          white: "#FFFFFF",
          card: "#FFFFFF",
          muted: "#EEF2FB",
          dark: "#081E55",
        },
        // ── Text ─────────────────────────────────────────────────────────────────
        ink: {
          dark: "#0C1A3A",           // Primary text on light backgrounds
          body: "#2D3A5C",           // Body text
          muted: "#5A6688",          // Secondary text
          subtle: "#8A96B5",         // Placeholder, hints
          onDark: "#FFFFFF",         // Text on dark brand backgrounds
          onOrange: "#7A3300",       // Text on orange
        },
      },
      fontFamily: {
        // Montserrat — brand typography (board: "Clean · Modern · Friendly")
        sans: ["var(--font-montserrat)", "Montserrat", "system-ui", "sans-serif"],
        bengali: ["Hind Siliguri", "Noto Sans Bengali", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 3px rgba(11, 45, 123, 0.06), 0 1px 2px rgba(11, 45, 123, 0.04)",
        card: "0 4px 20px -2px rgba(11, 45, 123, 0.08), 0 2px 6px -1px rgba(11, 45, 123, 0.05)",
        cardHover: "0 14px 30px -4px rgba(11, 45, 123, 0.14), 0 4px 10px -2px rgba(255, 122, 0, 0.10)",
        glow: "0 0 28px rgba(11, 45, 123, 0.28)",
        glowOrange: "0 0 24px rgba(255, 122, 0, 0.45)",
        topbar: "0 2px 12px rgba(11, 45, 123, 0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
