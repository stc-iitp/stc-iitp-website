import type { NextConfig } from "next";

// Vercel sets VERCEL=1 during its builds.
const onVercel = process.env.VERCEL === "1";

const nextConfig: NextConfig = {
  // Everywhere except Vercel: plain HTML/CSS/JS into out/, served by nginx (see Dockerfile).
  ...(!onVercel && { output: "export" as const, trailingSlash: true }),
  images: {
    // Static hosting has no server to resize images on the fly.
    unoptimized: !onVercel,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
};

export default nextConfig;
