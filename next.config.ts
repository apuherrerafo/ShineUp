import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
    ],
  },
  sassOptions: {
    includePaths: [path.join(process.cwd(), "node_modules")],
  },
};

export default nextConfig;
