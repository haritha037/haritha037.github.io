import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // If hosting at haritha037.github.io (root domain), no basePath needed.
  // If hosting at haritha037.github.io/portfolio, uncomment:
  // basePath: "/portfolio",
  // assetPrefix: "/portfolio/",
  trailingSlash: true,
};

export default nextConfig;
