---
id: input-validation
title: Input validation
summary: 'Check untrusted data once, where it enters the system, with strict schemas and limits, so the rest of the code can trust it.'
prefix: IV
labels: [security, code]
skills: [validate-input]
status: adopted
---

# Input validation

> Check untrusted data once, where it enters the system, with strict schemas and limits, so the rest of the code can trust it.

## Decision

Every input from outside the process is parsed at the boundary with a strict runtime schema, such as Zod, that rejects unknown fields, before any other code uses it. Sizes are limited before data is processed. Paths stay inside their folder, commands and queries take values as parameters, and webhooks are verified before they are parsed.

## Why

TypeScript types disappear at runtime: `JSON.parse(body) as User` checks nothing, and the code behind it trusts data that nobody checked. One check at the boundary is easier to review than checks scattered through the code, and it gives one place to return a clear error. Unknown fields such as `admin: true` are how mass-assignment bugs start. Oversized input is the cheapest denial of service. Joined strings in a shell command, an SQL query, or a file path are how injection and path traversal happen.

## Requirements

- **IV-1** (must) Parse external data with a strict runtime schema. Never cast it.
- **IV-2** (must) Reject unknown fields at APIs and in configuration files, with strict objects or `additionalProperties: false`.
- **IV-3** (must) Validate every input: request bodies, query and path parameters, headers, cookies, webhooks, environment variables, command-line flags, configuration files, files from users, and queue messages.
- **IV-4** (must) Limit the size of bodies, strings, arrays, uploads, and pages before you process them.
- **IV-5** (must) Resolve external paths against a trusted folder, and reject any result outside it.
- **IV-6** (must) Use parameterized queries, and run programs with `execFile` or `spawn` and an array of arguments.
- **IV-7** (must not) Run untrusted values through `exec` or `shell: true`.
- **IV-8** (must) Check webhook signatures on the raw request bytes, with a constant-time comparison, before you parse the payload.
- **IV-9** (should) Return validation errors as `422` Problem Details (see the [error handling](./error-handling.md) standard).

## Adopt it

- Pick one schema library for the project, such as Zod, and use it at every boundary.
- Set the size limits in the framework too: body size, upload size, and the largest page a client can ask for.
- Agents find the boundaries and add the checks with the `validate-input` skill.
- Test each boundary with wrong types, unknown fields, oversized values, and paths with `../`.

## Examples

```ts
import { z } from 'zod';

const uploadSchema = z.strictObject({
  fileName: z
    .string()
    .max(100)
    .regex(/^[a-z0-9][a-z0-9-]*\.png$/),
});

const { fileName } = uploadSchema.parse(input);
execFile('convert', [fileName, 'out.png']);
```

Breaks the standard: `JSON.parse(body) as User` (IV-1), ``exec(`convert ${name} out.png`)`` (IV-7), and parsing a webhook before checking its signature (IV-8).

## Exceptions

- Data that the process itself wrote and signed, such as its own session cookie, may skip IV-2 when the signature is checked.

## Related

- [Error handling](./error-handling.md): Keep the cause of every error, handle only the errors you expect, and return HTTP API errors in one safe format.
- [Runtime configuration](./runtime-configuration.md): Build once, and configure each environment with environment variables that one module reads, validates, and freezes at startup.
