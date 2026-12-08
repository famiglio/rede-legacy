---
id: repository-baseline
title: Repository baseline
summary: 'Give every repository the same baseline files, pinned runtimes, and a tidy root, so anyone can clone, set up, and understand it.'
prefix: RB
labels: [workflow, git, editor]
skills: [audit-repository, bootstrap-repository]
status: adopted
---

# Repository baseline

> Give every repository the same baseline files, pinned runtimes, and a tidy root, so anyone can clone, set up, and understand it.

## Decision

Every Famiglio repository has the same baseline at its root: a README that sets the project up from a fresh clone, a license, `.gitignore`, `.gitattributes`, and `.editorconfig`. It pins its runtime and package manager, keeps tool configuration in `.config/` when the tool reads it from there, and never tracks dependencies, build output, or local secrets. A new repository starts from a Famiglio starter (`starter-package`, `starter-monorepo`, `starter-nextjs`, or a Python project with uv), built one reviewed step at a time.

## Why

A person, or an agent, joining a project should be able to clone, install, and run its checks from the README alone. Pinned versions make computers and CI agree. Line endings and indentation committed to the repository stop the whitespace diffs that come from each person's settings. A short root shows what people look for first. Tracked build output and secrets bloat the history and leak, and removing them later means rewriting it. Starting from a starter, instead of adding tools one by one, gives every project the same setup.

## Requirements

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

## Adopt it

- A new repository: agents follow the `bootstrap-repository` skill, which runs each step with its skill and the spellbook skills.
- An existing repository: agents follow the `audit-repository` skill, which checks the baseline and fixes what the user approves.
- EditorConfig, VS Code, ESLint, Prettier, CSpell, Commitlint, czg, and the tsconfig files come from spellbook, with its own skills or `pnpm dlx @famiglio/sbx init <tool>`.
- Set up Git once on each computer: an identity, `init.defaultBranch = main`, `pull.rebase = true`, and `fetch.prune = true`. That is a personal setup, not part of the repository.

## Examples

The checks of the baseline:

```bash
for f in README.md LICENSE .gitignore .gitattributes .editorconfig; do
  test -f "$f" || echo "Missing: $f"
done
git ls-files --cached --ignored --exclude-standard
git ls-files --eol | grep -E 'i/crlf|i/mixed'
```

A `.gitignore` for a Node.js project:

```gitignore
node_modules/
dist/
coverage/
*.tsbuildinfo
*.log
.env
.env.*
!.env.example
```

Breaks the standard: a README that says only "run the app" (RB-1), a tracked `dist/` folder (RB-7), and `.cspell.json`, `.lefthook.yml`, and ten other dotfiles at the root (RB-10).

## Exceptions

- A tool that only reads its configuration from the root keeps it there (RB-10).
- A repository without code, such as a documentation site, skips RB-4.

## Related

- [Branch protection](./branch-protection.md): Protect the default branch with a ruleset, so every change reaches it through a pull request with passing checks.
- [Issue workflow](./issue-workflow.md): Plan every request as GitHub issues, and deliver them on one branch and one pull request, so anyone can resume the work.
