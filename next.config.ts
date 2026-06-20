import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Avoid stale optimized WebPs when product PNGs are replaced locally
    minimumCacheTTL: 0,
  },
};

export default nextConfig;
