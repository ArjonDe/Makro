import type { NextConfig } from "next";

// Statische Website für GitHub Pages: https://<nutzer>.github.io/<repo>/
// BASE_PATH wird im GitHub-Workflow gesetzt (z. B. "/Makro"); lokal leer.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
