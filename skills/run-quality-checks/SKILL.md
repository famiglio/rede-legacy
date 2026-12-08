---
name: run-quality-checks
description: Run the project's fixers and read-only checks - lint, format, spelling, types, tests - in the right order before committing, and set up the same script names so local runs match CI. Use before a commit or a ready pull request, or when adding quality scripts to package.json.
license: MIT
compatibility: Requires the project's package manager and installed dev dependencies.
metadata:
  author: famiglio
  category: workflow
  standard: quality-checks
---

# Run Quality Checks

Run on your computer the same checks that CI runs, so problems are found before the push.

<!-- requirements:start quality-checks -->

## Requirements

Follow these requirements of the Quality checks standard (`standards/quality-checks.md`). Cite their IDs in reviews and commit messages.

- **QC-1** (must) Read what a script does in `package.json` before you run it, and know which scripts change files (`lint:fix`, `format:fix`) and which only report (`lint:check`, `format:check`, `lint:spelling`, `lint:types`, `test`).
- **QC-2** (must) After editing, run the fixers, then read the diff: they can touch files you did not edit.
- **QC-3** (must) Before each commit, run the read-only checks and the tests that apply, fix every failure, and run the check again.
- **QC-4** (must not) Report that a check passed when it did not run. Name the checks that did not run, and why.
- **QC-5** (must) Configure ESLint, Prettier, and CSpell from the spellbook packages, and put project changes after the shared configuration.
- **QC-6** (must) Keep `lint:check` running every static check, so one command tells whether the project is clean.
- **QC-7** (must) Run the quick checks on the staged files in a `pre-commit` hook, and Commitlint in a `commit-msg` hook, with one hook manager: Lefthook, or Husky when the project already has it.
- **QC-8** (must not) Check the whole repository, or run the full test suite, in a `pre-commit` hook.
- **QC-9** (must) Run the same read-only checks in CI, each as its own step, so the failing one is clear.
- **QC-10** (should) Add project words to `.config/cspell/project-words.txt`, instead of disabling CSpell in a file.
- **QC-11** (must not) Use TypeScript 7 for ESLint until `typescript-eslint` supports it. Install it next to TypeScript 6 when the project needs it.

<!-- requirements:end -->

## Prerequisites

- The dependencies are installed.
- Read the `scripts` of `package.json`, and the workflow files, to find the checks the project has. Never assume that a script only reports: in some projects `lint` also fixes.

## Procedure

1. **After editing, run the fixers**, then read the diff for files you did not mean to change:

   ```bash
   pnpm run lint:fix
   git status --short
   ```

2. **Before committing, run the read-only checks and the tests** that the project has:

   ```bash
   pnpm run lint:check
   pnpm run lint:types
   pnpm run test
   ```

   Fix each failure, and run that check again. An AI review, such as CodeRabbit, does not replace these checks: run it after they pass and the work is committed (see the `review-pull-request` skill).

3. **Report the result truthfully:** the checks you ran, and the ones you did not run, with the reason.

## Script names

`sbx init` creates the `lint:*` and `format:*` scripts below. Add `lint:types` and `test` with the same names, so people and CI can guess them:

| Script          | What it does                                       | Changes files? |
| --------------- | -------------------------------------------------- | -------------- |
| `lint:fix`      | Fixes ESLint problems, then formats the files      | Yes            |
| `lint:check`    | Runs ESLint, the format check, and `lint:spelling` | No             |
| `format:fix`    | Formats the files with Prettier                    | Yes            |
| `format:check`  | Checks the formatting                              | No             |
| `lint:spelling` | Checks the spelling with CSpell                    | No             |
| `lint:types`    | Type-checks every TypeScript project               | No             |
| `test`          | Runs the tests once, without watching              | No             |

In CI, run the read-only scripts, each as its own step when they are separate, so the failing one is clear.

## Verification

```bash
pnpm run lint:check
git status --short
```

Every check passes, and the fixers left no unexpected changes.
