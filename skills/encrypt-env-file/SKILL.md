---
name: encrypt-env-file
description: Encrypt .env files with dotenvx so they can be committed, keep .env.keys out of Git, and decrypt the values only at run time. Covers set, encrypt, run, the private keys in CI, and the Git filter that dotenvx protect installs. Use when adding or changing encrypted environment files, or running a command with them.
license: MIT
compatibility: Requires @dotenvx/dotenvx 2. Tested with 2.38.
metadata:
  author: famiglio
  category: tooling
  standard: secrets
---

# Encrypt Env File

Encrypt each `.env` file with a public key, commit it, and decrypt it in memory when the application starts. The private keys stay in `.env.keys`, which never enters Git.

<!-- requirements:start secrets -->

## Requirements

Follow these requirements of the Secrets standard (`standards/secrets.md`). Cite their IDs in reviews and commit messages.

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

<!-- requirements:end -->

## Prerequisites

- `.env.keys` and `.env.local` are in `.gitignore` before you encrypt anything.

## Procedure

1. **Set values through dotenvx**, so they are encrypted when written. The first call creates the key pair:

   ```bash
   pnpm exec dotenvx set DATABASE_URL "postgresql://…"
   pnpm exec dotenvx set API_KEY "…" -f .env.production
   ```

   To encrypt a file written by hand, run `pnpm exec dotenvx encrypt -f <file>`.

2. **Commit the encrypted files**, such as `.env` and `.env.production`. Each one has a `DOTENV_PUBLIC_KEY` header and `encrypted:` values. Use one key pair for each environment.

3. **Never commit `.env.keys`,** and never copy it into an image or a build artifact. People share it through a password manager.

4. **Run with the values:**

   ```bash
   pnpm exec dotenvx run -f .env.production -- node dist/index.js
   ```

   In CI and on servers, set only the private key of that environment, such as `DOTENV_PRIVATE_KEY_PRODUCTION`, as a platform secret.

5. **Never print decrypted values.** Do not run `dotenvx get` or `dotenvx decrypt` where the output is logged, including an agent's transcript.

6. **Ask before you run `dotenvx protect`** or `dotenvx ext precommit`, which calls it in version 2. It changes the person's global Git setup, not the project: it adds a required `dotenvx.protect` filter to `~/.gitconfig`, and `.env*` patterns to `~/.config/git/attributes`. The filter holds the absolute path of the dotenvx that ran it, so run it from a global install, never from a temporary folder. Then `git add` fails for a `.env` file with plain values, in every repository.

## Verification

```bash
git check-ignore .env.keys
git ls-files | grep -E '(^|/)\.env\.keys$' || echo "No .env.keys in Git."
grep -L 'encrypted:' $(git ls-files '*.env' '.env*' | grep -v -E '\.example$') || true
```

The first command prints `.env.keys`, the second finds none, and the third lists no tracked file without encrypted values.
