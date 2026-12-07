import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-montserrat)", "Montserrat", "system-ui", "sans-serif"],
        bengali: ["var(--font-bengali)", "Hind Siliguri", "Noto Sans Bengali", "sans-serif"],
      },
      colors: {
        // Legacy brand tokens kept for Logo.tsx
        brand: {
          blue: "#0B2D7B",
          blueDark: "#081E55",
          blueLight: "#1A3D8F",
          orange: "#FF7A00",
          orangeHover: "#E06A00",
          royal: "#0B2D7B",
        },
        ink: {
          dark: "#0C1A3A",
          body: "#2D3A5C",
          muted: "#5A6688",
          subtle: "#8A96B5",
          onDark: "#FFFFFF",
        },
        surface: {
          page: "#F4F7FB",
          white: "#FFFFFF",
          card: "#FFFFFF",
          dark: "#081E55",
        },
      },
      boxShadow: {
        topbar: "0 2px 12px rgba(0,0,0,0.3)",
      },
    },
  },
  plugins: [],
};
export default config;
