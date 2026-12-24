import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  cacheLife: {
    spaceCatalog: {
      stale: 60,
      revalidate: 120,
      expire: 3600,
    },
    crewProfiles: {
      stale: 120,
      revalidate: 300,
      expire: 7200,
    },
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
