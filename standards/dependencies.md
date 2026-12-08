---
id: dependencies
title: Dependencies
summary: 'Add few dependencies, install them from a lock file, and update them in small, reviewed, delayed steps.'
prefix: DP
labels: [dependencies, security]
skills: [update-dependencies, configure-renovate]
status: adopted
---

# Dependencies

> Add few dependencies, install them from a lock file, and update them in small, reviewed, delayed steps.

## Decision

Node.js projects manage dependencies with pnpm, and Python projects with uv. Shared versions live in one place: the catalog of `pnpm-workspace.yaml`, or `pyproject.toml`. Every install in CI uses the frozen lock file, install scripts run only for packages someone reviewed, and new releases wait a few days before anyone installs them. Renovate opens grouped update pull requests once a week, and people review them before a person merges them.

## Why

Every dependency runs with the project's permissions, and a compromised release is usually found and yanked within days. A lock file makes every install the same, a release delay leaves time for the yank, and reviewed install scripts stop the most common attack. Small, regular updates are easy to check and to revert; a year of updates at once is neither. Fewer dependencies mean fewer of all these problems.

## Requirements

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

## Adopt it

- Pin pnpm in `packageManager`, and keep its settings and catalog in `pnpm-workspace.yaml`. For Python, follow the [Python projects](./bootstrap-python-project.md) standard.
- Install the Renovate app, and configure it with the `configure-renovate` skill.
- Add `pnpm audit` or `uv audit` to CI (see the [continuous integration](./continuous-integration.md) standard).
- Agents review and apply updates with the `update-dependencies` skill.
- pnpm 12 can also install Python packages, but the feature is experimental and applies no release delay to them. Prefer uv for Python; if a Node.js project uses pnpm for a few Python tools, pin each one exactly and update it by hand.

## Examples

`pnpm-workspace.yaml`:

```yaml
catalog:
  typescript: ^5.9.0
allowBuilds:
  lefthook: true
minimumReleaseAge: 1440
```

`.github/renovate.json5`:

```json5
{
  $schema: 'https://docs.renovatebot.com/renovate-schema.json',
  extends: ['config:recommended', 'helpers:pinGitHubActionDigests'],
  schedule: ['before 6am on monday'],
  minimumReleaseAge: '3 days',
  prCreation: 'not-pending',
  rangeStrategy: 'bump',
  semanticCommitType: 'build',
  semanticCommitScope: null,
}
```

Breaks the standard: `pnpm install` without `--frozen-lockfile` in CI (DP-1), a new package added to `allowBuilds` because the install failed (DP-2), and a Renovate rule that automerges majors (DP-11).

## Exceptions

- A security fix may skip the release delay of DP-3, after a person checks the release.

## Related

- [Continuous integration](./continuous-integration.md): Check every pull request with fast, repeatable GitHub Actions workflows that hold no more power than they need.
- [Releases](./releases.md): Choose SemVer versions that show the risk of an update, write changelogs for users, and publish from CI with provenance.
