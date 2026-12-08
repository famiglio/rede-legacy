---
name: bootstrap-node-project
description: Start a Node.js and TypeScript project with pnpm and the famiglio tools - package.json fields, .nvmrc, the spellbook configurations installed with sbx init, strict TypeScript, Vitest, the standard script names, Git hooks, releases, and a CI workflow. Use when creating a Node.js library, app, or command-line tool, or when adding the missing checks to a young Node.js project.
license: MIT
compatibility: Requires Node.js 22 or later, pnpm 10 or later, and Git. Tested with Node.js 26 and pnpm 12.
metadata:
  author: famiglio
  category: tooling
  standard: node-projects
---

# Bootstrap Node Project

A new Node.js project starts with a pinned runtime, a lock file, and the checks that run before each commit and in CI. This skill puts the steps in order, and each step names the skill that holds the details. For several packages in one repository, use the `bootstrap-monorepo` skill.

<!-- requirements:start node-projects -->

## Requirements

Follow these requirements of the Node.js projects standard (`standards/node-projects.md`). Cite their IDs in reviews and commit messages.

- **NP-1** (must) Pin Node.js in `.nvmrc` and `engines`, and pnpm in `packageManager`.
- **NP-2** (must) Set `"type": "module"`, and mark an app or a command-line tool `"private": true`.
- **NP-3** (must) Install the shared configurations with `pnpm dlx @famiglio/sbx init`, after a dry run, instead of copying configuration files from another project.
- **NP-4** (must) Extend a `@famiglio/typescript-config` preset: a `check/` preset in `tsconfig.json`, a `build/` preset in `tsconfig.build.json` for a project that compiles, and a `check/` preset followed by one `test/` preset in `tests/tsconfig.json`.
- **NP-5** (must) Keep the strict settings of the presets. Never use `any`; use `unknown` and narrow it.
- **NP-6** (must) Install TypeScript 7 as `@typescript/native` next to TypeScript 6 as `typescript` while `typescript-eslint` does not support TypeScript 7, and use only options that both accept.
- **NP-7** (must) Provide the scripts `lint:check`, `lint:fix`, `lint:types`, `test`, and, when the project builds, `build` (see the naming standard).
- **NP-8** (must) Test with Vitest, in `tests/` (see the testing standard).
- **NP-9** (should) For a library, declare `exports`, `files`, `license`, and `repository` in `package.json` from the start.

<!-- requirements:end -->

## Prerequisites

- Node.js and pnpm are installed: `node --version`, `pnpm --version`.
- The person has chosen the name and the kind of project: a library that others install, or an app or command-line tool.

## Procedure

1. **Create the project** in an empty Git repository:

   ```bash
   git init
   node --version | sed 's/^v//' > .nvmrc
   pnpm init
   ```

2. **Complete `package.json`:**

   ```json
   {
     "name": "@scope/my-package",
     "version": "0.0.0",
     "description": "One sentence about what it does.",
     "type": "module",
     "license": "MIT",
     "engines": { "node": ">=22" }
   }
   ```

   Add `"private": true` to an app. For a library, add `exports`, `files`, and the repository fields with the `publish-package` skill. Remove the `main` and `test` placeholders of `pnpm init`.

3. **Install the spellbook configurations** for ESLint, Prettier, CSpell, EditorConfig, Commitlint, czg, Lefthook, and VS Code:

   ```bash
   pnpm dlx @famiglio/sbx init --auto --dry-run
   pnpm dlx @famiglio/sbx init --auto
   ```

   Read the dry run first. It creates `pnpm-workspace.yaml`, each configuration file, and the scripts, and installs the Git hooks. To set up a tool by hand, use its spellbook skill.

4. **Add TypeScript,** which `sbx init` does not set up, with the spellbook TypeScript skill:

   ```bash
   pnpm add -D @famiglio/typescript-config @types/node \
     "@typescript/native@npm:typescript@7.1.0-beta" \
     "typescript@npm:@typescript/typescript6@^6.0.2"
   ```

   TypeScript 7 gives `tsc`; TypeScript 6, under the name `typescript`, is what `typescript-eslint` and VS Code load. Add a `tsconfig.json` that extends a `check/` preset, such as `@famiglio/typescript-config/check/node-library.json`, a `tsconfig.build.json` with a `build/` preset for a project that compiles, and a `tests/tsconfig.json` that lists the `check/` preset, then `@famiglio/typescript-config/test/vitest.json`.

5. **Add tests** with the `add-tests` skill (Vitest), and write the first test in `tests/`.

6. **Name the scripts** as the naming standard says (`action[:target][:modifier]`), and check them with the `run-quality-checks` skill:

   | Script       | Runs                                                  |
   | ------------ | ----------------------------------------------------- |
   | `lint:check` | ESLint, Prettier, CSpell, and `lint:types`, read-only |
   | `lint:fix`   | ESLint and Prettier fixes                             |
   | `lint:types` | `tsc`                                                 |
   | `test`       | `vitest run`                                          |
   | `build`      | The build, for a library or an app                    |

7. **Add the shared files** with the `audit-repository` skill: `.gitignore`, `.gitattributes`, `.editorconfig`, the README, and the license. Add dependencies with the `update-dependencies` skill.

8. **Set up releases** for a published package with the `prepare-release` skill: Changesets, or commitizen with `version_provider = 'npm'`.

9. **Add CI** with the `create-github-workflow` skill: `pnpm install --frozen-lockfile`, then `pnpm lint:check`, `pnpm test`, and `pnpm build`, each as its own step.

10. **Protect the default branch** with the `configure-branch-ruleset` skill, after the first push and the first pull request with passing checks.

## Verification

```bash
pnpm install --frozen-lockfile
pnpm lint:check
pnpm test
```

Every command passes, and a commit with a message such as `bad message` is rejected by the hook.
