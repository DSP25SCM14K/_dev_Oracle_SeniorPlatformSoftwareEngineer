import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.GITHUB_PAGES === "1" ? "export" : undefined,
  basePath: process.env.GITHUB_PAGES === "1" ? "/_dev_Oracle_SeniorPlatformSoftwareEngineer" : "",
  assetPrefix: process.env.GITHUB_PAGES === "1" ? "/_dev_Oracle_SeniorPlatformSoftwareEngineer/" : undefined,
  trailingSlash: true,
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
