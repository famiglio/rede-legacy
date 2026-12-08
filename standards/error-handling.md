---
id: error-handling
title: Error handling
summary: 'Keep the cause of every error, handle only the errors you expect, and return HTTP API errors in one safe format.'
prefix: EH
labels: [errors, code, typescript]
skills: [harden-error-handling]
status: adopted
---

# Error handling

> Keep the cause of every error, handle only the errors you expect, and return HTTP API errors in one safe format.

## Decision

Code throws `Error` objects, treats every caught value as `unknown`, and wraps an error only with its original as `cause`. A `catch` block handles the errors it expects and rethrows the rest. Outcomes that a caller must handle, such as "not found", are return values, not exceptions. HTTP APIs return every error as [RFC 9457 Problem Details](https://www.rfc-editor.org/rfc/rfc9457), with an accurate status code and a trace ID, and never with internal details.

## Why

The message of an error says what failed; its cause says why. An error rethrown without its cause, or swallowed in an empty `catch`, turns a five-minute fix into a day of guessing. Return values make the expected cases visible in the types, so callers cannot forget them. One error format lets every client handle every error with the same code, and accurate status codes let caches, retries, and monitoring do the right thing. Stack traces and SQL in a response help attackers, not users; a trace ID links the user's report to the full details in the logs.

## Requirements

### In code

- **EH-1** (must) Throw `Error` objects or subclasses, never strings, numbers, or plain objects.
- **EH-2** (must) Treat a caught value as `unknown`, and narrow it before use.
- **EH-3** (must) Keep the original when you wrap an error: `new Error('Could not read the file', { cause: error })`.
- **EH-4** (must not) Leave a `catch` block empty. To ignore an expected error, check its code, rethrow every other error, and write why in a comment.
- **EH-5** (should) Return a discriminated union for outcomes the caller must handle, and throw for bugs and failures of the infrastructure.
- **EH-6** (must) In a command-line tool, catch the top-level rejection, write a clear message to `stderr`, and set `process.exitCode = 1` instead of calling `process.exit(1)`.
- **EH-7** (must) Log an error once, where it is handled, with its cause (see the [logging](./write-structured-logs.md) standard).

### In HTTP APIs

- **EH-8** (must) Return every `4xx` and `5xx` JSON error with `Content-Type: application/problem+json` and the fields `type`, `title`, and `status`, from one error handler, with one more for unknown routes.
- **EH-9** (must) Use the accurate status code, such as `400` for a malformed request, `404` for not found or hidden, `409` for a conflict, `422` for invalid data, and `429` with `Retry-After` for too many requests.
- **EH-10** (must not) Return `200 OK` for an error, such as `{ "success": false }`.
- **EH-11** (must not) Put stack traces, SQL, file paths, constraint names, or credentials in a response. Return a trace ID, and keep the details in the logs under that ID.
- **EH-12** (must) Keep each published `type` URI stable: changing one is a breaking change.

## Adopt it

- Agents find and fix lost, swallowed, or leaked errors with the `harden-error-handling` skill.
- Test the error responses of an API: the status, the content type, and that a `500` holds no internal details.

| Code         | Meaning                                              |
| ------------ | ---------------------------------------------------- |
| `400`        | The request is malformed                             |
| `401`        | The user is not signed in                            |
| `403`        | The user is not allowed to do this                   |
| `404`        | It does not exist, or you do not reveal that it does |
| `409`        | It conflicts with the current state                  |
| `422`        | The data is well formed but not valid                |
| `429`        | Too many requests; add a `Retry-After` header        |
| `500`, `503` | Something failed on the server                       |

## Examples

```ts
export async function readOptional(path: string): Promise<string | undefined> {
  try {
    return await readFile(path, 'utf8');
  } catch (error) {
    // A missing file is fine: the caller uses the defaults.
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      return undefined;
    }
    throw new Error(`Could not read ${path}`, { cause: error });
  }
}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/problem+json

{
  "type": "https://example.com/problems/email-taken",
  "title": "Email already in use",
  "status": 409,
  "detail": "Another account uses this email address.",
  "traceId": "4bf92f3577b34da6"
}
```

Breaks the standard: `catch {}` (EH-4), `throw 'not found'` (EH-1), and a `500` response with the SQL that failed (EH-11).

## Exceptions

- An API that must follow another published error format, such as GraphQL errors, follows that format, and still keeps internals out (EH-11).

## Related

- [Input validation](./input-validation.md): Check untrusted data once, where it enters the system, with strict schemas and limits, so the rest of the code can trust it.
- [TypeScript](./typescript.md): Write TypeScript as strict ES modules with explicit public types and a documented header and API, so it compiles everywhere and publishes to npm and JSR.
