---
name: document-source-files
description: Document the source files of a package - a header that says why each file exists, its side effects and environment variables, and JSDoc on every public export, without repeating the TypeScript types - and keep the modules strict, typed ES modules. Use when adding or reviewing file headers, JSDoc, or Python module docstrings, documenting a package's public API, or when ESLint reports missing JSDoc.
license: MIT
metadata:
  author: famiglio
  category: code
  standard: typescript
---

# Document Source Files

Give each source file a header and each public export a comment, so a reader understands the code in their editor before reading it.

<!-- requirements:start typescript -->

## Requirements

Follow these requirements of the TypeScript standard (`standards/typescript.md`). Cite their IDs in reviews and commit messages.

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
- **TS-12** (must) Start each hand-written source file with a `/** @file … */` block that says why the file exists, and add its side effects and the environment variables it reads when it has them.
- **TS-13** (must not) Put `@author`, `@date`, `@version`, or a change log in a header: Git records them.
- **TS-14** (must) Document every public export, including interface members and the public methods of exported classes, starting with a plain sentence that says what it does or is.
- **TS-15** (must not) Repeat the TypeScript types in JSDoc: write `@param from - The first port`, not `@param {number} from`.
- **TS-16** (should) Add `@returns` for functions that return a value, `@example` for APIs that are not obvious, and `{@link name}` for references.
- **TS-17** (must) Put scoped package names in backticks in JSDoc, such as `` `@famiglio/eslint-plugin` ``, so they are not read as tags.
- **TS-18** (must) Update a header in the same commit as a change to the role, side effects, or environment variables of its file.

<!-- requirements:end -->

## Prerequisites

- Read the files and their exports. Do not change the code: if a name or a behavior is hard to explain, tell the user instead of explaining it away.

## Procedure

1. **Write the header of each hand-written file** with [file headers](references/headers.md): why the file exists, its side effects, and the environment variables it reads. Never restate the file name, list the functions, or add authors and dates.

2. **Document each public export:**

   ```ts
   /**
    * @file Helpers for network ports.
    */

   /**
    * Finds the first free port from a starting point.
    *
    * @param from - The first port to try.
    * @returns The free port, or `undefined` if all are taken.
    * @example
    * const port = findPort(3000);
    */
   export function findPort(from: number): number | undefined {
     // …
   }
   ```

   - Start with a sentence that says what the symbol does or is.
   - Never repeat the types: write `@param from - …`, not `@param {number} from …`.
   - Put scoped package names in backticks, such as `` `@famiglio/eslint-plugin` ``. Otherwise `@famiglio` is read as a tag.
   - Document exported interface members, and the public methods of exported classes.
   - Add an `@example` for the main APIs.

3. **Check the exports while you document them.** An export without an explicit type, CommonJS, or `any` breaks the typescript standard: fix it with [modules](references/modules.md), in a separate commit, or report it.

4. **List the exports that need a better name** for the user.

## Verification

```bash
git ls-files '*.ts' '*.tsx' '*.js' '*.mjs' | xargs grep -L '@file'
pnpm exec eslint --no-warn-ignored .
pnpm exec tsc -p tsconfig.json
```

`grep` lists only generated files. With `@famiglio/eslint-plugin`, ESLint warns about a missing JSDoc comment and an unescaped package name; it does not check the `@file` header or repeated types, so read the comments for those.
