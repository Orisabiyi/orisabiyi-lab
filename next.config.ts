import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve images as plain static files instead of through Vercel Image
    // Optimization, so they keep working when the plan's optimization quota
    // runs out. Source images in src/assets are pre-compressed WebP instead.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "framerusercontent.com" },
    ],
  },
};

export default nextConfig;
