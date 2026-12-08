---
id: documentation
title: Documentation
summary: 'Keep a short README, the project docs in docs/, and the decisions that are hard to reverse in numbered ADRs, all true to the code.'
prefix: DC
labels: [documentation]
skills: [write-docs, write-adr]
status: adopted
---

# Documentation

> Keep a short README, the project docs in docs/, and the decisions that are hard to reverse in numbered ADRs, all true to the code.

## Decision

The README says what the project is, how to try it, and where to read more. The rest of the documentation lives in `docs/`, one topic per file, listed in `docs/README.md`, and changes in the same pull request as the code it describes. Choices that affect the whole system or are hard to reverse are recorded as [MADR](https://adr.github.io/madr/) Architecture Decision Records in `docs/adr/`, numbered and never rewritten. The standards a project applies, and how it departs from them, are recorded in `docs/standards/`.

## Why

A README that holds everything is read by nobody; one that links to focused documents serves both the newcomer and the maintainer. Documents that change with the code stay true, and documents that change later do not. A year after a choice, nobody remembers why it was made: an ADR saves people from guessing, from undoing a good decision by accident, or from repeating a debate. Rewriting an old ADR destroys exactly the history it exists to keep.

## Requirements

### Project docs

- **DC-1** (must) Keep the README short: what the project is, how to install or try it, and links to `docs/` and `CONTRIBUTING.md`.
- **DC-2** (must) Put the documents in `docs/`, one topic per file, in kebab-case, and list every one of them in `docs/README.md`.
- **DC-3** (must) Check every command and path in a document against the repository, and link to the code instead of copying it.
- **DC-4** (must) Update the docs in the same pull request as the change they describe.
- **DC-5** (must) Record the standards the project applies in `docs/standards/README.md`, and each departure, with its reason, in `docs/standards/<id>.local.md` or an ADR. Never edit the copy of a standard.

### Decisions

- **DC-6** (must) Write an ADR for a choice that affects the whole system or is hard to reverse, such as a framework, a database, a public API or schema, a security boundary, or how the software is distributed. Skip routine fixes and local refactors.
- **DC-7** (must) Name it `docs/adr/NNNN-<kebab-case-title>.md`, with the next free four-digit number, starting at `0001`.
- **DC-8** (must) Compare at least two options, and write the good and the bad consequences of the decision.
- **DC-9** (must) Use the statuses `proposed`, `accepted`, `rejected`, `deprecated`, or `superseded by NNNN`.
- **DC-10** (must not) Rewrite an accepted ADR to reverse it. Write a new one, and change only the status of the old one, with a link.

## Adopt it

- Agents write and update the project docs with the `write-docs` skill, and ADRs with the `write-adr` skill, from its MADR template.
- Record the choice of a Famiglio starter, and each departure from a standard that is hard to reverse, as an ADR.

| File                   | Content                                                         |
| ---------------------- | --------------------------------------------------------------- |
| `docs/README.md`       | The index: one line per document                                |
| `docs/architecture.md` | The parts of the project, how they fit together, and the checks |
| `docs/installation.md` | How to install, configure, and update it                        |
| `docs/releasing.md`    | How versions and releases are made                              |
| `docs/adr/`            | The decisions that are hard to reverse                          |
| `docs/standards/`      | The Famiglio standards the project applies, and what it changes |

## Examples

`docs/adr/0003-use-postgresql.md`:

```markdown
# 0003. Use PostgreSQL

- **Status:** accepted
- **Date:** 2026-03-14

## Context and Problem Statement

Orders need transactions across three tables, and the team runs one database.

## Considered Options

1. PostgreSQL
2. MongoDB

## Decision Outcome

Chosen option: **PostgreSQL**, because it gives transactions and the team knows it.

### Consequences

- **Good:** one database, with transactions.
- **Bad:** schema changes need migrations.
```

Breaks the standard: a 900-line README (DC-1), a setup guide that names a script the project removed (DC-3, DC-4), and an accepted ADR edited to say the opposite (DC-10).

## Exceptions

- A small library may keep all its documentation in the README, with no `docs/`.

## Related

- [Repository baseline](./repository-baseline.md): Give every repository the same baseline files, pinned runtimes, and a tidy root, so anyone can clone, set up, and understand it.
- [TypeScript](./typescript.md): Write TypeScript as strict ES modules with explicit public types and a documented header and API, so it compiles everywhere and publishes to npm and JSR.
