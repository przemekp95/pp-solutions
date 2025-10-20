import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  generateEtags: false,
  poweredByHeader: false,
};

export default nextConfig;
