---
name: prepare-release
description: Prepare the next release of a package - choose the SemVer level from the changes since the last tag, including the rules before 1.0.0, bump the version and write the changelog for users with Changesets or commitizen, in a pull request. Use when deciding a version bump, writing a changeset or a CHANGELOG.md entry, configuring Changesets or commitizen, or preparing a release.
license: MIT
metadata:
  author: famiglio
  category: release
  standard: releases
---

# Prepare Release

Choose the version of the next release, and write a changelog that tells users what they gain and what they must change. **Never tag, publish, or push a release without the user's explicit approval.**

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

- The package publishes releases. Skip this skill for a private package without releases.
- Find the release tool: `.changeset/config.json` means Changesets, `[tool.commitizen]` in `pyproject.toml` means commitizen.

## Procedure

1. **List the changes since the last tag:**

   ```bash
   git describe --tags --abbrev=0
   git log --oneline "$(git describe --tags --abbrev=0)"..HEAD
   ```

2. **Decide whether a change breaks users.** Breaking: removing or renaming an option, an export, or a command; changing a schema or an output that tools read; raising the minimum runtime version.

3. **Choose the level:**

   | Change                            | From `1.4.2` | From `0.4.2` |
   | --------------------------------- | ------------ | ------------ |
   | A breaking change                 | `2.0.0`      | `0.5.0`      |
   | A new feature that breaks nothing | `1.5.0`      | `0.5.0`      |
   | A bug fix                         | `1.4.3`      | `0.4.3`      |

   Tell the user the level and why, and name every breaking change. Deprecate before removing when you can, and give the migration steps.

4. **Bump the version and write the changelog with the project's tool,** on a branch:
   - **Changesets:** follow [Changesets](references/changesets.md).
   - **commitizen:** follow [commitizen](references/commitizen.md).

5. **Write the changelog entry for the reader,** newest first, with the date, in the sections `Added`, `Changed`, `Deprecated`, `Removed`, `Fixed`, and `Security`, or in the format that Changesets writes:

   ```markdown
   ## 2.0.0 - 2026-03-14

   ### Removed

   - The `--legacy` flag. Use `--format=v1` instead.
   ```

6. **Open a pull request** with the bump. After a person merges it, give the user the command to tag the release commit on `main`, with a `v` prefix, as in `v1.4.0`. Publish prereleases, such as `1.5.0-alpha.1`, under a tag such as `next`. To publish, use the `publish-package` skill.

## Verification

```bash
git tag --sort=-v:refname | head -n 5
```

The new version is valid SemVer and higher than the latest tag, and the changelog entry says what changed for users and how to upgrade.
