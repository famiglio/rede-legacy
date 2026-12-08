---
id: branch-protection
title: Branch protection
summary: 'Protect the default branch with a ruleset, so every change reaches it through a pull request with passing checks.'
prefix: BP
labels: [workflow, github]
skills: [configure-branch-ruleset]
status: adopted
---

# Branch protection

> Protect the default branch with a ruleset, so every change reaches it through a pull request with passing checks.

## Decision

Every Famiglio repository protects its default branch with one GitHub ruleset. The branch cannot be deleted or force-pushed, accepts changes only through pull requests merged with squash, and requires the checks that run on every pull request.

## Why

Without protection, anyone with write access can push to the default branch, delete it, or rewrite its history, and skip every check. One mistaken `git push --force` changes the history of everyone. Rulesets replace classic branch protection: they can be read and applied through the API, layered across an organization, and copied between repositories. Squash merges keep one commit per pull request, whose title is a checked Conventional Commits message.

## Requirements

- **BP-1** (must) Protect the default branch with one ruleset that targets it.
- **BP-2** (must) Forbid deleting the default branch and force-pushing to it.
- **BP-3** (must) Accept changes only through pull requests, merged with squash.
- **BP-4** (must) Require the CI checks that run on every pull request, by job name, reported by GitHub Actions.
- **BP-5** (must not) Require a check that runs only on some pull requests, such as a job limited by `paths`: the others wait for it forever.
- **BP-6** (should) Require an approving review when the team has more than one person.
- **BP-7** (must not) Keep classic branch protection next to the ruleset. Move its rules into the ruleset, then remove it.
- **BP-8** (must) Show a new or changed ruleset to the repository's administrators before it is applied.

## Adopt it

- Run CI on every pull request (see the [GitHub Actions](./continuous-integration.md) standard).
- An administrator applies the ruleset with the `configure-branch-ruleset` skill.
- On a private repository, check that the GitHub plan supports rulesets.

## Examples

The rules that apply to `main`:

```bash
gh api repos/{owner}/{repo}/rules/branches/main --jq '.[].type'
```

```text
deletion
non_fast_forward
pull_request
required_status_checks
```

Breaks the standard: a default branch with no rules (BP-1), or a ruleset that requires a `docs` job that runs only when Markdown changes (BP-5).

## Exceptions

- A ruleset may let repository administrators bypass the rules, for emergencies. Say so in the ruleset's name or the repository's docs.

## Related

- [Pull requests](./pull-requests.md): Open small, self-reviewed pull requests, and review them with labeled comments that say what blocks the merge.
- [Issue workflow](./issue-workflow.md): Plan every request as GitHub issues, and deliver them on one branch and one pull request, so anyone can resume the work.
