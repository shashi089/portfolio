import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  devIndicators: false, // hide the Next.js "N" button in dev; build and runtime errors still show
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
