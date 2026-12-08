---
name: add-structured-logs
description: Set up and write structured JSON logs - one line per event, ISO time, level names, static messages with fields, service and trace IDs, error objects, and redaction of secrets - with pino in Node.js. Use when adding logging to a service, choosing log levels, or reviewing log calls.
license: MIT
compatibility: The example uses pino 10.
metadata:
  author: famiglio
  category: code
  standard: logging
---

# Add Structured Logs

Write logs as JSON, so you can search and filter them, and follow one request across services.

<!-- requirements:start logging -->

## Requirements

Follow these requirements of the Logging standard (`standards/logging.md`). Cite their IDs in reviews and commit messages.

- **LG-1** (must) In services, log through one logger as one JSON object per line on `stdout`. Never use `console.log`.
- **LG-2** (must) Write on each line an ISO 8601 UTC `time`, a `level`, a static `message`, the `service`, and the `trace_id` when there is one, with the same field names in every service.
- **LG-3** (must) Keep the message static, and put the values in fields: `logger.info({ orderId, durationMs }, 'order created')`.
- **LG-4** (must) Use the levels consistently: `debug` for diagnostics, `info` for milestones, `warn` for problems the code recovers from, `error` for failed operations, and `fatal` for errors that stop the process.
- **LG-5** (must) Log errors as objects, with their type, message, stack, and cause.
- **LG-6** (must) Redact credentials, authorization headers, cookies, and personal data in the logger's configuration.
- **LG-7** (must not) Log full request or response bodies, or large arrays, at `info` on hot paths.
- **LG-8** (should) Log an error once, where it is handled, not at every layer it passes through.

<!-- requirements:end -->

## Procedure

1. **Configure one logger** for the service, and import it everywhere:

   ```js
   import pino from 'pino';

   export const logger = pino({
     base: { service: 'orders' },
     messageKey: 'message',
     timestamp: pino.stdTimeFunctions.isoTime,
     formatters: { level: (label) => ({ level: label }) },
     redact: ['req.headers.authorization', 'req.headers.cookie', '*.password'],
   });
   ```

   It writes one line per event, with `level` as a name, an ISO `time`, the `service`, and `message`. Redacted values become `[Redacted]`.

2. **Keep the message static, and put the values in fields:**

   ```js
   logger.info({ orderId, durationMs }, 'order created');
   ```

   Never build the message from values: ``logger.info(`order ${id} created`)`` cannot be grouped or searched.

3. **Log errors as objects,** under `err`, so the type, message, and stack are kept:

   ```js
   logger.error({ err: error, orderId }, 'order failed');
   ```

4. **Choose the level:** `debug` for diagnostics, `info` for milestones, `warn` for problems the code recovers from, `error` for failed operations, `fatal` before the process stops.

5. **Add the trace ID** of the request to every line, with a child logger: `logger.child({ trace_id })`.

6. **Never log secrets or personal data.** Add every sensitive field to `redact`, and never log full request bodies at `info`.

7. **In a CLI,** write the output for people to `stdout` and errors to `stderr`. Structured logs are for services.

## Verification

```bash
git grep -n 'console\.log(' -- 'src/*.ts' 'src/*.js' 'src/*.mjs' || echo "No console.log in src."
```

Then start the service, and check that each line parses as JSON with the fields above, and that secrets show as `[Redacted]`.
