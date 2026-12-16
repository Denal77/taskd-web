import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  async rewrites() {
    return [
      {
        source: "/api/identity/:path*",
        destination: `${process.env.IDENTITY_URL}/api/v1/:path*`,
      },
      {
        source: "/api/offer/:path*",
        destination: `${process.env.OFFER_URL}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;
