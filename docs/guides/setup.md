# Setup

Start a new project, or bring an existing one in line with the standards. Run these prompts in the repository that you set up.

## Start a Node.js project

Use [`start-node-project`](../../prompts/setup/start-node-project.md) in an empty repository, for a TypeScript library, CLI, or app.

```text
/rede:start-node-project my-lib "parse dates" library yes
```

The values are the package name, what it does, its kind (`library`, `cli`, or `app`), and whether it is published to npm.

You get the baseline files, the Node.js and TypeScript setup, a workflow that runs the checks on each pull request, Renovate, `AGENTS.md`, and a ruleset that protects `main`. The agent shows you the ruleset before it applies it.

Check it: the commands that the agent gives you install, check, and test the project, and a pull request on GitHub runs the checks.

Read more: [repository baseline](../../standards/bootstrap-repository.md), [Node.js project](../../standards/bootstrap-node-project.md), [branch ruleset](../../standards/configure-branch-ruleset.md).

## Start a monorepo

Use [`start-monorepo`](../../prompts/setup/start-monorepo.md) to lay out a pnpm workspace with several apps or packages, or to turn a single-package repository into one.

```text
/rede:start-monorepo "web" "ui (published), config" none
```

The values are the apps, the packages and which are published, and the existing code to move.

You get `apps/` and `packages/`, Turborepo tasks with a cache, and Changesets when a package is published. Existing code moves with `git mv`, so its history stays.

Check it: run the build and the tests of one package with the commands that the agent gives you, then every check from the root.

Read more: [pnpm monorepo](../../standards/bootstrap-monorepo-with-pnpm.md), [Turborepo](../../standards/configure-turborepo.md), [Changesets](../../standards/version-with-changesets.md).

## Start a Python project

Use [`start-python-project`](../../prompts/setup/start-python-project.md) for a new Python package.

```text
/rede:start-python-project my_pkg "parse dates" 3.13
```

The values are the package name, what it does, and the Python version.

You get a uv project in the src layout, Ruff for lint and format, a first pytest test, and a workflow that runs the checks on each pull request.

Check it: `uv sync`, then the check and test commands that the agent gives you.

Read more: [Python project](../../standards/bootstrap-python-project.md), [uv](../../standards/configure-uv.md), [Ruff](../../standards/configure-ruff.md), [pytest](../../standards/test-with-pytest.md).

## Adopt the standards

Use [`adopt-standards`](../../prompts/setup/adopt-standards.md) in a repository that already has code.

```text
/rede:adopt-standards
```

The agent audits the repository and shows you the findings, grouped by size of change. It fixes only the ones that you approve, one commit each, without changing the behavior of the code. Then it asks you which standards to install in `docs/standards/`, and links them from `AGENTS.md`.

Check it: read the list of what the agent fixed and what it left for later, and open `docs/standards/README.md`.

Read more: [repository audit](../../standards/audit-repository.md), [installing the standards](../../standards/set-up-standards.md). To give the rules to GitHub Copilot too, see [setting up GitHub Copilot](../../standards/set-up-github-copilot.md).
