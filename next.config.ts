import type { NextConfig } from "next";

// On GitHub Pages this site is served from a project subpath
// (https://<user>.github.io/space). The deploy workflow sets
// NEXT_PUBLIC_BASE_PATH=/space; local `next dev`/`next build` leave it empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
