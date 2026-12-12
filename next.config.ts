import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The portfolio is a static site. Local media is discovered at build time.
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
