---
id: monorepos
title: Monorepos
summary: 'Lay out a monorepo with pnpm workspaces and Turborepo, so every package has the same shape and the root holds only what all of them share.'
prefix: MR
labels: [monorepo, tooling]
skills: [bootstrap-monorepo]
status: adopted
---

# Monorepos

> Lay out a monorepo with pnpm workspaces and Turborepo, so every package has the same shape and the root holds only what all of them share.

## Decision

A Famiglio monorepo is a pnpm workspace with deployed apps in `apps/` and installable packages in `packages/`. The root is private and holds only the tools that run on the whole repository. Every package has the same scripts, its own TypeScript configuration, tests, and README, and Turborepo runs those scripts in dependency order and caches the results. Published packages are versioned with Changesets.

## Why

A monorepo turns a change that touches several packages into one pull request. It stays easy to work in only when every package looks the same and the boundaries are clear: an app that imports another package's source by a relative path, or a `shared` package that collects unrelated code, ties everything together. Turborepo skips work whose inputs did not change, which keeps CI fast as the repository grows, but only when each task declares what it writes.

## Requirements

- **MR-1** (must) Put deployed or run code in `apps/` and installable or published code in `packages/`, and name each folder after its package without the scope.
- **MR-2** (must) List the folders in `pnpm-workspace.yaml`, with one catalog for the versions that every package shares.
- **MR-3** (must) Keep the root `package.json` private, with only the tools that run on the whole repository, installed with `pnpm add -D -w`.
- **MR-4** (must) Declare each package's own dependencies in its own `package.json`, never by relying on the root.
- **MR-5** (must) Link internal packages with `workspace:*`, and import them by name through their `exports`, never by a relative path into their source.
- **MR-6** (must not) Let a package depend on an app, or create a dependency cycle.
- **MR-7** (must) Give every package the same scripts, such as `build`, `lint:types`, and `test`, and its own `tsconfig.json`, tests, and README.
- **MR-8** (must) Run the package scripts from the root through Turborepo, with `^build` for tasks that need their dependencies built.
- **MR-9** (must) List the files each Turborepo task writes in `outputs`, use `[]` for a task that writes nothing, and turn off the cache for tasks that change source files.
- **MR-10** (must not) Fix a wrong cached result with `--force`. Fix the task's `inputs` or `outputs` instead.
- **MR-11** (should) Version published packages with Changesets, with `fixed` for packages that always share a version, and use package names as commit scopes.

## Adopt it

- Agents create the layout, add packages, and set up Turborepo with the `bootstrap-monorepo` skill.
- Each package follows the [Node.js projects](./bootstrap-node-project.md) standard.
- Version the published packages with the `prepare-release` skill (see the [releases](./releases.md) standard).

## Examples

```text
apps/       deployed or run, never installed by others: web, api, cli
packages/   installed by apps or published: ui, config, utils
```

`turbo.json`:

```json
{
  "$schema": "https://turborepo.dev/schema.json",
  "ui": "stream",
  "tasks": {
    "build": { "dependsOn": ["^build"], "outputs": ["dist/**"] },
    "lint:types": { "dependsOn": ["^build"] },
    "test": { "dependsOn": ["^build"], "outputs": [] },
    "lint:fix": { "cache": false }
  }
}
```

Breaks the standard: `import { Button } from '../../packages/ui/src'` (MR-5), `vitest` installed only at the root and used by every package (MR-4), and a `build` task without `outputs` (MR-9).

## Exceptions

- A repository with one package is not a monorepo: it follows the Node.js projects standard alone.

## Related

- [Dependencies](./dependencies.md): Add few dependencies, install them from a lock file, and update them in small, reviewed, delayed steps.
- [Releases](./releases.md): Choose SemVer versions that show the risk of an update, write changelogs for users, and publish from CI with provenance.
