# 0010. Make Standards the Source

- **Status:** accepted
- **Date:** 2026-12-08

## Context and Problem Statement

rede held the same conventions in four places: `standards/` for people, `skills/` for agents, `rules/` that agents load in every session, and `prompts/` that chain skills. Each standard was named after one skill, such as `configure-eslint.md`, and mixed the convention with the steps to apply it. A change to a convention had to be made in up to four files, and nothing checked that they still agreed. Guides were skills without steps, and tool skills for ESLint, Prettier, and the like duplicated what spellbook already ships.

## Considered Options

1. Keep the four sources, and check them against each other
2. Make `skills/` the source, and generate the standards from them
3. Make `standards/` the source, and write the skills from them

## Decision Outcome

Chosen option: **make `standards/` the source**, because a convention is a decision that people make and review, and steps follow from it, not the other way around.

- `standards/` holds the conventions Famiglio chose, for people, and how to adopt them.
- `skills/` are written from the standards, for agents, and hold only steps.
- `rules/` and `prompts/` are removed.
- A standard is named after its topic, with nouns, such as `git-commits.md`. A skill is an imperative verb and its object, such as `commit-change`. There are no gerund skills: a convention without steps lives only in its standard.
- Each requirement has a stable ID: the standard's prefix and a number, such as `QC-3`. IDs are never renumbered or reused.
- The skills for ESLint, Prettier, CSpell, VS Code, Commitlint, czg, EditorConfig, and the tsconfig files come from spellbook, installed separately. Standards only say that they exist.
- Names are frozen until 1.0.

It supersedes [0002](./0002-name-skills-with-a-gerund.md), [0003](./0003-name-rules-after-their-topic.md), [0006](./0006-name-skills-with-an-imperative-verb.md), [0007](./0007-name-the-object-of-a-skill-in-the-singular.md), [0008](./0008-name-guides-with-a-gerund.md), and [0009](./0009-keep-prompts-in-prompts.md).

### Consequences

- **Good:** a convention changes in one place, and the skills that apply it name it in `metadata.standard`.
- **Good:** a requirement ID, such as `QC-3`, lets a skill, a review, or an issue cite one requirement exactly.
- **Good:** fewer files: no rules, no prompts, no guides, and no copies of spellbook's tool skills.
- **Bad:** agents lose the rules they loaded in every session. The skills must carry the requirements they apply, so a script copies them into each `SKILL.md`.
- **Bad:** every standard has to be rewritten in the new template, and projects that installed rules or prompts have to remove them.
