import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: process.cwd() },

  async rewrites() {
    return [{ source: "/og/cards/:file", destination: "/og/flower-card.jpg" }];
  },
};

export default config;
