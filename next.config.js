/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Static export — produces an `out/` folder deployable to any static host
  // (Cloudflare Pages, GitHub Pages, Nginx, Apache, etc.)
  // Requirement: no dynamic server routes; all pages in this site are static ✓
  output: "export",

  // Cloudflare Pages serves files from the `out/` directory.
  // `trailingSlash: true` ensures /about/index.html is generated instead of
  // /about.html, which Cloudflare Pages resolves correctly.
  trailingSlash: true,

  // Image optimisation requires a Node.js server.
  // For static export, disable it and serve images as-is.
  // (This site currently only uses SVG icons — no <Image> components — so there
  //  is no quality loss. Add a third-party loader (e.g. Cloudinary free tier)
  //  when real product photos are added.)
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
