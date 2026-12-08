---
name: respond-to-leaked-secret
description: Contain a secret that reached Git, a log, or a browser bundle - get it revoked and replaced first, then remove it from the current files and add the ignore rules, checks, and encryption that stop the next leak, without rewriting history unasked. Use when a password, key, or token may have been committed, pushed, logged, or bundled, or when auditing a repository for exposed secrets.
license: MIT
compatibility: Optional - gitleaks, to scan for secrets.
metadata:
  author: famiglio
  category: security
  standard: secrets
---

# Respond to Leaked Secret

A secret is public from the moment it leaks. Revoke it first; cleaning up comes after.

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

- Know which secret leaked and where: a commit, a pushed branch, a log, or a bundle. Ask the user if either is unclear.

## Procedure

1. **Tell the user to revoke and replace the secret now,** at its provider, and how. Rewriting the history does not help once it was pushed. If the secret is a key in `.env.keys`, anyone can decrypt the committed `.env` files: every secret in them must be replaced too.

2. **Remove the secret from the current files,** and read it from the environment instead.

3. **Stop the next leak:**
   - Ignore the secret files in `.gitignore`:

     ```text
     .env
     .env.*
     !.env.example
     .env.keys
     *.pem
     *.key
     ```

   - Keep `.env.example` up to date, with every variable and no real value.
   - Check the variables at startup with the `configure-runtime-settings` skill. The error names the key, never the value.
   - Rename variables that reach the browser, such as `NEXT_PUBLIC_*`, `VITE_*`, `PUBLIC_*`, or `REACT_APP_*`, when they hold a secret.
   - Redact headers, cookies, and passwords in the logger with the `add-structured-logs` skill.
   - In CI, prefer OIDC to stored keys.
   - If the project keeps secrets in `.env` files, encrypt them with the `encrypt-env-file` skill.

4. **Ask before you rewrite Git history or force-push.** Never do it without approval.

5. **List what you changed,** and what the user still must do by hand.

## Verification

```bash
git ls-files | grep -E '(^|/)\.env\.keys$|\.(pem|key|p12)$' && echo "Private key files are tracked." || echo "No key files."
git ls-files | grep -E '(^|/)\.env($|\.)' | grep -vE '\.env\.(example|sample|template)$' || echo "No .env files tracked."
```

Every tracked `.env` file holds only encrypted values. If gitleaks is installed, also run `gitleaks git --redact`.
