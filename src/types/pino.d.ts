import 'pino';

declare module 'pino' {
    // Pino only serializes errors on the `err` key; under `error` an Error is
    // logged as `{}`. Banning the key makes `logger.error({error})` (and the
    // same call on Fastify's `request.log`) fail to type-check.
    interface LogFnFields {
        error?: never;
    }
}
