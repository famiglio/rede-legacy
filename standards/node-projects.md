---
id: node-projects
title: Node.js projects
summary: 'Start every Node.js project with pnpm, strict TypeScript, the spellbook configurations, and the same scripts, so anyone can move between projects.'
prefix: NP
labels: [code, typescript, tooling]
skills: [bootstrap-node-project]
status: adopted
---

# Node.js projects

> Start every Node.js project with pnpm, strict TypeScript, the spellbook configurations, and the same scripts, so anyone can move between projects.

## Decision

Every Famiglio Node.js project pins its Node.js version in `.nvmrc` and its pnpm version in `packageManager`, is an ES module, and is written in strict TypeScript from the `@famiglio/typescript-config` presets. The spellbook configurations, installed with `@famiglio/sbx`, give it ESLint, Prettier, CSpell, EditorConfig, Commitlint, czg, Lefthook, and VS Code settings. Tests run with Vitest, and the scripts have the same names in every project.

## Why

When every project uses the same tools and script names, people and agents move between projects without learning a new setup, and CI runs the same commands everywhere. Shared configurations get their updates from one package, where copied files drift. Strict TypeScript and checks from the first commit catch problems while they are cheap. Separate TypeScript projects for the source, the build, and the tests keep test types out of the source and test files out of the build.

## Requirements

- **NP-1** (must) Pin Node.js in `.nvmrc` and `engines`, and pnpm in `packageManager`.
- **NP-2** (must) Set `"type": "module"`, and mark an app or a command-line tool `"private": true`.
- **NP-3** (must) Install the shared configurations with `pnpm dlx @famiglio/sbx init`, after a dry run, instead of copying configuration files from another project.
- **NP-4** (must) Extend a `@famiglio/typescript-config` preset: a `check/` preset in `tsconfig.json`, a `build/` preset in `tsconfig.build.json` for a project that compiles, and a `check/` preset followed by one `test/` preset in `tests/tsconfig.json`.
- **NP-5** (must) Keep the strict settings of the presets. Never use `any`; use `unknown` and narrow it.
- **NP-6** (must) Install TypeScript 7 as `@typescript/native` next to TypeScript 6 as `typescript` while `typescript-eslint` does not support TypeScript 7, and use only options that both accept.
- **NP-7** (must) Provide the scripts `lint:check`, `lint:fix`, `lint:types`, `test`, and, when the project builds, `build` (see the [naming](./naming.md) standard).
- **NP-8** (must) Test with Vitest, in `tests/` (see the [testing](./test-with-vitest.md) standard).
- **NP-9** (should) For a library, declare `exports`, `files`, `license`, and `repository` in `package.json` from the start.

## Adopt it

- Agents create a project, or bring one up to the standard, with the `bootstrap-node-project` skill. It uses the spellbook skills for the tool configurations.
- A project with several packages also follows the [monorepos](./monorepos.md) standard.

| Script       | Runs                                                  |
| ------------ | ----------------------------------------------------- |
| `lint:check` | ESLint, Prettier, CSpell, and `lint:types`, read-only |
| `lint:fix`   | ESLint and Prettier fixes                             |
| `lint:types` | `tsc`                                                 |
| `test`       | `vitest run`                                          |
| `build`      | The build, for a library or an app                    |

## Examples

`package.json` of a library:

```json
{
  "name": "@scope/my-package",
  "version": "0.0.0",
  "description": "One sentence about what it does.",
  "type": "module",
  "license": "MIT",
  "engines": { "node": ">=22" },
  "packageManager": "pnpm@12.26.0",
  "exports": "./dist/index.js",
  "files": ["dist"]
}
```

`tests/tsconfig.json`:

```json
{
  "extends": [
    "@famiglio/typescript-config/check/node-library.json",
    "@famiglio/typescript-config/test/vitest.json"
  ]
}
```

Breaks the standard: a `check`, `verify`, or `ci` script for the same checks (NP-7), `.eslintrc` copied from another project (NP-3), and a `test/` preset used alone, without strict settings (NP-4).

## Exceptions

- A project that cannot use ES modules, such as a plugin for a CommonJS host, says so in its README.

## Related

- [Monorepos](./monorepos.md): Lay out a monorepo with pnpm workspaces and Turborepo, so every package has the same shape and the root holds only what all of them share.
- [Quality checks](./quality-checks.md): Run the same linters, formatter, spelling, type, and test checks on every computer, in Git hooks, and in CI, with scripts that say whether they change files.
