import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Image optimization with modern formats
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    unoptimized: false,
  },

  // Performance optimizations
  compress: true,
  generateEtags: true,

  // React 19 compatibility
  reactStrictMode: true,

  // Turbopack is enabled in dev (see package.json scripts)
  // Production uses built-in Next.js optimizations
};

export default nextConfig;
