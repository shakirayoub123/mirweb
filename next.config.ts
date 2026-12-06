import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow hot reload when opening the dev server via LAN IP (not just localhost)
  allowedDevOrigins: ["192.168.1.5"],
  // Static export: `npm run build` writes plain HTML/CSS/JS to ./out (for static hosting like Render Static Site)
  output: "export",
  images: {
    // Image optimization needs a server; photos in /public are already sized, so serve them as-is
    unoptimized: true,
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
