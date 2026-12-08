---
id: issue-workflow
title: Issue workflow
summary: 'Plan every request as GitHub issues, and deliver them on one branch and one pull request, so anyone can resume the work.'
prefix: IW
labels: [workflow, github]
skills: [plan-work-in-issues]
status: adopted
---

# Issue workflow

> Plan every request as GitHub issues, and deliver them on one branch and one pull request, so anyone can resume the work.

## Decision

The plan and the progress of every request live on GitHub, not in one session's memory. A request becomes one issue for each atomic change, the issues are delivered one by one in pushed commits on one branch, and one pull request closes them all. A person merges it.

## Why

A session can stop at any moment: an agent runs out of credits, a laptop closes, a person goes on leave. When the open issues are the work left and every finished issue has a pushed commit, another agent or person can read the state and continue. Planning in a chat, or closing every issue at the end, loses that state. Agents that use rede follow this workflow, so it also tells people what to expect from them.

## Requirements

- **IW-1** (must) Before you edit files, read the Git state, the open issues, and the open pull requests.
- **IW-2** (must) Finish the open issues of the current plan before you plan a new request. Only a person drops an issue, by closing it or labeling it `blocked`.
- **IW-3** (must) Split a new request into atomic changes before you edit files, and create one issue for each, or for each group of changes that cannot work apart.
- **IW-4** (must) Give each issue an imperative title, and a body that says what to change, why, and how to verify it.
- **IW-5** (must) Work on one branch for the plan, created from an up-to-date `main` and named `<type>/<slug>`. Never commit to `main`.
- **IW-6** (must) Work on one issue at a time, from the lowest number. Commit, push, then close the issue with a comment that names the commit.
- **IW-7** (must) After the first push, open one draft pull request for the plan, with a Conventional Commits title and `Closes #N` for each issue.
- **IW-8** (must not) Create, edit, or close milestones.
- **IW-9** (must) When every issue is closed and the checks pass, mark the pull request as ready.
- **IW-10** (must not) Let an agent merge the pull request: a person squash-merges it.
- **IW-11** (should) Reuse the existing labels, and create a new issue, linked from the pull request, for work found along the way.

## Adopt it

- Protect `main` so it accepts only pull requests, merged with squash (see the [branch protection](./configure-branch-ruleset.md) standard).
- Sign in to the GitHub CLI, with `gh auth status`, wherever agents work.
- Agents follow the `plan-work-in-issues` skill. People follow the same steps by hand.

## Examples

A request for a dark theme becomes two issues on one branch:

```bash
gh issue create --title "Add the theme colors" --label enhancement --body-file colors.md
gh issue create --title "Add the theme switch to the settings" --label enhancement --body-file switch.md
git switch -c feat/dark-theme

git commit -m "feat: ✨ add the theme colors"
git push -u origin HEAD
gh pr create --draft --title "feat: ✨ add a dark theme" --body $'Closes #12\nCloses #13'
gh issue close 12 --comment "Done in $(git rev-parse --short HEAD)."
```

Breaks the standard: one issue called "Improve the app" (IW-3, IW-4), commits that stay on one computer (IW-6), and every issue closed at the end (IW-6).

## Exceptions

- Issues that a tool manages, such as the Renovate dependency dashboard, are not part of a plan: IW-2 ignores them.

## Related

- [Git commits](./git-commits.md): Make commits that hold one logical change, pass the hooks, and are easy to review and revert.
- [Pull requests](./pull-requests.md): Open small, self-reviewed pull requests, and review them with labeled comments that say what blocks the merge.
