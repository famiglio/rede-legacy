---
id: git-commits
title: Git commits
summary: 'Make commits that hold one logical change, pass the hooks, and are easy to review and revert.'
prefix: GC
labels: [workflow, git]
skills: [commit-change]
status: adopted
---

# Git commits

> Make commits that hold one logical change, pass the hooks, and are easy to review and revert.

## Decision

Each commit holds one logical change, staged by explicit paths and reviewed before it is made. Hooks always run. Shared history is never rewritten: a mistake on `main` is fixed with a new commit.

## Why

A commit with one change is quick to understand and can be reverted without losing anything else. Staging by path keeps secrets, build output, and debug files out of history, where removing them later means rewriting it. Hooks are the cheapest place to catch a problem. Rewriting commits that others already have breaks their branches.

## Requirements

- **GC-1** (must) Keep one logical change per commit. Do not mix unrelated refactors, formatting sweeps, and features.
- **GC-2** (must) Stage explicit paths or hunks, with `git add <path>` or `git add -p`. Run `git add -A` or `git add .` only after you read every path in `git status --short`.
- **GC-3** (must not) Stage `.env*` files, credentials, generated output such as `dist/`, or temporary debug files.
- **GC-4** (must) Read the staged diff, with `git diff --cached`, before you commit.
- **GC-5** (must not) Bypass the hooks with `--no-verify` without a maintainer's approval.
- **GC-6** (must not) Amend or force-push commits that are already on `main` or `release/*` without a maintainer's approval. Fix them with a new commit or `git revert`.
- **GC-7** (must) Write the message in the format of the [commit messages](./commit-messages.md) standard.

## Adopt it

- Install the hooks of the project, such as Lefthook, so every commit runs them.
- Ignore secrets and build output in `.gitignore` (see the [repository baseline](./repository-baseline.md) standard).
- Agents follow the `commit-change` skill.

## Examples

```bash
git status --short
git add src/empty-state.ts tests/empty-state.test.ts
git diff --cached
git commit -m "fix: 🐛 correct the empty state"
git log -1 --stat
```

Breaks the standard:

```bash
git add .
git commit --no-verify -m "various fixes"
```

It can commit secrets and build output (GC-2, GC-3), skips the hooks (GC-5), and mixes unrelated changes (GC-1).

## Exceptions

None

## Related

- [Commit messages](./commit-messages.md): Write commit messages in the Conventional Commits format, so people can scan the history and tools can build changelogs from it.
- [Issue workflow](./issue-workflow.md): Plan every request as GitHub issues, and deliver them on one branch and one pull request, so anyone can resume the work.
