# Security

Find and fix security problems, contain a leak, and review dependency updates. The agent never rewrites Git history, force-pushes, or merges without asking you.

## Audit security

Use [`audit-security`](../../prompts/security/audit-security.md) before a first release, or on a schedule.

```text
/rede:audit-security
```

The agent checks secrets in files, history, logs, and bundles; the lock files, install scripts, and known vulnerabilities; the permissions and pinned actions of `.github/workflows/`; and untrusted input at the edges of the system. It changes no file until you approve the findings.

Check it: read the table of findings (risk, file, problem, fix), and approve the fixes one by one. Each fix is a commit.

Read more: [secrets](../../standards/manage-secrets.md), [dependencies](../../standards/secure-dependencies.md), [GitHub Actions](../../standards/continuous-integration.md), [input validation](../../standards/validate-input.md).

## Respond to a leaked secret

Use [`respond-to-leaked-secret`](../../prompts/security/respond-to-leaked-secret.md) as soon as a secret reaches Git, a log, or a bundle.

```text
/rede:respond-to-leaked-secret "the npm token" "commit abc1234"
```

The values are the secret and where it leaked. The agent first tells you how to revoke and replace the secret at its provider: the secret is public from the moment it leaked, so revoke it before anything else. Then it removes the secret from the files, and adds the ignore rules and checks that stop the next leak. If the leak is a key in `.env.keys`, replace every secret in the encrypted `.env` files too.

Check it: the old secret no longer works at the provider, and the list of what you still must do by hand is done.

Read more: [secrets](../../standards/manage-secrets.md), [encrypted env files](../../standards/encrypt-env-file.md).

## Review dependency updates

Use [`review-dependency-updates`](../../prompts/security/review-dependency-updates.md) when Renovate or Dependabot pull requests pile up.

```text
/rede:review-dependency-updates
```

The agent reads the changelog of each update, looks for breaking changes and new install scripts, and runs the checks on each one. It does not merge.

Check it: read the table (package, from, to, risk, checks, advice), then merge the updates that you accept. The agent fixes the code for the ones that need it.

Read more: [updating dependencies](../../standards/update-dependencies.md), [dependencies](../../standards/secure-dependencies.md).
