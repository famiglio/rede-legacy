---
name: bootstrap-python-project
description: Start a Python project with uv and the same checks as every famiglio project - uv init, the src layout, .python-version, Ruff for lint and format, mypy in strict mode, pytest, Lefthook hooks with cz check, commitizen releases, and a CI workflow. Use when creating a Python library, app, or command-line tool, or when adding the missing checks to a young Python project.
license: MIT
compatibility: Requires uv 0.9 or later and Git. Tested with uv 0.13 and Python 3.14.
metadata:
  author: famiglio
  category: tooling
  standard: python-projects
---

# Bootstrap Python Project

A new Python project starts with a lock file, a pinned Python version, and the checks that run before each commit and in CI. Add the tools on the first day: adding them later means fixing hundreds of files at once.

<!-- requirements:start python-projects -->

## Requirements

Follow these requirements of the Python projects standard (`standards/python-projects.md`). Cite their IDs in reviews and commit messages.

- **PY-1** (must) Manage the project with uv. Never mix it with `requirements.txt`, Poetry, or pip installs in the same project.
- **PY-2** (must) Pin the interpreter in `.python-version`, and set `requires-python` to the oldest version that the code supports.
- **PY-3** (must) Commit `uv.lock`, ignore `.venv/`, and install in CI with `uv sync --locked`.
- **PY-4** (must) Add and remove dependencies with `uv add` and `uv remove`, never by editing the lock file.
- **PY-5** (must) Wait before installing new releases, with `exclude-newer = '3 days'` in `[tool.uv]`.
- **PY-6** (must) Pin a git source to a full commit SHA in `[tool.uv.sources]`, never to a branch.
- **PY-7** (should) Use the src layout, with a `py.typed` marker, for a library or a tool published to PyPI.
- **PY-8** (must) Lint and format with Ruff, pinned in the dev group, and never run Black or isort next to it.
- **PY-9** (must) Select Ruff rule families explicitly, at least `E`, `W`, `F`, `I`, `B`, `UP`, `SIM`, `PGH`, and `RUF`. Never select `ALL`.
- **PY-10** (must not) Write a bare `# noqa`. Name the rule and the reason, or use `per-file-ignores`.
- **PY-11** (must) Type-check with mypy in strict mode, and test with pytest, with the tests in `tests/` named `test_*.py`.
- **PY-12** (must) Run Ruff on the staged files before each commit, and every check on every file in CI.

<!-- requirements:end -->

## Prerequisites

- uv is installed: `uv --version`. If not, ask the person to install it.
- The person has chosen the name and the kind of project: a library that others install, or an app or command-line tool.

## Procedure

1. **Create the project** in an empty Git repository:

   ```bash
   uv init --lib my-package # a library, or a tool published to PyPI
   uv init --app my-app     # an app that is not installed by others
   uv python pin 3.14
   ```

   `--lib` creates the src layout, `src/my_package/` with a `py.typed` marker, and a build backend. Keep the src layout: tests then run against the installed package, not the folder.

2. **Edit `pyproject.toml`.** Set `description`, `license`, `readme`, and `requires-python` to the oldest Python that you support. Add a release delay (see [uv](references/uv.md)):

   ```toml
   [tool.uv]
   exclude-newer = '3 days'
   ```

3. **Add the development tools:**

   ```bash
   uv add --dev ruff mypy pytest lefthook commitizen
   ```

   Configure them in `pyproject.toml` (see [Ruff](references/ruff.md) for the rules):

   ```toml
   [tool.ruff]
   line-length = 100
   
   [tool.ruff.lint]
   select = ['E', 'W', 'F', 'I', 'B', 'UP', 'SIM', 'PGH', 'RUF']
   
   [tool.mypy]
   strict = true
   
   [tool.pytest]
   testpaths = ['tests']
   strict = true
   ```

4. **Write the first test** in `tests/`, named `test_*.py`, and run every check:

   ```bash
   uv run ruff check .
   uv run ruff format --check .
   uv run mypy src tests
   uv run pytest
   ```

5. **Add the Git hooks** in `lefthook.yml`, and install them with `uv run lefthook install`:

   ```yaml
   pre-commit:
     jobs:
       - name: ruff
         glob: '*.py'
         run: uv run ruff check --fix {staged_files} && uv run ruff format {staged_files}
         stage_fixed: true
   commit-msg:
     jobs:
       - name: commitizen
         run: uv run cz check --commit-msg-file {1}
   ```

   See the `configure-lefthook` skill for the options.

6. **Add the shared files** with the `audit-repository` skill: `.gitignore` (`.venv/`, `__pycache__/`, `dist/`), `.gitattributes`, `.editorconfig`, the README, and the license.

7. **Set up releases** with the `prepare-release` skill, with `version_provider = 'uv'` and `version_scheme = 'pep440'`.

8. **Add CI** with the `create-github-workflow` skill: one job that runs `uv sync --locked` and then each check of step 4 as its own step.

9. **Protect the default branch** with the `configure-branch-ruleset` skill, after the first push and the first pull request with passing checks.

## Verification

```bash
uv lock --check
uv run ruff check . && uv run ruff format --check . && uv run mypy src tests && uv run pytest
```

Every command passes, and a commit with a message such as `bad message` is rejected by the hook.
