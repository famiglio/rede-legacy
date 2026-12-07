# Quality

Make the checks pass, add tests, and harden the code. The agent shows you what it found before it changes the code, and commits each fix on its own.

## Fix failing checks

Use [`fix-failing-checks`](../../prompts/quality/fix-failing-checks.md) when lint, types, format, or tests fail.

```text
/rede:fix-failing-checks
```

The agent runs the fixers, then the read-only checks, and fixes each failure at its cause. It does not disable a rule, skip a test, or add `@ts-ignore` unless you approve it.

Check it: the output of the checks passes, and the list of disabled rules is empty, or each rule in it has a reason that you accept.

Read more: [quality checks](../../standards/run-quality-checks.md), [ESLint](../../standards/configure-eslint.md), [atomic commits](../../standards/commit-change.md).

## Add tests

Use [`add-tests`](../../prompts/quality/add-tests.md) for code that has no tests.

```text
/rede:add-tests src/dates
```

The value is the path or module to test. The agent lists the behaviors that callers depend on, and shows you the list before it writes the tests. It tests behavior, not implementation, and does not change the code under test. If a test finds a bug, it stops and tells you.

Check it: the coverage of the path before and after, and the list of behaviors against what you expect the code to do.

Read more: [Vitest](../../standards/test-with-vitest.md), [pytest](../../standards/test-with-pytest.md), [Playwright](../../standards/test-with-playwright.md).

## Harden error handling

Use [`harden-error-handling`](../../prompts/quality/harden-error-handling.md) when errors are lost, swallowed, logged twice, or leak internal details.

```text
/rede:harden-error-handling src/api
```

The value is the path or module to review. The agent shows you the findings, ranked by risk, before it changes code. Then it fixes them one commit at a time, with a test for each fix.

Check it: each fix has a test that fails without it, and each error keeps its cause and is logged once.

Read more: [TypeScript errors](../../standards/handle-typescript-error.md), [API errors](../../standards/handle-api-error.md), [structured logs](../../standards/write-structured-logs.md), [input validation](../../standards/validate-input.md).

## Build an accessible page

Use [`build-accessible-page`](../../prompts/quality/build-accessible-page.md) to build or review a page or component for WCAG 2.2 AA.

```text
/rede:build-accessible-page src/pages/sign-in.tsx
```

The value is the page or component. The agent fixes the markup first, and uses ARIA only when no native element fits. It adds a Playwright test that uses the page with the keyboard only, and runs an automated accessibility check.

Check it: use the page with the keyboard yourself, and read each problem with the WCAG criterion that it failed.

Read more: [accessible interfaces](../../standards/build-accessible-interface.md), [Playwright](../../standards/test-with-playwright.md).
