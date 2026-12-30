import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  /**
   * Main address is https://cartooncharactershub.com (no www). Send any
   * www.cartooncharactershub.com request there with a permanent (308) redirect,
   * keeping the same path. Safe only while Vercel does NOT redirect the bare
   * domain to www; Vercel must keep both domains on "Connect to Production".
   */
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.cartooncharactershub.com" }],
        destination: "https://cartooncharactershub.com/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
