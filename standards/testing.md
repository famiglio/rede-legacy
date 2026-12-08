---
id: testing
title: Testing
summary: 'Test the behavior that callers depend on, with isolated tests that pass alone and in any order: Vitest for TypeScript, pytest for Python, and Playwright for the browser.'
prefix: TT
labels: [testing, code]
skills: [add-tests]
status: adopted
---

# Testing

> Test the behavior that callers depend on, with isolated tests that pass alone and in any order: Vitest for TypeScript, pytest for Python, and Playwright for the browser.

## Decision

Famiglio projects test TypeScript with Vitest and V8 coverage, Python with pytest and pytest-cov, and user flows in a real browser with Playwright. Tests live in their own folder with their own type configuration, test behavior through the public API, and use real code wherever it can run, mocking only what cannot, such as a network service. Every test passes alone, in any order, without touching the repository, the real environment, or the network.

## Why

Tests exist to show quickly whether a change breaks something that people rely on. A test that checks the implementation breaks on every refactor and proves nothing about behavior; a test that only checks that a mock was called proves even less. Tests that share state or depend on order fail at random, and a suite that fails at random is soon ignored. In the browser, locators that find elements the way a person does survive redesigns, and assertions that wait remove most flaky tests.

## Requirements

- **TT-1** (must) Test the behavior that callers depend on, including edge cases and errors, through the public API.
- **TT-2** (should) Use the real code and libraries, and mock only what cannot run in a test, such as a network service.
- **TT-3** (must) Make every test pass alone and in any order: restore mocks and environment changes after each test, and give each test its own data.
- **TT-4** (must) Write temporary files in the system's temporary folder, never in folders that Git tracks.
- **TT-5** (must) Keep the tests in their own folder, `tests/` or `e2e/`, with their own type configuration, and import the test functions explicitly instead of using globals.
- **TT-6** (must) Measure coverage, with V8 for Vitest and pytest-cov with branch coverage for pytest.
- **TT-7** (must) Configure pytest in strict mode, so unknown markers, configuration typos, and passing `xfail` tests fail.
- **TT-8** (must) In Playwright, find elements by role, label, or text, and use `getByTestId` only when nothing else fits. Never use CSS paths.
- **TT-9** (must not) Wait for a fixed time in a test, such as `page.waitForTimeout()`. Wait with assertions that retry.
- **TT-10** (must) In CI, forbid `test.only`, and upload the Playwright report and traces when tests fail.
- **TT-11** (must not) Change the code under test to make a new test pass. Report the bug instead.

## Adopt it

- Agents add tests with the `add-tests` skill, which has the setup of each tool.
- Run the tests in CI with the project's `test` script (see the [quality checks](./quality-checks.md) standard).
- Check accessibility in the Playwright tests (see the [accessibility](./accessibility.md) standard).

## Examples

```ts
import { describe, expect, it } from 'vitest';

import { parsePort } from '../src/parse-port.js';

describe('parsePort', () => {
  it('rejects text', () => {
    expect(() => parsePort('http')).toThrow('PORT must be a whole number');
  });
});
```

```ts
await page.getByRole('button', { name: 'Save' }).click();
await expect(page.getByText('Saved')).toBeVisible();
```

Breaks the standard: `page.waitForTimeout(2000)` (TT-9), `page.locator('#app > div:nth-child(3)')` (TT-8), and a test that writes `tests/fixtures/out.json` (TT-4).

## Exceptions

- A test of a mock-only boundary, such as a client for a paid API, may check the request it sends.

## Related

- [Quality checks](./quality-checks.md): Run the same linters, formatter, spelling, type, and test checks on every computer, in Git hooks, and in CI, with scripts that say whether they change files.
- [Accessibility](./accessibility.md): Build interfaces that meet WCAG 2.2 AA, so they work with a keyboard, a screen reader, and high zoom.
