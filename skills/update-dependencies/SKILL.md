---
name: update-dependencies
description: Review, verify, and merge dependency updates - Renovate or Dependabot pull requests, security fixes, and manual major upgrades - without letting unreviewed install scripts or several majors in. Use when reviewing a dependency pull request, fixing a security advisory, or upgrading a package by hand.
license: MIT
compatibility: Requires git >= 2.40 and the project's package manager.
metadata:
  author: famiglio
  category: workflow
  standard: dependencies
---

# Update Dependencies

Update dependencies in small, regular steps, so each change is easy to check and to revert.

<!-- requirements:start dependencies -->

## Requirements

Follow these requirements of the Dependencies standard (`standards/dependencies.md`). Cite their IDs in reviews and commit messages.

- **DP-1** (must) Commit the lock file with every change to a manifest, and install in CI with `pnpm install --frozen-lockfile` or `uv sync --locked`.
- **DP-2** (must) Allow install scripts only for packages you reviewed, in `allowBuilds` of `pnpm-workspace.yaml`.
- **DP-3** (must) Wait before installing new versions: keep pnpm's `minimumReleaseAge` or uv's `exclude-newer`, and set Renovate's `minimumReleaseAge` longer.
- **DP-4** (must) Audit in CI with `pnpm audit --audit-level=high` or `uv audit --locked`, and fix high and critical advisories, or write down why they do not apply.
- **DP-5** (must) Add a dependency only when the platform or an existing dependency cannot do the job, after you check who publishes it and what it brings. Remove unused ones.
- **DP-6** (must) Add a dependency to the package that uses it, keep shared versions in the catalog with `catalog:`, and reference workspace packages with `workspace:*`.
- **DP-7** (should) Use `peerDependencies` for packages that the host provides, such as `eslint` for an ESLint plugin.
- **DP-8** (must) Configure Renovate in one file, `.github/renovate.json5`, with a weekly schedule, grouped minor and patch updates, pinned action digests, and commit messages that pass Commitlint.
- **DP-9** (must) Merge a high or critical security fix as soon as it is verified, review minor and patch updates grouped, and each major update on its own, after reading its migration guide.
- **DP-10** (must) Read the lock file diff of an update, not only the CI result, and look for unexpected packages and install scripts.
- **DP-11** (must not) Automerge major updates.
- **DP-12** (must) Write down every version held back, with the reason and when to remove it.
- **DP-13** (must not) Commit binaries or build output, except intended assets.

<!-- requirements:end -->

## Prerequisites

- CI runs the checks and tests on every dependency pull request.

## Procedure

1. **Sort the updates:**

   | Update                        | What to do                                             |
   | ----------------------------- | ------------------------------------------------------ |
   | High or critical security fix | Merge it as soon as it is verified, before other work. |
   | Patch or minor                | Review them grouped, once a week.                      |
   | Major                         | One pull request each. Read the migration guide first. |

2. **Read the lock file diff**, not only the CI result. Look for new packages that you do not expect, and for packages that need an install script. pnpm runs install scripts only for the packages in `allowBuilds`: approve a new one only after you check it.

3. **For a major upgrade:**
   - Read the release notes and the migration guide.
   - Check the peer dependencies, the Node.js `engines`, and the TypeScript version.
   - Change the code, the configuration, and the tests in the same branch, and run all the checks.
   - Tell the user what changed. A person merges it.

4. **Keep shared versions in one place**, such as the catalog in `pnpm-workspace.yaml`, instead of different versions in each `package.json`.

5. **Update the Python packages that pnpm installs by hand.** Renovate cannot update `pylock.toml`: run `pnpm outdated`, take a release at least 3 days old, then `pnpm update --latest pypi:<name>`.

6. **Write down every version you hold back**, with the reason and when to remove it: in the Renovate rule's `description`, or in an issue.

## References

- **Add, remove, or organize a dependency with pnpm:** follow [pnpm](references/pnpm.md).
- **Check a new dependency, or the supply chain:** follow [security](references/security.md).

## Verification

```bash
git diff --stat -- package.json pnpm-workspace.yaml pnpm-lock.yaml
pnpm install --frozen-lockfile
pnpm audit --audit-level=high
```

Then run the checks and tests of the project. `pnpm audit` reports no new high or critical problems.
