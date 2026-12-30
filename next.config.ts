import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  /* The programs were renamed from Frontline to Deckplate: old links and search results land on the new pages. */
  async redirects() {
    return [
      ["/frontline-360", "/deckplate-system"],
      ["/frontline-leader", "/deckplate-leader"],
      ["/frontline-manager", "/deckplate-manager"],
      ["/frontline-safety", "/deckplate-safety"],
      ["/frontline-performance", "/deckplate-data"],
      ["/post/who-is-training-the-frontline-leader", "/post/who-is-training-the-deckplate-leader"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  /* Demo and preview copies on vercel.app stay out of search results; only the real domain is indexed. */
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  partialPrefetching: true,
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
