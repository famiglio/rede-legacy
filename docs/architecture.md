# Architecture

rede is a plugin for AI agents, built from standards. Each standard records one convention for people, with numbered requirements; skills apply the standards and carry their requirements, so an agent follows them even when it loads only the skill. This document explains how the repository is organized, how each agent loads it, and what the checks enforce. [ADR 0010](./adr/0010-make-standards-the-source.md) gives the reasons.

## Standards and skills

| File                     | Reader | Role                                                                               |
| ------------------------ | ------ | ---------------------------------------------------------------------------------- |
| `standards/<id>.md`      | People | The source: a decision, its reasons, requirements such as `GC-1`, and how to adopt |
| `skills/<name>/SKILL.md` | Agents | The steps of a task, with a copy of the requirements of its standard               |

A standard is named with a noun for its topic, such as `git-commits`, and has a unique prefix, such as `GC`. Its requirements are numbered in order, and an ID is never renumbered or reused: a requirement that is dropped stays, marked `removed`. Its `skills` list names the skills that apply it, and each of them names the standard back in `metadata.standard`. A standard may have no skill, such as `naming`.

`pnpm sync:skills:fix` copies the requirements of each standard into its skills, between `<!-- requirements:start <id> -->` and `<!-- requirements:end -->`. Never edit that block in a skill: change the standard, then run the command.

## Folders

| Path                        | What it holds                                                                              |
| --------------------------- | ------------------------------------------------------------------------------------------ |
| `standards/`                | One standard per topic, and `README.md`: the principles, and the standards by area         |
| `skills/<name>/`            | `SKILL.md`, and optionally `references/` (one task per file) and `assets/` (files to copy) |
| `.claude/skills/<name>/`    | The skills that maintain rede, with the templates of a standard and a skill                |
| `docs/`                     | Internal documents of the repository, such as this one, and the decisions in `adr/`        |
| `scripts/lint-standards.ts` | The check of the standards and skills against their templates and each other               |
| `scripts/sync-skills.ts`    | The copy of the requirements of each standard into its skills                              |
| `.claude-plugin/`           | The Claude Code plugin, `rede`, and the `famiglio` marketplace                             |
| `.antigravity-plugin/`      | The Antigravity plugin                                                                     |
| `plugin.json`               | The plugin manifest of the Agent Plugins schema                                            |
| `AGENTS.md`                 | The entry point for agents that work on this repository                                    |
| `.github/`                  | Workflows, issue and pull request templates, and Renovate                                  |
| `.config/`                  | The labels of the standards, the CSpell words, and Lefthook                                |
| `assets/`                   | The plugin icons                                                                           |

## Skills

A skill follows the [Agent Skills specification](https://agentskills.io/specification). `SKILL.md` starts with a frontmatter: `name`, `description`, `license`, optional `compatibility`, and `metadata` with `author`, `category`, and `standard`. Agents read only `name` and `description` at the start, so the description says what the skill does and when to use it.

A skill with several independent tasks keeps `SKILL.md` short: the prerequisites, what always applies, and a list to choose the task. Each task is in `references/<task>.md`, which starts with one `# ` title and a sentence that says when to read it. The agent reads a reference only when it needs it.

Skills name each other in prose, such as "the `encrypt-env-file` skill", and cite requirements by ID, such as GC-1.

### Names

A skill name is an imperative verb and its object, such as `configure-lefthook` or `commit-change`, and the verb is in the list of `scripts/lint-standards.ts`. A standard name is a noun, and never the name of a skill. [Naming](./naming.md) lists every form.

## How agents load the plugin

| Agent          | What it loads                                                                                                      |
| -------------- | ------------------------------------------------------------------------------------------------------------------ |
| Claude Code    | The skills, each one also a `/rede:<skill>` command, through `.claude-plugin/`.                                    |
| Antigravity    | The skills, through `.antigravity-plugin/`.                                                                        |
| GitHub Copilot | `AGENTS.md` of the project it works in. The `adopt-famiglio` skill writes the requirements of the standards there. |
| Other agents   | `AGENTS.md`, in the same way.                                                                                      |

## Checks

| Command                  | What it checks                                                                                                              |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `pnpm lint:check`        | ESLint, Prettier, CSpell, the types of `scripts/`, `lint:standards`, `sync:skills:check`, and the plugin versions           |
| `pnpm lint:standards`    | Each standard, skill, and reference against its template: frontmatter, names, requirement IDs, links, sections, and index   |
| `pnpm sync:skills:check` | That every skill has the current requirements of its standard                                                               |
| `pnpm validate:skills`   | Each skill with skills-ref, the reference validator of the Agent Skills specification, installed by pnpm from `pylock.toml` |
| `pnpm validate:plugin`   | The plugin, with the Antigravity and Claude Code validators                                                                 |

`lint:standards` also enforces the links between standards and skills: every skill names a standard that lists it back, every requirement ID cited in a skill or a standard exists, every reference is linked from its `SKILL.md`, every `SKILL.md` stays under 500 lines and about 5000 tokens, and every standard is in `standards/README.md`. A `<placeholder>` in a shell block is quoted, because Prettier reads an unquoted one as redirections. In a pull request, CI runs it with `--base`, and warns when a skill changed but its standard did not.

Lefthook runs ESLint, Prettier, and CSpell on the staged files before each commit, and Commitlint on the message. On GitHub, the `Lint` and `PR title` checks must pass, and `Skills` runs `validate:skills` on every pull request; and a person squash-merges each pull request into `main`.

## Change the architecture

Update this document in the same pull request as the change. For a change that is hard to reverse, also record a [decision](./adr/README.md), with the `write-adr` skill.
