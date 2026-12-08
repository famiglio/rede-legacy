---
name: commit-change
description: Stage, review, and commit single logical changes with Git, with a Conventional Commits message that the repository's Commitlint accepts. Use before every commit, when a commit or its message is rejected, or when choosing a commit type, scope, or emoji.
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
- **GC-7** (must) Write the message in the format of the commit messages standard.

<!-- requirements:end -->

## Prerequisites

- Read the repository's Commitlint and czg configuration: `commitlint.config.*`, `.commitlintrc*`, or a `commitlint` field in `package.json`, `cz.config.*` or `.czrc`, and the presets they extend. Their rules win over the defaults below.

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

4. **Write the message** as `<type>(<scope>): <summary>`, following the commit-messages standard:
   - a type that `type-enum` allows: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, or `revert`;
   - a scope only if `scope-enum` allows it, and none in a single-package repository;
   - the summary in the imperative, lowercase, without a final period, and the header within 72 characters;
   - the emoji of the type after the colon only when `cz.config.*` sets `useEmoji: true`: ✨ feat, 🐛 fix, 📖 docs, 🎨 style, 🧹 refactor, 🚀 perf, 🧪 test, 📦 build, 🤖 ci, ♻️ chore, 🔙 revert;
   - `!` and a `BREAKING CHANGE:` footer for a breaking change, and a body when the reason is not obvious.

   Never run czg from an agent: it waits for answers. Check the message first:

   ```bash
   printf '%s\n' "feat: ✨ add a dry-run flag" | pnpm exec commitlint
   ```

5. **Commit without bypassing hooks:**

   ```bash
   git commit -m "type: concise summary"
   ```

   Never pass `--no-verify`, and never amend or force-push commits already pushed to shared branches (`main`, `release/*`) without maintainer approval.

## Verification

```bash
git log -1 --stat
git status --short
pnpm exec commitlint --last --verbose
```

Confirm `git log -1 --stat` lists only files for the single logical change and no unintended edits or untracked artifacts remain.
