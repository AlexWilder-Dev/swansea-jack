import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// When deploying to GitHub Pages (a project page served from /<repo>/), the
// site lives under a base path. Set GH_PAGES=true at build time.
const isGithubPages = process.env.GH_PAGES === "true";
const repo = "swansea-jack";
const basePath = isGithubPages ? `/${repo}` : "";

const nextConfig: NextConfig = {
  // GitHub Pages serves static files only — export the whole site as static HTML.
  output: "export",
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  // Folder-style URLs (/en/) so static hosts resolve index.html correctly.
  trailingSlash: true,
  // No image optimiser on a static host (we only use inline SVG anyway).
  images: { unoptimized: true },
  turbopack: {
    root: import.meta.dirname,
  },
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default withNextIntl(nextConfig);
