import * as Sentry from '@sentry/node';

// Errors only, to the tracker named by SENTRY_DSN (container env); without it the SDK is a no-op.
// Imported first by main.ts, so uncaught exceptions and unhandled rejections are reported too.
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  release: process.env.SENTRY_RELEASE || undefined,
  environment: process.env.NODE_ENV,
  // No personal data: no user (IP address), cookies, headers or bodies.
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: false,
    httpBodies: [],
  },
  initialScope: {
    tags: { component: 'server' },
  },
});
