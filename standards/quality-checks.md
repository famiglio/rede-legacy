---
id: quality-checks
title: Quality checks
summary: 'Run the same linters, formatter, spelling, type, and test checks on every computer, in Git hooks, and in CI, with scripts that say whether they change files.'
prefix: QC
labels: [quality, tooling, formatting]
skills: [run-quality-checks, configure-lefthook]
status: adopted
---

# Quality checks

> Run the same linters, formatter, spelling, type, and test checks on every computer, in Git hooks, and in CI, with scripts that say whether they change files.

## Decision

Every Famiglio JavaScript or TypeScript project checks its code with ESLint, formats it with Prettier, checks its spelling with CSpell, type-checks it with TypeScript, and runs its tests, from the shared spellbook configurations: `@famiglio/eslint-plugin`, `@famiglio/prettier-config`, and `@famiglio/cspell-config`. The same scripts run on a computer, in Lefthook hooks on the staged files, and in CI. `lint:fix` changes files; `lint:check` only reports. Python projects use Ruff, as the [Python projects](./bootstrap-python-project.md) standard says.

## Why

A problem found on the computer costs a minute; the same problem found in CI costs a push and a wait, and one found in review costs a person's time. Shared configurations stop every project from debating spaces, quotes, and rules again. Hooks on the staged files stay fast enough that nobody skips them; the full checks run in CI, where they cannot be skipped. A check that is said to pass but did not run is worse than none, because people trust it.

## Requirements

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

## Adopt it

- Install the configurations with the spellbook skills, or with `pnpm dlx @famiglio/sbx init eslint prettier cspell`.
- Install Lefthook with the `configure-lefthook` skill. It has no spellbook package.
- Add the CI steps with the `create-github-workflow` skill.
- Agents run the checks with the `run-quality-checks` skill.

| Script          | What it does                                       | Changes files? |
| --------------- | -------------------------------------------------- | -------------- |
| `lint:fix`      | Fixes ESLint problems, then formats the files      | Yes            |
| `lint:check`    | Runs ESLint, the format check, and `lint:spelling` | No             |
| `format:fix`    | Formats the files with Prettier                    | Yes            |
| `format:check`  | Checks the formatting                              | No             |
| `lint:spelling` | Checks the spelling with CSpell                    | No             |
| `lint:types`    | Type-checks every TypeScript project               | No             |
| `test`          | Runs the tests once, without watching              | No             |

## Examples

`eslint.config.mjs`, with a project change after the shared configuration:

```js
import { defineConfig } from 'eslint/config';
import famiglio from '@famiglio/eslint-plugin';

export default defineConfig([
  famiglio.configs.recommended,
  {
    files: ['scripts/**/*.ts'],
    rules: { 'jsdoc/require-jsdoc': 'off' },
  },
]);
```

`.config/lefthook.yml`:

```yaml
pre-commit:
  piped: true
  jobs:
    - name: 'lint'
      run: 'pnpm exec eslint --no-warn-ignored --fix {staged_files}'
      stage_fixed: true
    - name: 'format'
      run: 'pnpm exec prettier --ignore-unknown --write {staged_files}'
      stage_fixed: true
commit-msg:
  jobs:
    - name: 'lint:commit'
      run: 'pnpm exec commitlint --edit {1} --verbose'
```

Breaks the standard: a `lint` script that also fixes files (QC-1), "all checks pass" when the tests did not run (QC-4), and `pnpm test` in `pre-commit` (QC-8).

## Exceptions

- A project without TypeScript skips `lint:types`, and one without tests says so in its README.

## Related

- [Naming](./naming.md): Name files, folders, scripts, and workflows in one predictable way, so they work on every system and anyone can guess them.
- [Git commits](./git-commits.md): Make commits that hold one logical change, pass the hooks, and are easy to review and revert.
