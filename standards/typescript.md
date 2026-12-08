---
id: typescript
title: TypeScript
summary: 'Write TypeScript as strict ES modules with explicit public types and a documented header and API, so it compiles everywhere and publishes to npm and JSR.'
prefix: TS
labels: [typescript, code, documentation]
skills: [document-source-files]
status: adopted
---

# TypeScript

> Write TypeScript as strict ES modules with explicit public types and a documented header and API, so it compiles everywhere and publishes to npm and JSR.

## Decision

Famiglio code is TypeScript written as ES modules, under the strict settings of `@famiglio/typescript-config`: `NodeNext` imports, `verbatimModuleSyntax`, `isolatedDeclarations`, `erasableSyntaxOnly`, and `exactOptionalPropertyTypes`. Every public export has an explicit type, so the same source publishes to npm and to JSR. Every hand-written file starts with a header that says why it exists, and every public export has a JSDoc comment.

## Why

ES modules are the standard that Node.js, browsers, Deno, and bundlers share; CommonJS is not. Erasable syntax runs in Node.js without a build, and explicit public types let tools emit declarations without a full type check, which is what JSR requires and what makes builds fast. A header tells a reader why a file exists and what importing it does before they read the code. JSDoc shows in the editor, at the call site, where people need it. Types already live in TypeScript, so comments that repeat them only drift.

## Requirements

### Modules and types

- **TS-1** (must) Write ES modules. Never use `require()`, `module.exports`, `export =`, or `import x = require()`, except in a documented `.cts` file.
- **TS-2** (must) With `NodeNext`, end relative imports in `.js`, also in `.ts` files. Projects that run `.ts` files directly end them in `.ts`.
- **TS-3** (must) Import Node.js built-ins with the `node:` prefix, and packages by the name in `package.json`, never from a URL, `npm:`, or `jsr:`.
- **TS-4** (must) Import types with `import type`, or an inline `type`.
- **TS-5** (must) Give every exported function an explicit return type, and every exported constant and class property an explicit type, unless it is a simple literal.
- **TS-6** (must) Use union types and `as const` objects instead of `enum`, `namespace`, and parameter properties.
- **TS-7** (must) Leave an optional property out instead of setting it to `undefined`.
- **TS-8** (must not) Use `any`. Use `unknown` and narrow it.
- **TS-9** (must) Export values one by one, with their types, never by destructuring, and declare all the properties of an object in its type.
- **TS-10** (must not) Use `declare global`, `declare module`, or `export as namespace` in published modules.
- **TS-11** (must not) Change compiler options outside the task.

### Documentation

- **TS-12** (must) Start each hand-written source file with a `/** @file … */` block that says why the file exists, and add its side effects and the environment variables it reads when it has them.
- **TS-13** (must not) Put `@author`, `@date`, `@version`, or a change log in a header: Git records them.
- **TS-14** (must) Document every public export, including interface members and the public methods of exported classes, starting with a plain sentence that says what it does or is.
- **TS-15** (must not) Repeat the TypeScript types in JSDoc: write `@param from - The first port`, not `@param {number} from`.
- **TS-16** (should) Add `@returns` for functions that return a value, `@example` for APIs that are not obvious, and `{@link name}` for references.
- **TS-17** (must) Put scoped package names in backticks in JSDoc, such as `` `@famiglio/eslint-plugin` ``, so they are not read as tags.
- **TS-18** (must) Update a header in the same commit as a change to the role, side effects, or environment variables of its file.

## Adopt it

- Extend a `@famiglio/typescript-config` preset (see the [Node.js projects](./node-projects.md) standard). Library presets turn on `isolatedDeclarations`, which finds the missing public types.
- `@famiglio/eslint-plugin` reports missing JSDoc and unescaped package names.
- Publishing to JSR adds `jsr.json`, with `license` and `exports` pointing to the `.ts` sources (see the [releases](./releases.md) standard).
- Agents add headers and JSDoc with the `document-source-files` skill. Python modules start with a docstring instead of a `@file` block.

## Examples

```ts
/**
 * @file Helpers for network ports.
 *
 * Reads `PORT_RANGE_START`, which is optional.
 */

import { createServer } from 'node:net';

import type { Range } from './types.js';

/**
 * Finds the first free port from a starting point.
 *
 * @param from - The first port to try.
 * @returns The free port, or `undefined` if all are taken.
 * @example
 * const port = await findPort(3000);
 */
export async function findPort(from: number): Promise<number | undefined> {
  // …
}

export const Color = { Red: 'red', Blue: 'blue' } as const;
export type Color = (typeof Color)[keyof typeof Color];
```

Breaks the standard: `export const timeout = getTimeout()` in a published package (TS-5), `export enum Color` (TS-6), and `@param {number} from` (TS-15).

## Exceptions

- Generated files skip the header and the JSDoc.
- A framework convention, such as a Next.js page, may omit return types where the framework infers them, in an app that is not published.

## Related

- [Node.js projects](./node-projects.md): Start every Node.js project with pnpm, strict TypeScript, the spellbook configurations, and the same scripts, so anyone can move between projects.
- [Error handling](./error-handling.md): Keep the cause of every error, handle only the errors you expect, and return HTTP API errors in one safe format.
