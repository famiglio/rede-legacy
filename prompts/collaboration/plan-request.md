---
description: Split a request into atomic GitHub issues, approved before any file changes, then deliver them on one branch and one pull request.
argument-hint: '<the request>'
skills:
  - plan-work-in-issues
---

# Plan a request

Plan this request, and do not edit files yet:

`<the request>`

If I left a value out, ask me for it before you change anything.

With the `plan-work-in-issues` skill:

1. Read the state: open issues, open pull requests, the branch, and uncommitted changes. If issues of an earlier plan are open, other than those labeled `blocked`, stop and tell me.
2. Split the request into atomic changes, one GitHub issue for each, in the order to deliver them.
3. Show me the issues before you create them.

After I approve, create the issues and a branch from an up-to-date `main`, then deliver them one by one. Open the draft pull request after the first push.
