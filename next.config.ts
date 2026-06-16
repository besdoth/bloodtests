import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the native SQLite driver (and Prisma's generated client) out of the
  // bundler so the better-sqlite3 binary loads correctly on the server.
  serverExternalPackages: ["@prisma/adapter-better-sqlite3", "better-sqlite3"],
};

export default nextConfig;
