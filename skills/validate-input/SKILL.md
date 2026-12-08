---
name: validate-input
description: Validate untrusted data where it enters the system - strict Zod schemas instead of casts, size limits, path traversal guards, parameterized queries, execFile instead of shell commands, and webhook signatures. Use when writing or reviewing code that reads requests, files, environment variables, CLI flags, or webhooks.
license: MIT
compatibility: The examples use Zod 4 and Node.js.
metadata:
  author: famiglio
  category: security
  standard: input-validation
---

# Validate Input

Check data once, where it enters the system, so the rest of the code can trust it.

<!-- requirements:start input-validation -->

## Requirements

Follow these requirements of the Input validation standard (`standards/input-validation.md`). Cite their IDs in reviews and commit messages.

- **IV-1** (must) Parse external data with a strict runtime schema. Never cast it.
- **IV-2** (must) Reject unknown fields at APIs and in configuration files, with strict objects or `additionalProperties: false`.
- **IV-3** (must) Validate every input: request bodies, query and path parameters, headers, cookies, webhooks, environment variables, command-line flags, configuration files, files from users, and queue messages.
- **IV-4** (must) Limit the size of bodies, strings, arrays, uploads, and pages before you process them.
- **IV-5** (must) Resolve external paths against a trusted folder, and reject any result outside it.
- **IV-6** (must) Use parameterized queries, and run programs with `execFile` or `spawn` and an array of arguments.
- **IV-7** (must not) Run untrusted values through `exec` or `shell: true`.
- **IV-8** (must) Check webhook signatures on the raw request bytes, with a constant-time comparison, before you parse the payload.
- **IV-9** (should) Return validation errors as `422` Problem Details (see the error handling standard).

<!-- requirements:end -->

## Procedure

1. **Find the boundaries:** HTTP handlers, webhooks, CLI arguments, environment variables, files read from users, and messages from queues.

2. **Parse with a strict schema,** never a cast:

   ```ts
   import { z } from 'zod';

   const uploadSchema = z.strictObject({
     fileName: z
       .string()
       .max(100)
       .regex(/^[a-z0-9][a-z0-9-]*\.png$/),
   });

   const { fileName } = uploadSchema.parse(input);
   ```

   `strictObject` rejects unknown fields, such as `admin: true`. Return the errors as a `422` (see the `harden-error-handling` skill).

3. **Limit sizes** in the framework too: body size, upload size, and the largest page a client can ask for.

4. **Keep paths inside their folder:**

   ```ts
   import path from 'node:path';

   const base = path.resolve('uploads');

   export function safePath(name: string): string {
     const full = path.resolve(base, name);
     if (full !== base && !full.startsWith(base + path.sep)) {
       throw new Error('Path outside the upload folder');
     }
     return full;
   }
   ```

5. **Never build commands or queries from strings:**

   ```ts
   import { execFile } from 'node:child_process';

   execFile('convert', [fileName, 'out.png']);
   ```

   Pass values as parameters of the database query, never by joining strings.

6. **Check webhook signatures** on the raw body, with `crypto.timingSafeEqual`, before you parse the JSON.

## Verification

```bash
git grep -nE 'JSON\.parse\([^)]*\)[[:space:]]+as[[:space:]]' -- '*.ts' '*.tsx' || echo "No cast JSON.parse."
git grep -nE '\bexec(Sync)?[[:space:]]*\(|shell[[:space:]]*:[[:space:]]*true' -- '*.ts' '*.tsx' '*.js' '*.mjs' || echo "No shell commands."
```

Review each match. The tests send wrong types, unknown fields, oversized values, and paths with `../`, and expect them to be rejected.
