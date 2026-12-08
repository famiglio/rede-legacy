---
name: audit-repository
description: Audit and improve a repository's baseline - README, LICENSE, ignore and attribute files, EditorConfig, pinned runtimes, a tidy root, and no tracked build output - so anyone can clone, set up, and check it with a few documented commands. Use when setting up a new repository, onboarding to one, or reviewing its root files.
license: MIT
compatibility: Requires git >= 2.40.
metadata:
  author: famiglio
  category: workflow
  standard: repository-baseline
---

# Audit Repository

A new person, or agent, can clone the repository, install it, and run its checks from the README alone.

<!-- requirements:start repository-baseline -->

## Requirements

Follow these requirements of the Repository baseline standard (`standards/repository-baseline.md`). Cite their IDs in reviews and commit messages.

- **RB-1** (must) Keep `README.md` at the root, with the purpose, the prerequisites, the setup from a fresh clone, and the checks. Take its commands from the manifests and workflows.
- **RB-2** (must) Keep `LICENSE`, or a notice for a private repository, at the root.
- **RB-3** (should) Give public or shared repositories `CONTRIBUTING.md`, `SECURITY.md`, and, when teams own parts of the code, `.github/CODEOWNERS`.
- **RB-4** (must) Pin the runtime and the package manager, such as `.nvmrc`, `engines`, and `packageManager` for Node.js, or `.python-version` for Python.
- **RB-5** (must) Ignore dependencies, build output, caches, logs, and local secrets in `.gitignore`, and keep an `.env.example` tracked.
- **RB-6** (must not) Ignore lockfiles, such as `pnpm-lock.yaml` or `uv.lock`.
- **RB-7** (must not) Track generated files, such as `node_modules/`, `dist/`, `coverage/`, `*.tsbuildinfo`, `*.log`, or `.DS_Store`.
- **RB-8** (must) Commit a `.gitattributes` that stores text files with LF line endings and marks binary files as `binary`.
- **RB-9** (must) Commit an `.editorconfig` with `root = true`, from `@famiglio/editorconfig` when the project uses spellbook.
- **RB-10** (should) Put tool configuration in `.config/<tool>.<ext>` when the tool reads it from there by itself, and leave at the root what a tool requires there. Never move a file with a `--config` flag.
- **RB-11** (should) Share editor settings and recommended extensions in `.vscode/` when the team uses VS Code.
- **RB-12** (must) Start a new repository from the files of a Famiglio starter, one reviewed step per issue, and say in its issue why a step was skipped.
- **RB-13** (must not) Create, move, or delete files outside the task. Report missing baseline files instead.

<!-- requirements:end -->

## Prerequisites

- Read `git status --short`, the root files, the manifests, and the existing setup instructions.
- Change only what the task asks. Report other missing items to the user.

## Procedure

1. **Check the baseline files:**

   | File             | How                                                        |
   | ---------------- | ---------------------------------------------------------- |
   | `README.md`      | Purpose, prerequisites, setup, checks                      |
   | `LICENSE`        | Or a notice for a private repository                       |
   | `.gitignore`     | [.gitignore](references/gitignore.md)                      |
   | `.gitattributes` | [.gitattributes](references/gitattributes.md)              |
   | `.editorconfig`  | `pnpm dlx @famiglio/sbx init editorconfig`, from spellbook |

   Public or shared repositories also need `CONTRIBUTING.md`, `SECURITY.md`, and, when teams own parts of it, `.github/CODEOWNERS`.

2. **Pin the runtime and the package manager:** `.nvmrc` and `engines` for Node.js, `packageManager` for pnpm. For other languages, use `.python-version`, `rust-toolchain.toml`, or `mise.toml`.

3. **Write the setup in the README** as a short sequence that works from a fresh clone. Take the commands from `package.json` and the workflows: never invent one.

4. **Keep the root tidy.** Move tool configuration to `.config/` when the tool reads it from there, such as CSpell and Lefthook (follow [.config/](references/dot-config.md)). Leave files that a tool requires at the root.

5. **Keep agent entry files short.** `AGENTS.md` links to the standards instead of copying them. `CLAUDE.md` exists and imports `AGENTS.md` with the line `@AGENTS.md`: Claude Code does not read `AGENTS.md` by itself. If it is missing, create it with the `adopt-famiglio` skill.

6. **Look for tracked build output** with the script below. Before removing a file from Git, check that it is generated and not a source asset or a test fixture, and ask the user.

7. **Check that a ruleset protects the default branch:** `gh api repos/{owner}/{repo}/rules/branches/<default-branch>` lists its rules. If it lists none, set one up with the `configure-branch-ruleset` skill.

8. **For VS Code teams, check `.vscode/`:** shared settings and recommended extensions, from the spellbook VS Code skill.

## Verification

```bash
for f in README.md LICENSE .gitignore .gitattributes .editorconfig; do
  test -f "$f" || echo "Missing: $f"
done
git ls-files \
  | grep -E '(^|/)(node_modules|dist|build|coverage|\.next|\.turbo|\.vercel)/|(^|/)(\.DS_Store|Thumbs\.db)$|(\.tsbuildinfo|\.log)$' \
  || echo "No tracked build output."
test -f AGENTS.md && { grep -qx '@AGENTS.md' CLAUDE.md 2> /dev/null || echo "CLAUDE.md does not import AGENTS.md"; }
```

Nothing is missing, and no build output is tracked.
