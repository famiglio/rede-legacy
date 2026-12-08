---
description: Deliver a change as atomic commits with checked messages, self-review it, and open a pull request that a person can merge.
skills:
  - commit-change
  - review-pull-request
---

# Ship a change

Ship the change on this branch.

1. Split the uncommitted work into atomic commits with the `commit-change` skill, which also writes each message.
2. With the `review-pull-request` skill, run an AI review and fix the findings that are real, self-review the diff, and write the pull request description.
3. Open the pull request as a draft, and mark it ready when the checks pass.

Never merge the pull request. When you finish, give me its link and the state of its checks.
