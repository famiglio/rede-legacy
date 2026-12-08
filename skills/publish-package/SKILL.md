---
name: publish-package
description: Make a package ready to publish to npm, JSR, or PyPI - check its metadata and the files it contains, and publish it from CI with trusted publishing and provenance, after a person approves. Use when preparing the first release of a package, adding a publish workflow, checking what a package contains, or publishing a release.
license: MIT
metadata:
  author: famiglio
  category: release
  standard: releases
---

# Publish Package

A release cannot be fully undone: npm and PyPI never accept the same version twice. Find the problems before it is public, and publish from CI, where no long-lived token can leak. **Never publish, tag, or push a release without the user's explicit approval.**

<!-- requirements:start releases -->

## Requirements

Follow these requirements of the Releases standard (`standards/releases.md`). Cite their IDs in reviews and commit messages.

- **RL-1** (must) From `1.0.0`, release a breaking change as `major`, a compatible feature or a deprecation as `minor`, and a compatible fix as `patch`.
- **RL-2** (must) Before `1.0.0`, release a breaking change or a feature as `minor`, and a fix as `patch`. Never reach `1.0.0` by mistake: no `major` changeset on `0.x`, and `major_version_zero = true` with commitizen.
- **RL-3** (must) Treat as breaking: removing or renaming an option, an export, or a command, changing a schema or an output that tools read, and raising the minimum runtime version.
- **RL-4** (should) Deprecate before you remove, and give the migration steps.
- **RL-5** (must) Change the version and the changelog in a pull request, with Changesets or commitizen, never by hand in one file.
- **RL-6** (must) Keep `CHANGELOG.md` newest first, with ISO dates, and say what changes for the reader and how to migrate.
- **RL-7** (must not) Paste raw commit messages, such as "fix tests" or "wip", into the changelog.
- **RL-8** (must) Add a changeset only when a published package changes for its users, not for tests, CI, or internal docs.
- **RL-9** (must) Tag the release commit on `main` after the merge, with a `v` prefix, as in `v1.4.0`. Never move or delete a published tag.
- **RL-10** (must) Read the contents of the package before you publish it: no secrets, coverage reports, build leftovers, or internal documents.
- **RL-11** (must) Publish from CI with trusted publishing and provenance. Never keep a registry token in a repository secret or on a computer.
- **RL-12** (must) Publish a prerelease, such as `1.5.0-alpha.1`, under its own tag, never `latest`.
- **RL-13** (must) Publish a pnpm workspace with `pnpm publish`, which replaces `workspace:` and `catalog:` versions.
- **RL-14** (should) Upload a new Python package, or a new publishing workflow, to TestPyPI first.
- **RL-15** (must not) Let an agent tag, publish, or push a release without a person's approval.

<!-- requirements:end -->

## Prerequisites

- The version and the changelog are ready (see the `prepare-release` skill).
- `main` is up to date, the working tree is clean, and CI passes on the release commit.

## Choose the registry

- **npm:** follow [npm](references/npm.md).
- **JSR:** follow [JSR](references/jsr.md).
- **PyPI:** follow [PyPI](references/pypi.md).

In every case, show the user the list of files in the package, add or check the publish workflow with the `create-github-workflow` skill, and do a dry run. Tell the user the registry settings to change, such as the trusted publisher, and the tag that starts the release.

## Verification

The dry run of the registry passes, the package holds only what users need, and the publish workflow uses trusted publishing, with `id-token: write` only in its publish job.
