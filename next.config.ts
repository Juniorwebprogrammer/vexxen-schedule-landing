import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Las capturas de la app tienen texto pequeño: con la calidad por defecto (75) se emborrona
  images: { qualities: [75, 90], formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
