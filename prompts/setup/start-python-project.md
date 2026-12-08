---
description: Start a Python project with uv, Ruff, mypy, and pytest, and the same checks as every famiglio project.
argument-hint: '<package-name> <what it does> <python version>'
skills:
  - bootstrap-python-project
  - test-with-pytest
  - create-github-workflow
---

# Start a Python project

Start a Python project in this repository.

- Name: `<package-name>`
- What it does: `<one sentence>`
- Python version: `<3.x>`

If I left a value out, ask me for it before you change anything.

Do these steps in order:

1. Create the project, managed with uv and checked with Ruff, with the `bootstrap-python-project` skill.
2. Add a first test with the `test-with-pytest` skill. Move the settings of `[tool.pytest.ini_options]` to `[tool.pytest]`, and remove the old table: pytest 9 rejects a file that has both.
3. Add a workflow that runs the checks on every pull request, with the `create-github-workflow` skill.

When you finish, run the checks and tell me the commands to install, check, and test the project.
