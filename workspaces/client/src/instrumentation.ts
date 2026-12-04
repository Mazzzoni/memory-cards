import * as Sentry from '@sentry/nextjs';

// Errors of the Next.js server, to the tracker named by SENTRY_DSN (container env); without it the SDK is a no-op.
export function register() {
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    release: process.env.SENTRY_RELEASE || undefined,
    environment: process.env.NODE_ENV,
    // No personal data: no user (IP address), cookies, headers or bodies.
    dataCollection: {userInfo: false, cookies: false, httpHeaders: false, httpBodies: []},
    initialScope: {
      tags: {component: 'client'},
    },
  });
}

export const onRequestError = Sentry.captureRequestError;
