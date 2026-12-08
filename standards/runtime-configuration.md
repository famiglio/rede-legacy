---
id: runtime-configuration
title: Runtime configuration
summary: 'Build once, and configure each environment with environment variables that one module reads, validates, and freezes at startup.'
prefix: RC
labels: [code, security]
skills: [configure-runtime-settings]
status: adopted
---

# Runtime configuration

> Build once, and configure each environment with environment variables that one module reads, validates, and freezes at startup.

## Decision

Following [The Twelve-Factor App](https://12factor.net/config), the same build runs in every environment, and only the environment variables change. One configuration module reads `process.env`, parses and validates every value at startup, and exports a frozen, typed object that the rest of the code imports. The app stops at startup when a value is missing or wrong, and every variable is documented in `.env.example`.

## Why

A build that holds environment-specific URLs or flags must be rebuilt for each environment, and what was tested is not what runs. Code that reads `process.env` everywhere fails at the first request that needs a missing value, sometimes hours after a deploy; one module that checks everything at startup fails at once, with a clear message. A default for a secret turns a missing secret into a silent use of a development key. Branching on the environment's name hides behavior that should be a setting.

## Requirements

- **RC-1** (must) Build once, and configure each environment with environment variables. Never put environment-specific URLs or flags in the build.
- **RC-2** (must not) Branch on the environment's name, such as `if (env === 'production')`. Add a setting for the behavior instead.
- **RC-3** (must) Read `process.env` in one configuration module, parse and validate the values at startup, and export a frozen, typed object.
- **RC-4** (must) Stop at startup when a value is missing or malformed, with a message that names the key and the problem, never the value of a secret.
- **RC-5** (must not) Give a secret a default. Defaults are fine for harmless settings, such as `PORT=3000` or `LOG_LEVEL=info`.
- **RC-6** (must) Parse flags into numbers and booleans, not strings such as `"yes"`.
- **RC-7** (must) Document every variable in `.env.example`, without real values.

## Adopt it

- Agents add or change a setting with the `configure-runtime-settings` skill.
- Keep secrets out of Git (see the [secrets](./manage-secrets.md) standard).
- Validate many settings with the project's schema library (see the [input validation](./input-validation.md) standard).

## Examples

`src/config.ts`:

```ts
export interface Config {
  readonly port: number;
  readonly databaseUrl: string;
}

const port = Number(process.env['PORT'] ?? '3000');
if (!Number.isInteger(port)) throw new Error('PORT must be a whole number');

const databaseUrl = process.env['DATABASE_URL'];
if (!databaseUrl) throw new Error('DATABASE_URL is missing');

export const config: Config = Object.freeze({ port, databaseUrl });
```

Breaks the standard: `process.env.API_KEY ?? 'dev-key'` (RC-5), `process.env.FEATURE === 'yes'` in a handler (RC-3, RC-6), and `if (process.env.NODE_ENV === 'production')` around a feature (RC-2).

## Exceptions

- Tests may set variables before they import the configuration module.
- Build tools that inline public variables, such as `NEXT_PUBLIC_*`, follow the framework, and never inline secrets.

## Related

- [Input validation](./input-validation.md): Check untrusted data once, where it enters the system, with strict schemas and limits, so the rest of the code can trust it.
- [Logging](./logging.md): Write service logs as one JSON object per line, with static messages, consistent fields, and no secrets, so they can be searched and followed across services.
