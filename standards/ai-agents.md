---
id: ai-agents
title: AI agents
summary: 'Give every coding agent one short AGENTS.md, with the must requirements of the adopted standards, and the standards themselves in docs/standards/.'
prefix: AG
labels: [agents, documentation]
skills: [adopt-famiglio]
status: adopted
---

# AI agents

> Give every coding agent one short AGENTS.md, with the must requirements of the adopted standards, and the standards themselves in docs/standards/.

## Decision

A project that adopts the Famiglio standards copies the ones it chooses into `docs/standards/`, unchanged, and records its departures next to them. `AGENTS.md` is the one entry point for every agent: how to start a session, the project's commands, and an "Always" section with the `must` and `must not` requirements of the adopted standards, by ID. `CLAUDE.md` imports it with `@AGENTS.md`, and so does `GEMINI.md` when the team uses Gemini. GitHub Copilot, Antigravity, and other agents read `AGENTS.md` directly. The rede skills, installed as a plugin, carry the steps.

## Why

Agents follow what is in their context at the start of a session. Rules files in several formats, one per agent, drifted apart and were loaded by some agents and ignored by others; one file that every agent reads, with requirement IDs that point to the full standard, gives them all the same limits. Claude Code does not read `AGENTS.md` by itself, so without `CLAUDE.md` it ignores everything. Unchanged copies of the standards can be updated from the next rede release without losing the project's own decisions, which live in separate files.

## Requirements

- **AG-1** (must) Keep `AGENTS.md` at the root, with what to do at the start of every session, the project's install, fix, check, and test commands, and links to the standards instead of copies of them.
- **AG-2** (must) Take every command in `AGENTS.md` from the manifests and workflows. Never invent one.
- **AG-3** (must) List the `must` and `must not` requirements of the adopted standards in an "Always" section of `AGENTS.md`, with their IDs, between markers that the next update replaces.
- **AG-4** (should) Keep `AGENTS.md` short, about a page plus the "Always" section. Move procedures to skills.
- **AG-5** (must) Create `CLAUDE.md` with the line `@AGENTS.md`, and keep in it only what is specific to Claude Code. Do the same with `GEMINI.md` when the team uses Gemini.
- **AG-6** (must) Copy each adopted standard unchanged to `docs/standards/<id>.md`, point its links to the rede release, and list it in `docs/standards/README.md` with the rede version.
- **AG-7** (must not) Edit the copy of a standard. Record a departure, with its reason, in `docs/standards/<id>.local.md`, or in an ADR when it is hard to reverse.
- **AG-8** (must) Let the user choose the standards to adopt. Never choose for them.
- **AG-9** (should) Give the same instructions to every agent through `AGENTS.md`, instead of agent-specific rule files.

## Adopt it

- Install the rede plugin in the agents the team uses.
- Agents adopt or update the standards, write `AGENTS.md`, and create `CLAUDE.md` with the `adopt-famiglio` skill.
- Projects that installed rede rules in `rules/` and `.github/instructions/` remove them when they adopt this standard: the "Always" section replaces them.

## Examples

```markdown
# AGENTS.md

## Start of every session

1. Read the state: `git status --short` and `gh issue list --state open`.
2. Finish the open issues before a new request.

## Project

- Install with `pnpm install`, and check with `pnpm lint:check`.

## Always

<!-- famiglio:always:start -->

The standards are in [`docs/standards/`](docs/standards/README.md).

### Git commits

- **GC-1** (must) Keep one logical change per commit.

<!-- famiglio:always:end -->
```

`CLAUDE.md`:

```markdown
@AGENTS.md
```

Breaks the standard: rules copied into `AGENTS.md` in full (AG-1), no `CLAUDE.md` (AG-5), and a project change written into `docs/standards/git-commits.md` (AG-7).

## Exceptions

- A project that uses only one agent may keep that agent's file alone, if the agent reads it at the start of every session.

## Related

- [Documentation](./documentation.md): Keep a short README, the project docs in docs/, and the decisions that are hard to reverse in numbered ADRs, all true to the code.
- [Issue workflow](./issue-workflow.md): Plan every request as GitHub issues, and deliver them on one branch and one pull request, so anyone can resume the work.
