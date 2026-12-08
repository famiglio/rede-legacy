---
name: commit-change
description: Stage, review, and commit single logical changes cleanly with Git. Use when preparing staged diffs, running pre-commit checks, or verifying commit atomicity and working tree status.
license: MIT
compatibility: Requires git >= 2.40 inside an initialized Git repository.
metadata:
  author: famiglio
  category: workflow
  standard: git-commits
---

# Commit Change

Execute clean, atomic, reversible Git commits that isolate single logical changes and pass local quality gates before entering history.

<!-- requirements:start git-commits -->

## Requirements

Follow these requirements of the Git commits standard (`standards/git-commits.md`). Cite their IDs in reviews and commit messages.

- **GC-1** (must) Keep one logical change per commit. Do not mix unrelated refactors, formatting sweeps, and features.
- **GC-2** (must) Stage explicit paths or hunks, with `git add <path>` or `git add -p`. Run `git add -A` or `git add .` only after you read every path in `git status --short`.
- **GC-3** (must not) Stage `.env*` files, credentials, generated output such as `dist/`, or temporary debug files.
- **GC-4** (must) Read the staged diff, with `git diff --cached`, before you commit.
- **GC-5** (must not) Bypass the hooks with `--no-verify` without a maintainer's approval.
- **GC-6** (must not) Amend or force-push commits that are already on `main` or `release/*` without a maintainer's approval. Fix them with a new commit or `git revert`.
- **GC-7** (must) Write the message in the format of the [commit messages](./writing-commit-messages.md) standard.

<!-- requirements:end -->

## Prerequisites

- Write the message with the `writing-commit-messages` skill, which reads the repository's Commitlint and czg configuration.

## Execution Steps

1. **Inspect working tree and unstaged diff:**

   ```bash
   git status --short
   git diff
   ```

2. **Stage only files belonging to one logical change:**

   ```bash
   git add path/to/file1 path/to/file2
   git add -p path/to/file3
   ```

   Use `git add -p` when one file contains two changes.

   Never blindly run `git add -A` or `git add .` without verifying every modified and untracked path in `git status --short`. Never stage `.env*`, keys, build outputs (`dist/`), or temporary scripts.

3. **Review staged diff before committing:**

   ```bash
   git diff --cached
   ```

4. **Commit without bypassing hooks:**

   ```bash
   git commit -m "type: concise summary"
   ```

   Never pass `--no-verify`, and never amend or force-push commits already pushed to shared branches (`main`, `release/*`) without maintainer approval.

## Verification

```bash
git log -1 --stat
git status --short
```

Confirm `git log -1 --stat` lists only files for the single logical change and no unintended edits or untracked artifacts remain.
