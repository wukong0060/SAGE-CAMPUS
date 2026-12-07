import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static output lets Capacitor package the same frontend for Android.
  // AI calls, authentication and protected operations belong in cloud functions.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
