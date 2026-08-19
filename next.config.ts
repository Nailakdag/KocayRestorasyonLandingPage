import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Dekoratif arka planlar düşük kalitede servis ediliyor; Next 16 yalnızca
    // burada listelenen değerleri kabul ediyor.
    qualities: [40, 62, 75],
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["react-icons"],
  },
};

export default nextConfig;
