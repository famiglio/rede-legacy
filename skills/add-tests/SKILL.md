---
name: add-tests
description: Add isolated tests for the behavior that callers depend on - with Vitest for TypeScript, pytest for Python, or Playwright for a user flow in the browser - including the setup of each tool, coverage, and tests that pass alone and in any order. Use when adding tests to code that has none, writing or fixing a test, configuring Vitest, pytest, or Playwright, or measuring coverage.
license: MIT
metadata:
  author: famiglio
  category: testing
  standard: testing
---

# Add Tests

Show quickly whether a change breaks something, with tests that do not depend on each other.

<!-- requirements:start testing -->

## Requirements

Follow these requirements of the Testing standard (`standards/testing.md`). Cite their IDs in reviews and commit messages.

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

<!-- requirements:end -->

## Prerequisites

- Know the language of the code and how the project runs its tests: read the `test` script and the existing test configuration.

## Procedure

1. **Read the code, and list the behaviors that its callers depend on,** with the edge cases and the errors. Show the user the list before you write tests.

2. **Write the tests with the tool of the project:**
   - **TypeScript:** follow [Vitest](references/vitest.md).
   - **Python:** follow [pytest](references/pytest.md).
   - **A user flow in the browser:** follow [Playwright](references/playwright.md).

3. **Test the behavior, not the implementation.** Do not change the code under test. If a test finds a bug, stop and tell the user.

4. **Run every check** with the `run-quality-checks` skill, and show the user the coverage of the code before and after.

## Verification

The new tests pass alone and with the whole suite, in any order, and fail when the behavior they cover is broken.
