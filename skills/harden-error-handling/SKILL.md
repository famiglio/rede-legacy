---
name: harden-error-handling
description: Find and fix lost, swallowed, or leaked errors - thrown strings, unknown catch values used without narrowing, wraps without a cause, empty catch blocks, unclean CLI exits, and HTTP API errors outside RFC 9457 Problem Details or with internal details - one tested commit at a time. Use when writing or reviewing try/catch, throw, error types, or an HTTP API's error handler, or when hardening the error handling of a module.
license: MIT
compatibility: Requires TypeScript with ES2022 lib or later, for Error cause.
metadata:
  author: famiglio
  category: code
  standard: error-handling
---

# Harden Error Handling

Make every error say what failed and why, handle only the errors you expect, and keep internal details out of API responses.

<!-- requirements:start error-handling -->

## Requirements

Follow these requirements of the Error handling standard (`standards/error-handling.md`). Cite their IDs in reviews and commit messages.

- **EH-1** (must) Throw `Error` objects or subclasses, never strings, numbers, or plain objects.
- **EH-2** (must) Treat a caught value as `unknown`, and narrow it before use.
- **EH-3** (must) Keep the original when you wrap an error: `new Error('Could not read the file', { cause: error })`.
- **EH-4** (must not) Leave a `catch` block empty. To ignore an expected error, check its code, rethrow every other error, and write why in a comment.
- **EH-5** (should) Return a discriminated union for outcomes the caller must handle, and throw for bugs and failures of the infrastructure.
- **EH-6** (must) In a command-line tool, catch the top-level rejection, write a clear message to `stderr`, and set `process.exitCode = 1` instead of calling `process.exit(1)`.
- **EH-7** (must) Log an error once, where it is handled, with its cause (see the logging standard).
- **EH-8** (must) Return every `4xx` and `5xx` JSON error with `Content-Type: application/problem+json` and the fields `type`, `title`, and `status`, from one error handler, with one more for unknown routes.
- **EH-9** (must) Use the accurate status code, such as `400` for a malformed request, `404` for not found or hidden, `409` for a conflict, `422` for invalid data, and `429` with `Retry-After` for too many requests.
- **EH-10** (must not) Return `200 OK` for an error, such as `{ "success": false }`.
- **EH-11** (must not) Put stack traces, SQL, file paths, constraint names, or credentials in a response. Return a trace ID, and keep the details in the logs under that ID.
- **EH-12** (must) Keep each published `type` URI stable: changing one is a breaking change.

<!-- requirements:end -->

## Prerequisites

- Know the module: what it calls, what calls it, and whether it serves an HTTP API.

## Procedure

1. **Find the problems:**

   ```bash
   git grep -nE 'catch[[:space:]]*(\([^)]*\))?[[:space:]]*\{[[:space:]]*\}' -- '*.ts' '*.tsx' '*.mts' '*.cts' || echo "No empty catch."
   git grep -nE "throw[[:space:]]+['\"\`]" -- '*.ts' '*.tsx' '*.mts' '*.cts' || echo "No thrown strings."
   git grep -nE 'catch[[:space:]]*\([a-z]+:[[:space:]]*any' -- '*.ts' '*.tsx' || echo "No any in catch."
   ```

   Then read every `catch`, `throw`, and error handler. Look also for errors logged as text, logged twice, or not logged, and for untrusted data used before it is checked.

2. **Show the user the findings, ranked by risk,** before you change code.

3. **Fix them one commit at a time, with a test for each fix:**
   - **Throwing, catching, and wrapping in TypeScript:** follow [TypeScript](references/typescript.md).
   - **HTTP API error responses:** follow [API errors](references/api.md).
   - **Logging the error once, with its cause:** use the `write-structured-logs` skill.
   - **Untrusted data:** use the `validate-input` skill.

## Verification

Run the commands of step 1 again, then the project's type check and tests. For an API:

```bash
curl -sS -i http://localhost:3000/does-not-exist | grep -i '^content-type'
```

It prints `application/problem+json`, and a `500` response holds no stack trace or SQL.
