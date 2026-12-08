# AGENTS.md

Instructions for AI agents that work on this repository. Claude Code reads this file through `.claude/CLAUDE.md`, and other agents, such as GitHub Copilot, read it directly.

## Start of every session

Before you ask questions or edit files:

1. Read the state:

   ```bash
   git status --short
   git branch --show-current
   gh issue list --state open
   gh pr list --state open
   ```

2. If issues are open, finish them first. A new request waits until every issue of the current plan is closed.
3. For a new request, create one issue for each atomic change, then a branch from an up-to-date `main`, named `<type>/<slug>`.
4. After the first push, open a draft pull request with `Closes #N` for each issue. After each issue, commit, push, and close the issue.
5. When every issue is closed, mark the pull request as ready. Never merge it.

## Standards

rede follows its own [standards](standards/README.md). In every session, apply these, which the skills in [`skills/`](skills/) carry with their commands:

- [Issue workflow](standards/issue-workflow.md): plan each request as atomic GitHub issues, and close them before planning the next request.
- [Git commits](standards/git-commits.md): make atomic commits, with the `commit-change` skill.
- [Commit messages](standards/commit-messages.md): write commit messages in the Conventional Commits format.

Use the other skills when a task matches their description. To change rede itself, use the skills in [`.claude/skills/`](.claude/skills/): `create-standard`, `create-agent-skill`, and `audit-agent-plugin`.

## Project

- Install the dependencies with `pnpm install`. Node.js and pnpm versions are in `.nvmrc` and `package.json`.
- Before each commit, run `pnpm lint:check`. `pnpm lint:fix` fixes most problems.
- After you change a standard, run `pnpm sync:skills:fix`, which copies its requirements into its skills. After you change a skill or a `plugin.json`, run `pnpm validate:plugin`.
- `main` accepts only pull requests. The checks `Lint` and `PR title` must pass, and a person squash-merges them.
