---
description: Run every check of the project, fix what fails at its cause, and commit each fix on its own.
skills:
  - run-quality-checks
  - handle-typescript-error
  - commit-change
---

# Fix failing checks

Make every check of this project pass.

1. Run the fixers, then the read-only checks, with the `run-quality-checks` skill.
2. Fix each failure at its cause. Do not disable a rule, skip a test, or add `@ts-ignore` unless I approve it. To change the ESLint configuration, put the change after the shared configuration, as the quality-checks standard says.
3. For type errors in error handling, use the `handle-typescript-error` skill.
4. Commit each fix on its own with the `commit-change` skill.

When you finish, show me the output of the checks, and list every rule that you disabled, with the reason.
