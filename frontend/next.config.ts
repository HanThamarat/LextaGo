import type { NextConfig } from "next";

/**
 * Production (Docker): the browser calls same-origin `/api/*` (NEXT_PUBLIC_API_URL is empty) and Next
 * proxies it to the backend container. Unset in dev, where the browser calls NEXT_PUBLIC_API_URL directly.
 */
const API_PROXY_TARGET = process.env.API_PROXY_TARGET?.replace(/\/$/, "");

const nextConfig: NextConfig = {
  async rewrites() {
    return API_PROXY_TARGET ? [{ source: "/api/:path*", destination: `${API_PROXY_TARGET}/api/:path*` }] : [];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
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
