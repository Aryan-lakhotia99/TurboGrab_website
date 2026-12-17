import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        port: "",
        pathname: "/Aryan-lakhotia99/TurboGrab/**",
      },
    ],
  },
};

export default nextConfig;
