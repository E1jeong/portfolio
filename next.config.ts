import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/projects/anti-spoofing-ai",
        destination: "/projects/ubio-vision#model-development",
        permanent: true
      },
      {
        source: "/projects/vision-sdk",
        destination: "/projects/ubio-vision#sdk-integration",
        permanent: true
      }
    ];
  }
};

export default nextConfig;
