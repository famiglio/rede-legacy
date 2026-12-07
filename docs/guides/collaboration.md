# Collaboration

Plan work in GitHub issues, ship it as a pull request, and review the pull requests of others. A person always merges.

## Plan a request

Use [`plan-request`](../../prompts/collaboration/plan-request.md) for a request that needs more than one change.

```text
/rede:plan-request "add a dark theme to the settings page"
```

The value is the request. The agent reads the open issues and pull requests first: if an earlier plan still has open issues that are not labeled `blocked`, it stops and tells you. Otherwise it splits the request into atomic changes, and shows you one issue for each before it creates them. After you approve, it works on one branch, delivers the issues one by one, and opens a draft pull request after the first push.

Check it: each issue is one change that can be reviewed alone, and the pull request closes all of them. If the session stops, run the agent again: it resumes from the open issues.

Read more: [planning work in issues](../../standards/plan-work-in-issues.md).

## Ship a change

Use [`ship-change`](../../prompts/collaboration/ship-change.md) when the work on a branch is done but not committed or not in a pull request.

```text
/rede:ship-change
```

The agent splits the work into atomic commits with checked messages, runs an AI review and fixes the real findings, then opens a draft pull request and marks it ready when the checks pass.

Check it: open the pull request link, read the description and the diff, and merge it yourself.

Read more: [atomic commits](../../standards/commit-change.md), [commit messages](../../standards/writing-commit-messages.md), [CodeRabbit review](../../standards/review-with-coderabbit.md), [pull requests](../../standards/review-pull-request.md).

## Review an open pull request

Use [`review-open-pull-request`](../../prompts/collaboration/review-open-pull-request.md) to review the pull request of someone else.

```text
/rede:review-open-pull-request 42
```

The value is the number or link of the pull request. The agent reads the description, the linked issues, the diff, and the CI results. It does not run the code of the branch on your machine, because a changed script could read your credentials. It writes Conventional Comments that say what blocks the merge, and shows them to you before it posts them. It does not push, approve, or merge.

Check it: read the comments before they are posted, then approve, comment, or request changes yourself.

Read more: [pull requests](../../standards/review-pull-request.md).
