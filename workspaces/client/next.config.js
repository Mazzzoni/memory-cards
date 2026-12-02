/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The shared workspace ships TypeScript sources, so Next.js has to compile it.
  transpilePackages: ['@memory-cards/shared'],
};

module.exports = nextConfig;
