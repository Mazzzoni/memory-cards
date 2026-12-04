import * as Sentry from '@sentry/nextjs';

// Browser errors, to the DSN inlined at build time (NEXT_PUBLIC_SENTRY_DSN); without it the SDK is a no-op.
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  release: process.env.NEXT_PUBLIC_SENTRY_RELEASE || undefined,
  environment: process.env.NODE_ENV,
  // No personal data: no user (IP address), cookies, headers or bodies.
  dataCollection: {userInfo: false, cookies: false, httpHeaders: false, httpBodies: []},
  initialScope: {
    tags: {component: 'client'},
  },
});
