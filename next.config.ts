import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Linting läuft separat über `npm run lint`; der Build prüft weiterhin alle Typen.
  eslint: { ignoreDuringBuilds: true },
  // Der Seed und die Inhalte werden serverseitig gebündelt; Prisma bleibt extern.
  serverExternalPackages: ["@prisma/client", "bcryptjs"],
};

export default nextConfig;
