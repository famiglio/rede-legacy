---
id: secrets
title: Secrets
summary: 'Keep passwords, keys, and tokens out of Git, logs, and browser bundles, encrypt the env files you commit, and revoke any secret that leaks.'
prefix: SC
labels: [secrets, security]
skills: [encrypt-env-file, respond-to-leaked-secret]
status: adopted
---

# Secrets

> Keep passwords, keys, and tokens out of Git, logs, and browser bundles, encrypt the env files you commit, and revoke any secret that leaks.

## Decision

Secrets live in the environment, never in the code. A project may commit its `.env` files only when [dotenvx](https://dotenvx.com/) encrypts every value; the private keys in `.env.keys` never enter Git. `.env.example` documents every variable without real values. CI uses short-lived OIDC credentials where it can, and each environment has its own secrets. A secret that leaks is revoked and replaced first; cleaning up comes after.

## Why

A secret in Git, in a log, or in a browser bundle is public: Git keeps it in every clone and every fork, logs are copied to other systems and kept for months, and a bundle is downloaded by every visitor. Rewriting history does not take back what was pushed, so revoking is the only fix. Encrypted env files keep configuration reviewable and versioned without exposing the values. Short-lived, per-environment credentials limit what one leak can reach.

## Requirements

- **SC-1** (must not) Commit secrets or private keys: `.env` files with plain values, `.env.keys`, `*.pem`, `*.key`, `*.p12`, service account files, or tokens.
- **SC-2** (must) Commit `.env.example`, with every variable and empty or fake values, and update it in the same change that adds, renames, or removes a variable.
- **SC-3** (must) Commit an encrypted `.env` file only when every value is encrypted, with one key pair for each environment.
- **SC-4** (must not) Print decrypted values where the output is logged, including an agent's transcript.
- **SC-5** (must not) Put secrets in variables that reach the browser: `NEXT_PUBLIC_*`, `VITE_*`, `PUBLIC_*`, or `REACT_APP_*`.
- **SC-6** (must not) Log `process.env`, authorization headers, cookies, or connection strings.
- **SC-7** (must) Use separate secrets for each environment, and prefer short-lived OIDC credentials to long-lived keys.
- **SC-8** (must) When a secret was committed, pushed, logged, or bundled, revoke and replace it at once, before any clean-up.
- **SC-9** (must not) Rewrite shared Git history or force-push to remove a secret without a person's approval.
- **SC-10** (must) Ask before you change a person's global Git setup, as `dotenvx protect` does.

## Adopt it

- Ignore `.env`, `.env.*` except `.env.example`, `.env.keys`, `*.pem`, and `*.key` (see the [repository baseline](./repository-baseline.md) standard).
- Check the variables at startup (see the [runtime configuration](./runtime-configuration.md) standard), and redact secrets in the logger (see the [logging](./logging.md) standard).
- Encrypt committed env files with the `encrypt-env-file` skill.
- When a secret leaks, agents follow the `respond-to-leaked-secret` skill. Scan with gitleaks when it is installed.

## Examples

`.env.example`:

```text
DATABASE_URL=postgresql://user:password@localhost:5432/app
API_KEY=
```

An encrypted `.env.production`, safe to commit:

```text
#/------------------[DOTENV_PUBLIC_KEY]-------------------/
DOTENV_PUBLIC_KEY_PRODUCTION="03f8…"
API_KEY="encrypted:BE9Y7…"
```

Breaks the standard: `NEXT_PUBLIC_STRIPE_SECRET` (SC-5), `logger.info({ env: process.env })` (SC-6), and a force-push to remove a pushed token, before revoking it (SC-8, SC-9).

## Exceptions

- Test fixtures may hold fake values that look like secrets, marked as fake.

## Related

- [Runtime configuration](./runtime-configuration.md): Build once, and configure each environment with environment variables that one module reads, validates, and freezes at startup.
- [Continuous integration](./continuous-integration.md): Check every pull request with fast, repeatable GitHub Actions workflows that hold no more power than they need.
