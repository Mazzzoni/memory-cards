import * as Sentry from '@sentry/nextjs';
import type { NextPageContext } from 'next';
import NextError, { type ErrorProps } from 'next/error';

// Next.js's own error page, reporting the server-side render errors it shows.
function ErrorPage({statusCode}: ErrorProps) {
  return <NextError statusCode={statusCode}/>;
}

ErrorPage.getInitialProps = async (context: NextPageContext) => {
  await Sentry.captureUnderscoreErrorException(context);

  return NextError.getInitialProps(context);
};

export default ErrorPage;
