import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // The parent directory also has a lockfile; pin the resolver to this app.
  turbopack: { root: path.resolve(__dirname) },
  async redirects() {
    return [{ source: "/rooms/master-room", destination: "/rooms/master-bedroom", permanent: true }];
  },
};

export default nextConfig;
