---
description: Review a pull request with Conventional Comments that say what blocks the merge, without changing its code.
argument-hint: '<number or link>'
skills:
  - review-pull-request
---

# Review an open pull request

Review pull request `<number or link>`.

If I left a value out, ask me for it before you change anything.

With the `review-pull-request` skill:

1. Read the description, the linked issues, the whole diff, and the results of its CI checks. Do not run the code of the branch on this machine: a changed script can read the credentials here. If a check that CI does not run is needed, ask me, then run it only in an isolated environment without credentials, such as a container.
2. Write each comment as a Conventional Comment, and mark what blocks the merge.
3. Show me the comments before you post them.

Do not push to the branch, approve, or merge. When you finish, give me a summary: approve, comment, or request changes, and why.
