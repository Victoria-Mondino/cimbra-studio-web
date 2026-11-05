import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // 404 global: el sitio tiene dos layouts raíz (español e inglés), ver app/global-not-found.tsx
    globalNotFound: true,
  },
  images: {
    // next/image sirve AVIF y WebP automáticamente según el navegador
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920],
  },
  async headers() {
    return [
      {
        // Los videos 3D casi no cambian: cache largo
        source: "/video/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
