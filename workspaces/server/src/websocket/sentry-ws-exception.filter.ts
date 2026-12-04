import { ArgumentsHost, Catch } from '@nestjs/common';
import { BaseWsExceptionFilter, WsException } from '@nestjs/websockets';
import * as Sentry from '@sentry/node';

// Reports the unexpected errors of the gateway's handlers; the game's own WsExceptions are answers, not bugs.
@Catch()
export class SentryWsExceptionFilter extends BaseWsExceptionFilter
{
  catch(exception: unknown, host: ArgumentsHost): void
  {
    if (!(exception instanceof WsException)) {
      Sentry.captureException(exception);
    }

    super.catch(exception, host);
  }
}
