---
id: <the topic in kebab-case, with nouns, the file name without .md, such as git-commits>
title: <The topic in sentence case, the same as the "# " title>
summary: '<The convention, in one sentence. Repeat it under the title.>'
prefix: <Two to four capital letters, unique across the standards, such as GC>
labels: [<labels from .config/standards/labels.txt>]
skills: [<the skills written from this standard, or empty>]
status: <draft, adopted, or deprecated>
---

# <The same title>

> <The same sentence as the summary.>

## Decision

<What Famiglio chose, in two to four sentences, for people.>

## Why

<The reasons, and the options that were rejected. Link to an ADR when there is one.>

## Requirements

- **<PREFIX>-1** (must) <One requirement, one sentence, that a review can check.>
- **<PREFIX>-2** (should) <A requirement that has accepted exceptions.>
- **<PREFIX>-3** (must not) <What to avoid.>

<Never renumber or reuse an ID. To drop a requirement, keep its ID and mark it "(removed)".>

## Adopt it

<What a project does to follow the standard, as a short list. Name the skills that do the steps; do not copy the steps.>

## Examples

<A complete example that follows the requirements, and a short one that breaks them, with the IDs it breaks.>

## Exceptions

<When a project may skip a "should" requirement, and how it records why. Write "None" when there are none.>

## Related

- [<Title>](./<file>.md): <Its summary.>
