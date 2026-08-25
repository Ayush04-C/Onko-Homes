import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  experimental: {
    // The CLI checker does not reliably capture --showConfig output from this
    // workspace path. The compiler API provides the same build-time type gate.
    useTypeScriptCli: false,
  },
};

export default nextConfig;
