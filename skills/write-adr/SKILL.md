---
name: write-adr
description: Write, supersede, and check Architecture Decision Records in the MADR format under docs/adr/. Use when a choice is hard to reverse or affects the whole system, when a decision changes, or when checking ADR names and numbers.
license: MIT
metadata:
  author: famiglio
  category: architecture
  standard: documentation
---

# Write ADR

An ADR saves people from guessing the reasons for a choice a year later.

<!-- requirements:start documentation -->

## Requirements

Follow these requirements of the Documentation standard (`standards/documentation.md`). Cite their IDs in reviews and commit messages.

- **DC-1** (must) Keep the README short: what the project is, how to install or try it, and links to `docs/` and `CONTRIBUTING.md`.
- **DC-2** (must) Put the documents in `docs/`, one topic per file, in kebab-case, and list every one of them in `docs/README.md`.
- **DC-3** (must) Check every command and path in a document against the repository, and link to the code instead of copying it.
- **DC-4** (must) Update the docs in the same pull request as the change they describe.
- **DC-5** (must) Record the standards the project applies in `docs/standards/README.md`, and each departure, with its reason, in `docs/standards/<id>.local.md` or an ADR. Never edit the copy of a standard.
- **DC-6** (must) Write an ADR for a choice that affects the whole system or is hard to reverse, such as a framework, a database, a public API or schema, a security boundary, or how the software is distributed. Skip routine fixes and local refactors.
- **DC-7** (must) Name it `docs/adr/NNNN-<kebab-case-title>.md`, with the next free four-digit number, starting at `0001`.
- **DC-8** (must) Compare at least two options, and write the good and the bad consequences of the decision.
- **DC-9** (must) Use the statuses `proposed`, `accepted`, `rejected`, `deprecated`, or `superseded by NNNN`.
- **DC-10** (must not) Rewrite an accepted ADR to reverse it. Write a new one, and change only the status of the old one, with a link.

<!-- requirements:end -->

## Prerequisites

- The choice affects the whole system or is hard to reverse, such as a framework, a database, a public API, or a security boundary. A routine fix needs no ADR.

## Procedure

1. **Find the next number** in `docs/adr/`, with four digits, starting at `0001`.
2. **Copy [`assets/madr-template.md`](assets/madr-template.md)** to `docs/adr/NNNN-<kebab-case-title>.md`.
3. **Fill it in:**
   - `Status`: `proposed` until the decision is agreed, then `accepted` or `rejected`. `Date`: today, as `YYYY-MM-DD`.
   - The context and the problem, in two to five concrete sentences.
   - At least two options. Keeping things as they are can be one.
   - The chosen option with its reason, and its good and bad consequences.
4. **To change a decision,** write a new ADR. In the old one, change only the status, to `superseded by NNNN`, with a link to the new one. Never rewrite the old reasons.

## Verification

```bash
bad=$(find docs/adr -maxdepth 1 -type f -name '*.md' -exec basename {} \; \
  | grep -Ev '^(README|template|[0-9]{4}(-[a-z0-9]+)+)\.md$')
[ -z "$bad" ] || {
  echo "Bad file names: $bad"
  exit 1
}
dup=$(find docs/adr -maxdepth 1 -type f -name '[0-9][0-9][0-9][0-9]-*.md' -exec basename {} \; \
  | cut -c1-4 | sort | uniq -d)
[ -z "$dup" ] || {
  echo "Duplicate numbers: $dup"
  exit 1
}
echo "ADR names and numbers are fine."
```
