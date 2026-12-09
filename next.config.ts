import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fiverrnew.cybersoft.edu.vn",
      },
      {
        protocol: "http",
        hostname: "fiverrnew.cybersoft.edu.vn",
      },
    ],
  },
};

export default nextConfig;
