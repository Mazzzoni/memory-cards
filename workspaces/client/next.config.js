const { withSentryConfig } = require('@sentry/nextjs/config');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The shared workspace ships TypeScript sources, so Next.js has to compile it.
  transpilePackages: ['@memory-cards/shared'],
};

// Errors only: no source map upload (no auth token), no release creation, no build telemetry.
module.exports = withSentryConfig(nextConfig, {
  silent: true,
  telemetry: false,
  sourcemaps: {disable: true},
  release: {create: false},
});
