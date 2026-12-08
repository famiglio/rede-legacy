---
name: audit-github-actions
description: Audit and harden GitHub Actions workflows against tampered actions, over-privileged tokens, script injection, and leaked secrets. Covers permissions, SHA pinning, checkout credentials, env-passed untrusted input, pull_request_target, OIDC, and environments, with a script that checks them. Use when writing or reviewing any workflow or composite action.
license: MIT
compatibility: Optional - actionlint and zizmor.
metadata:
  author: famiglio
  category: security
  standard: continuous-integration
---

# Audit GitHub Actions

A workflow can read the code and the secrets of the repository, so a mistake in it can expose both.

<!-- requirements:start continuous-integration -->

## Requirements

Follow these requirements of the Continuous integration standard (`standards/continuous-integration.md`). Cite their IDs in reviews and commit messages.

- **CI-1** (must) Trigger the checks on pull requests and on pushes to `main` only, and cancel stale runs of a pull request, never of `main`.
- **CI-2** (must) Give each job a stable `name` and a `timeout-minutes`.
- **CI-3** (must) Install with the lockfile frozen, and with the runtime version that the project pins.
- **CI-4** (must) Run each check, such as lint, types, build, and tests, as its own step, with the project's scripts. Never invent a command.
- **CI-5** (should) Upload diagnostics only on failure, with a short retention.
- **CI-6** (must) Check the pull request title with Commitlint when pull requests are squash-merged.
- **CI-7** (must) Keep publishing and deploying in their own workflows, with environments and approvals.
- **CI-8** (must) Set `permissions: { contents: read }`, or `permissions: {}`, at the top of every workflow, and grant write permissions only to the job that needs them.
- **CI-9** (must) Pin every external action and reusable workflow to a full 40-character commit SHA, with the version in a comment.
- **CI-10** (must) Set `persist-credentials: false` on `actions/checkout`, unless a later step must push.
- **CI-11** (must not) Put `${{ github.event.* }}` or `${{ github.head_ref }}` directly in a `run:` script. Pass the value through `env:`, and quote it.
- **CI-12** (must not) Check out or run pull request code in a `pull_request_target` workflow.
- **CI-13** (must) Prefer short-lived OIDC credentials, with `id-token: write` on the deploying job only, to stored keys.
- **CI-14** (must) Keep production credentials in GitHub Environments, with branch rules and required reviewers.

<!-- requirements:end -->

## Procedure

1. **Start with read-only permissions** at the top of the workflow, and grant more only to the job that needs it:

   ```yaml
   permissions:
     contents: read

   jobs:
     release:
       permissions:
         contents: write
         id-token: write
   ```

2. **Pin every action to a full commit SHA**, with the version in a comment. A tag such as `@v7` can be moved to other code. Renovate updates the SHA and the comment together.

3. **Do not keep the token after checkout:**

   ```yaml
   - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
     with:
       persist-credentials: false
   ```

4. **Pass text from users through `env:`.** A pull request title, a branch name, or an issue body can hold shell commands:

   ```yaml
   - env:
       TITLE: ${{ github.event.pull_request.title }}
     run: printf '%s\n' "$TITLE"
   ```

5. **Never run pull request code under `pull_request_target`.** That event has write access and secrets, even for pull requests from forks. Use `pull_request` to build and test.

6. **Use short-lived credentials.** Prefer OIDC (`id-token: write`) to stored cloud keys, and `npm publish --provenance`. Keep production secrets in a GitHub Environment with required reviewers.

7. **Set `timeout-minutes` on every job.**

## Verification

```bash
for f in .github/workflows/*.yml; do
  grep -q '^permissions:' "$f" || echo "Missing permissions: $f"
done
grep -rnE 'uses:[[:space:]]*[^./][^@]+@' .github/workflows/ \
  | grep -Ev '@[0-9a-f]{40}([[:space:]]|$)' || echo "All actions are pinned."
grep -rnE 'run:.*\$\{\{ *github\.(event|head_ref)' .github/workflows/ \
  || echo "No untrusted input in one-line scripts."
grep -rn 'pull_request_target' .github/workflows/ || echo "No pull_request_target."
```

The script finds one-line problems only. Read multi-line `run:` blocks yourself, and run `actionlint` and `zizmor .github/workflows/` when they are installed.
