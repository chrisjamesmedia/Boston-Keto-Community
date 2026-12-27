import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite", "pg"],
  ...(process.env.NEXT_BUILD === "1"
    ? {
        turbopack: {
          resolveAlias: {
            "cloudflare:workers": "./lib/cloudflare-stub.ts",
          },
        },
      }
    : {}),
};

export default nextConfig;
