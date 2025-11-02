import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    return [
      {
        source: '/api/blockchain/:path*',
        destination: 'http://localhost:8080/:path*'
      }
    ]
  }
};

export default nextConfig;
