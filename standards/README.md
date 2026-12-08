# Standards

The standards are the rede: the conventions that every Famiglio project shares. Each one says what to do, why, and its requirements by ID. The skills are the spells that apply them: agents load a skill when a task matches it, and the skill carries the requirements of its standard.

## Principles

1. **Plan in issues, deliver in one pull request.** Work can be resumed by anyone, and reaches the default branch only through review and passing checks. See [issue workflow](./issue-workflow.md), [pull requests](./pull-requests.md), and [branch protection](./branch-protection.md).
2. **One change, one commit, one clear message.** The history can be read, reviewed, and reverted. See [Git commits](./git-commits.md) and [commit messages](./commit-messages.md).
3. **The same checks everywhere.** A computer, a Git hook, and CI run the same commands, so a green check means the same thing. See [quality checks](./quality-checks.md) and [continuous integration](./continuous-integration.md).
4. **Test behavior, not implementation.** Tests show what callers rely on, and pass alone and in any order. See [testing](./testing.md).
5. **Trust nothing at the edges.** Check input once where it enters, keep the cause of every error, and type the code strictly. See [input validation](./input-validation.md), [error handling](./error-handling.md), and [TypeScript](./typescript.md).
6. **Secrets stay in the environment.** Never in Git, logs, bundles, or images, and revoked at once when they leak. See [secrets](./secrets.md), [runtime configuration](./runtime-configuration.md), and [containers](./containers.md).
7. **Grant the least power.** Few dependencies, updated in small steps; workflows and containers with only the permissions they need. See [dependencies](./dependencies.md), [continuous integration](./continuous-integration.md), and [containers](./containers.md).
8. **Every project has the same shape.** Anyone can clone, set up, and find their way. See [repository baseline](./repository-baseline.md), [naming](./naming.md), [Node.js projects](./node-projects.md), [Python projects](./python-projects.md), and [monorepos](./monorepos.md).
9. **Write down what others need.** Docs that change with the code, decisions in ADRs, logs that can be searched, and changelogs for users. See [documentation](./documentation.md), [logging](./logging.md), and [releases](./releases.md).
10. **Build for everyone, people and agents.** Interfaces work with a keyboard and a screen reader, and every agent reads the same requirements in `AGENTS.md`. See [accessibility](./accessibility.md) and [AI agents](./ai-agents.md).

## Standards by area

### Workflow

- [Repository baseline](./repository-baseline.md): Give every repository the same baseline files, pinned runtimes, and a tidy root, so anyone can clone, set up, and understand it. (skills: [audit-repository](../skills/audit-repository/SKILL.md), [bootstrap-repository](../skills/bootstrap-repository/SKILL.md))
- [Issue workflow](./issue-workflow.md): Plan every request as GitHub issues, and deliver them on one branch and one pull request, so anyone can resume the work. ([skill](../skills/plan-work-in-issues/SKILL.md))
- [Git commits](./git-commits.md): Make commits that hold one logical change, pass the hooks, and are easy to review and revert. ([skill](../skills/commit-change/SKILL.md))
- [Commit messages](./commit-messages.md): Write commit messages in the Conventional Commits format, so people can scan the history and tools can build changelogs from it.
- [Pull requests](./pull-requests.md): Open small, self-reviewed pull requests, and review them with labeled comments that say what blocks the merge. (skills: [review-pull-request](../skills/review-pull-request/SKILL.md), [configure-coderabbit](../skills/configure-coderabbit/SKILL.md))
- [Quality checks](./quality-checks.md): Run the same linters, formatter, spelling, type, and test checks on every computer, in Git hooks, and in CI, with scripts that say whether they change files. (skills: [run-quality-checks](../skills/run-quality-checks/SKILL.md), [configure-lefthook](../skills/configure-lefthook/SKILL.md))
- [Branch protection](./branch-protection.md): Protect the default branch with a ruleset, so every change reaches it through a pull request with passing checks. ([skill](../skills/configure-branch-ruleset/SKILL.md))
- [Documentation](./documentation.md): Keep a short README, the project docs in docs/, and the decisions that are hard to reverse in numbered ADRs, all true to the code. (skills: [write-docs](../skills/write-docs/SKILL.md), [write-adr](../skills/write-adr/SKILL.md))
- [Releases](./releases.md): Choose SemVer versions that show the risk of an update, write changelogs for users, and publish from CI with provenance. (skills: [prepare-release](../skills/prepare-release/SKILL.md), [publish-package](../skills/publish-package/SKILL.md))
- [Dependencies](./dependencies.md): Add few dependencies, install them from a lock file, and update them in small, reviewed, delayed steps. (skills: [update-dependencies](../skills/update-dependencies/SKILL.md), [configure-renovate](../skills/configure-renovate/SKILL.md))

### Agents and documentation

- [Agent skills](./create-agent-skill.md): Write skills that agents choose at the right moment and follow without guessing. ([skill](../skills/create-agent-skill/SKILL.md))
- [AI agents](./ai-agents.md): Give every coding agent one short AGENTS.md, with the must requirements of the adopted standards, and the standards themselves in docs/standards/. ([skill](../skills/adopt-famiglio/SKILL.md))
- [Standards](./create-standard.md): Write a standard that explains a convention to people. ([skill](../skills/create-standard/SKILL.md))
- [Agent plugins](./audit-agent-plugin.md): Check that a plugin gives every agent the same skills and rules, under one name and version. ([skill](../skills/audit-agent-plugin/SKILL.md))

### Code

- [Accessibility](./accessibility.md): Build interfaces that meet WCAG 2.2 AA, so they work with a keyboard, a screen reader, and high zoom. ([skill](../skills/build-accessible-interface/SKILL.md))
- [Error handling](./error-handling.md): Keep the cause of every error, handle only the errors you expect, and return HTTP API errors in one safe format. ([skill](../skills/harden-error-handling/SKILL.md))
- [Runtime configuration](./runtime-configuration.md): Build once, and configure each environment with environment variables that one module reads, validates, and freezes at startup. ([skill](../skills/configure-runtime-settings/SKILL.md))
- [Logging](./logging.md): Write service logs as one JSON object per line, with static messages, consistent fields, and no secrets, so they can be searched and followed across services. ([skill](../skills/add-structured-logs/SKILL.md))
- [TypeScript](./typescript.md): Write TypeScript as strict ES modules with explicit public types and a documented header and API, so it compiles everywhere and publishes to npm and JSR. ([skill](../skills/document-source-files/SKILL.md))
- [Naming](./naming.md): Name files, folders, scripts, and workflows in one predictable way, so they work on every system and anyone can guess them.

### Security

- [Input validation](./input-validation.md): Check untrusted data once, where it enters the system, with strict schemas and limits, so the rest of the code can trust it. ([skill](../skills/validate-input/SKILL.md))
- [Secrets](./secrets.md): Keep passwords, keys, and tokens out of Git, logs, and browser bundles, encrypt the env files you commit, and revoke any secret that leaks. (skills: [encrypt-env-file](../skills/encrypt-env-file/SKILL.md), [respond-to-leaked-secret](../skills/respond-to-leaked-secret/SKILL.md))
- [Continuous integration](./continuous-integration.md): Check every pull request with fast, repeatable GitHub Actions workflows that hold no more power than they need. (skills: [create-github-workflow](../skills/create-github-workflow/SKILL.md), [audit-github-actions](../skills/audit-github-actions/SKILL.md))

### Tools

- [Containers](./containers.md): Build small container images that hold only what runs, pin their base, run as a normal user, and never hold a secret. ([skill](../skills/create-dockerfile/SKILL.md))
- [Monorepos](./monorepos.md): Lay out a monorepo with pnpm workspaces and Turborepo, so every package has the same shape and the root holds only what all of them share. ([skill](../skills/bootstrap-monorepo/SKILL.md))
- [Node.js projects](./node-projects.md): Start every Node.js project with pnpm, strict TypeScript, the spellbook configurations, and the same scripts, so anyone can move between projects. ([skill](../skills/bootstrap-node-project/SKILL.md))
- [Python projects](./python-projects.md): Start every Python project with uv, a lock file, a pinned Python version, Ruff, strict mypy, and pytest, so it is checked from the first commit. ([skill](../skills/bootstrap-python-project/SKILL.md))
- [Testing](./testing.md): Test the behavior that callers depend on, with isolated tests that pass alone and in any order: Vitest for TypeScript, pytest for Python, and Playwright for the browser. ([skill](../skills/add-tests/SKILL.md))
