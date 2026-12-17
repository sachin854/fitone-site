import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "true";
const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "fitone-site";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  ...(githubPages ? { basePath: `/${repositoryName}` } : {}),
  images: { unoptimized: true },
};

export default nextConfig;
