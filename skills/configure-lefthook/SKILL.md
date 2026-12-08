---
name: configure-lefthook
description: Set up fast Git hooks with Lefthook - fix and check the staged files before a commit, check the commit message, and reinstall dependencies after a pull or checkout. Use when working on lefthook.yml, when a hook fails, or when hooks do not run.
license: MIT
compatibility: Requires git >= 2.40 and lefthook 2.
metadata:
  author: famiglio
  category: tooling
  standard: quality-checks
---

# Configure Lefthook

Run quick checks on the staged files at every commit, so small problems never reach the repository. Keep slow checks, such as the full test suite, in CI.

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

- The project is a Git repository with a `package.json`.
- Look for an existing hook manager: `lefthook.yml`, `.config/lefthook.yml`, or `.husky/`. If the project uses Husky, keep it and add the jobs there. Never install a second hook manager.

## Procedure

1. **Install.**
   - In a project that uses the spellbook configs, run `pnpm dlx @famiglio/sbx init lefthook`. It merges the jobs into an existing `lefthook.yml`.
   - By hand:

     ```bash
     pnpm add -D lefthook
     ```

     Add `"prepare": "lefthook install"` to the scripts, so `pnpm install` installs the hooks. With pnpm, also allow the package's own install script, which sets up the `lefthook` binary, in `pnpm-workspace.yaml`:

     ```yaml
     allowBuilds:
       lefthook: true
     ```

2. **Write the configuration**, in `lefthook.yml` or `.config/lefthook.yml`:

   ```yaml
   assert_lefthook_installed: true

   pre-commit:
     piped: true
     jobs:
       - name: 'lint'
         run: 'pnpm exec eslint --no-warn-ignored --fix {staged_files}'
         stage_fixed: true
       - name: 'format'
         run: 'pnpm exec prettier --ignore-unknown --write {staged_files}'
         stage_fixed: true
       - name: 'lint:spelling'
         run: 'pnpm exec cspell --no-progress --no-summary --no-must-find-files {staged_files}'

   commit-msg:
     jobs:
       - name: 'lint:commit'
         run: 'pnpm exec commitlint --edit {1} --verbose'

   post-merge:
     jobs:
       - name: 'install'
         files: 'git diff --name-only HEAD@{1} HEAD'
         glob: 'pnpm-lock.yaml'
         run: 'pnpm install'
   ```

   - `piped: true` runs the jobs in order, so Prettier formats what ESLint fixed.
   - `stage_fixed: true` adds the fixes to the commit.
   - `{staged_files}` keeps the hook fast. Never check the whole repository in `pre-commit`.
   - Add a `fail_text` to tell people how to fix a failure.

3. **When a hook fails, fix the problem and commit again.** Never skip hooks with `--no-verify` or `LEFTHOOK=0` unless the user asks. A person can skip one job with `LEFTHOOK_EXCLUDE=<job> git commit …`.

## Verification

```bash
pnpm exec lefthook validate
pnpm exec lefthook check-install
pnpm exec lefthook run pre-commit
```

The first command prints `All good`, the second finds the hooks installed, and the third passes.
