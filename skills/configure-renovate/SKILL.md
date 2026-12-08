---
name: configure-renovate
description: Configure Renovate for weekly, grouped dependency pull requests with a release cooldown, pinned GitHub Actions, pnpm catalogs, and commit messages that pass Commitlint. Use when creating or changing renovate.json or .github/renovate.json5, or when Renovate opens no pull requests or wrong ones.
license: MIT
compatibility: Requires the Renovate GitHub app, or a self-hosted Renovate.
metadata:
  author: famiglio
  category: tooling
  standard: dependencies
---

# Configure Renovate

Get pull requests for dependency updates, grouped, on a schedule, and only after a release had time to be yanked. Use the `update-dependencies` skill to review them.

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

- The [Renovate app](https://github.com/apps/renovate) can access the repository. Check in the repository settings, under GitHub Apps.
- CI runs on every pull request.
- Read any existing `renovate.json`, `renovate.json5`, `.github/renovate.json5`, or `renovate` field in `package.json`. Keep one configuration.

## Procedure

1. **Start from this configuration,** in `.github/renovate.json5`:

   ```json5
   {
     $schema: 'https://docs.renovatebot.com/renovate-schema.json',
     extends: ['config:recommended', 'helpers:pinGitHubActionDigests'],
     schedule: ['before 6am on monday'],
     labels: ['dependencies'],
     minimumReleaseAge: '3 days',
     prCreation: 'not-pending',
     rangeStrategy: 'bump',
     packageRules: [
       {
         matchManagers: ['npm'],
         matchUpdateTypes: ['minor', 'patch'],
         groupName: 'npm non-major dependencies',
       },
       {
         matchManagers: ['github-actions'],
         matchUpdateTypes: ['minor', 'patch', 'digest', 'pinDigest'],
         groupName: 'GitHub Actions',
       },
     ],
   }
   ```

   - `minimumReleaseAge` waits before proposing a release, so a compromised version can be yanked first. With pnpm, keep it longer than pnpm's own `minimumReleaseAge`, or pnpm refuses to install the version.
   - `prCreation: 'not-pending'` opens the pull request only when the versions are old enough.
   - `rangeStrategy: 'bump'` raises the ranges, also in pnpm catalogs, instead of only the lock file.
   - Never automerge major updates.

2. **Make the commit messages pass Commitlint.** `config:recommended` writes `chore(deps): …` and `fix(deps): …`. With `@famiglio/commitlint-config`, `deps` is not an allowed scope, so set the type and drop the scope:

   ```json5
   semanticCommits: 'enabled',
   semanticCommitType: 'build',
   semanticCommitScope: null,
   commitMessageTopic: '{{depName}}',
   packageRules: [
     { matchPackageNames: ['*'], semanticCommitType: 'build', semanticCommitScope: null },
     { matchManagers: ['github-actions'], semanticCommitType: 'ci' },
   ],
   ```

   Pull requests are squash-merged, so the title is the commit message: the PR title check validates it.

3. **Write the reason for every exception** in its `description`, such as a package held back or a range that must not change.

## Verification

- Optionally, check the configuration with `renovate-config-validator`, from the `renovate` package.
- After the next run, the repository has a "Dependency Dashboard" issue, and every Renovate pull request title passes Commitlint.
