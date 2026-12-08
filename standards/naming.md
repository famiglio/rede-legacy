---
id: naming
title: Naming
summary: 'Name files, folders, scripts, and workflows in one predictable way, so they work on every system and anyone can guess them.'
prefix: NM
labels: [naming, code]
skills: []
status: adopted
---

# Naming

> Name files, folders, scripts, and workflows in one predictable way, so they work on every system and anyone can guess them.

## Decision

Files and folders are named in lowercase kebab-case, except the standard uppercase names and the names that tools or frameworks require. `package.json` scripts follow `action[:target][:modifier]`, so `pnpm lint:check` reads and `pnpm lint:fix` writes. GitHub Actions workflows are named after what they do, starting with a verb.

## Why

Mixed case breaks on systems that ignore it: macOS and Windows see `Foo.ts` and `foo.ts` as one file, Linux and CI as two. Spaces and accents break scripts and URLs. One pattern for scripts lets anyone guess the command without reading `package.json`, and tells them whether it changes files. A workflow named `ci.yml` says nothing; `check-code-quality.yml` says what fails when it is red.

## Requirements

### Files and folders

- **NM-1** (must) Name new files and folders in lowercase ASCII kebab-case, such as `parse-config.ts`. No spaces, uppercase letters, underscores, or accented letters.
- **NM-2** (must) Use lowercase extensions, and `.yml` rather than `.yaml` unless a tool requires `.yaml`.
- **NM-3** (must) Keep the standard uppercase names, such as `README.md`, `LICENSE`, `CHANGELOG.md`, `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `Dockerfile`, and `Makefile`.
- **NM-4** (must) Keep the names that tools and frameworks require, such as `SKILL.md`, `.github/PULL_REQUEST_TEMPLATE.md`, `app/[id]/page.tsx`, or PascalCase components, and write the project's exceptions in its docs.
- **NM-5** (should) Add a role with a dot: `parse-config.test.ts`, `rede.schema.json`.
- **NM-6** (must) Rename with `git mv`, only the files in the task, and update every import and link. Rename a change of case in two steps.

### Scripts

- **NM-7** (must) Name `package.json` scripts `action[:target][:modifier]`, in lowercase, with `:` between parts and `-` inside a part: `lint:fix`, `build:registry:check`.
- **NM-8** (must) End with the modifier: `check` reads only and fails on errors, `fix` changes files, `watch` keeps running.
- **NM-9** (must) Group the static checks under `lint:`, with full words, such as `lint:spelling` and `lint:types`, and keep `lint:check` running all of them.
- **NM-10** (must) Keep the usual names `build`, `dev`, `start`, and `test`, and lifecycle scripts such as `prepare`. Never name a script like a package manager command, such as `install`, `publish`, or `version`.
- **NM-11** (should) Keep the `scripts` object sorted alphabetically.
- **NM-12** (must) Name the files in `scripts/` in lowercase kebab-case, such as `scripts/build-registry.ts`.
- **NM-13** (must not) Change what a script does just to rename it. Update the workflows, hooks, and docs that call it.

### Workflows

- **NM-14** (must) Name a workflow file after what it does, starting with a verb, in kebab-case with `.yml`: `check-code-quality.yml`, `publish-npm.yml`.
- **NM-15** (must not) Use a generic workflow name, such as `ci.yml`, `main.yml`, `workflow.yml`, `pipeline.yml`, or `actions.yml`.
- **NM-16** (should) Write the `name:` inside a workflow in title case, for people: `Check Code Quality`.
- **NM-17** (must) Keep the job names when you rename a workflow: the branch ruleset requires checks by job name.

## Adopt it

- New files follow the standard from now on. Rename existing ones only in a change made for that, with `git mv`.
- Write the project's exceptions, such as PascalCase components, in its docs.
- No skill applies this standard alone: every skill that creates a file, a script, or a workflow follows it.

| Script          | What it does                         |
| --------------- | ------------------------------------ |
| `build`         | Builds the project                   |
| `format:check`  | Checks the formatting, without edits |
| `format:fix`    | Formats the files                    |
| `lint:check`    | Runs every static check, read-only   |
| `lint:fix`      | Fixes what the checks can fix        |
| `lint:spelling` | Checks the spelling                  |
| `lint:types`    | Runs the type check                  |
| `test`          | Runs the tests                       |

## Examples

Find names that break NM-1:

```bash
git ls-files | grep -E '[A-Z_ ]' \
  | grep -vE '(^|/)(README|LICENSE|CHANGELOG|AGENTS|CLAUDE|CONTRIBUTING|CODE_OF_CONDUCT|SECURITY|SKILL)(\.md)?$|(^|/)(Dockerfile|Makefile)$|^\.github/(ISSUE_TEMPLATE|PULL_REQUEST_TEMPLATE)' \
  || echo "No unexpected names."
ls .github/workflows | grep -E '[A-Z_ ]|\.yaml$|^(ci|main|workflow|pipeline|actions)\.yml$' || echo "Workflow names are fine."
```

A change of case in two steps (NM-6):

```bash
git mv Foo.ts foo.tmp.ts
git mv foo.tmp.ts foo.ts
```

Breaks the standard: `My Notes.MD` (NM-1, NM-2), a `typecheck` script (NM-9), and `.github/workflows/ci.yml` (NM-15).

## Exceptions

- Names that a tool, a framework, or a registry requires (NM-4).

## Related

- [Repository baseline](./repository-baseline.md): Give every repository the same baseline files, pinned runtimes, and a tidy root, so anyone can clone, set up, and understand it.
