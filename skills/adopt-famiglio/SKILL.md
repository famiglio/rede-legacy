---
name: adopt-famiglio
description: Adopt or update the Famiglio standards in a project - copy the chosen standards to docs/standards/ with working links, list them with the rede version, write an AGENTS.md with the session start, the project's commands, and an Always section with their must requirements, and create the CLAUDE.md (and GEMINI.md) that imports it. Use when adopting rede in a project, updating its standards to a new rede release, or creating, reviewing, or shortening AGENTS.md, CLAUDE.md, or GEMINI.md.
license: MIT
metadata:
  author: famiglio
  category: workflow
  standard: ai-agents
---

# Adopt Famiglio

Give the project the standards it chooses, and give every agent one entry point that holds their limits.

<!-- requirements:start ai-agents -->

## Requirements

Follow these requirements of the AI agents standard (`standards/ai-agents.md`). Cite their IDs in reviews and commit messages.

- **AG-1** (must) Keep `AGENTS.md` at the root, with what to do at the start of every session, the project's install, fix, check, and test commands, and links to the standards instead of copies of them.
- **AG-2** (must) Take every command in `AGENTS.md` from the manifests and workflows. Never invent one.
- **AG-3** (must) List the `must` and `must not` requirements of the adopted standards in an "Always" section of `AGENTS.md`, with their IDs, between markers that the next update replaces.
- **AG-4** (should) Keep `AGENTS.md` short, about a page plus the "Always" section. Move procedures to skills.
- **AG-5** (must) Create `CLAUDE.md` with the line `@AGENTS.md`, and keep in it only what is specific to Claude Code. Do the same with `GEMINI.md` when the team uses Gemini.
- **AG-6** (must) Copy each adopted standard unchanged to `docs/standards/<id>.md`, point its links to the rede release, and list it in `docs/standards/README.md` with the rede version.
- **AG-7** (must not) Edit the copy of a standard. Record a departure, with its reason, in `docs/standards/<id>.local.md`, or in an ADR when it is hard to reverse.
- **AG-8** (must) Let the user choose the standards to adopt. Never choose for them.
- **AG-9** (should) Give the same instructions to every agent through `AGENTS.md`, instead of agent-specific rule files.

<!-- requirements:end -->

## Prerequisites

- Find the plugin folder: it is two folders above the folder of this skill. Its `standards/README.md` lists every standard by area, its `.config/standards/labels.txt` lists the labels, and its `plugin.json` holds the rede version.
- Read what the project has: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, `docs/standards/`, `.config/standards/labels.txt`, and the `*.local.md` files that record its departures. Keep what is still true.

## Procedure

1. **Ask the user which standards to adopt,** and wait for the answer. Offer all of them, one or more areas of the index, or a list. Suggest the ones that match the project, such as python-projects for `pyproject.toml`. Say which ones the project already has: adopting them again updates them. Never choose for the user. Ask also whether the team uses Gemini.

2. **Copy each chosen standard without changes** from `<plugin>/standards/<id>.md` to `docs/standards/<id>.md`, replacing an older copy. Never change or delete a `*.local.md` file.

3. **Make the links work in the project.** Point the links to skills, ADRs, and standards the project does not have to the rede release:

   ```bash
   base="https://github.com/famiglio/rede/blob/rede--v<version>"
   sed -i -e "s#](\.\./skills/#](${base}/skills/#g" -e "s#](\.\./docs/adr/#](${base}/docs/adr/#g" "docs/standards/<id>.md"
   ```

   On macOS, write `sed -i ''`. A link to a standard that the project does not have, such as `./releases.md`, becomes `${base}/standards/releases.md`.

4. **Set up the labels** in `.config/standards/labels.txt`. Keep every label of the project, and add the missing ones of the plugin:

   ```bash
   sort -u .config/standards/labels.txt "<plugin>/.config/standards/labels.txt" -o .config/standards/labels.txt
   ```

5. **List the standards in `docs/standards/README.md`:** the rede version, then one line per standard, in the areas of the rede index, with its title, link, and summary. Keep the lines about `*.local.md` departures. Link the file from `docs/README.md`.

6. **Write `AGENTS.md` at the root:**
   - **Start of every session:** read the Git state and the open issues before editing files, with the commands.
   - **Project:** the install, fix, check, and test commands, taken from `package.json`, `pyproject.toml`, and the workflows. Never invent one.
   - **Always:** the `must` and `must not` requirements of the adopted standards, grouped by standard, between `<!-- famiglio:always:start -->` and `<!-- famiglio:always:end -->`. Replace only what is between the markers. List them with:

     ```bash
     for f in docs/standards/*.md; do
       [ "$(basename "$f")" = README.md ] && continue
       grep -E '^- \*\*[A-Z]+-[0-9]+\*\* \(must( not)?\)' "$f" | sed -E 's/\[([^]]+)\]\([^)]+\)/\1/g'
     done
     ```

     Start the section with a link to `docs/standards/README.md`, and add each `*.local.md` departure under its standard.

   Keep the rest of `AGENTS.md` to about a page. Move procedures to skills.

7. **Create `CLAUDE.md` when it is missing,** with the single line `@AGENTS.md`. Claude Code does not read `AGENTS.md` by itself. When it exists, make sure it imports `AGENTS.md`, and keep in it only what is specific to Claude Code. Do the same with `GEMINI.md` when the team uses Gemini.

8. **Remove the rules of older rede releases,** after the user agrees: `rules/` files and `.github/instructions/` files that came from rede, and their lines in `.github/copilot-instructions.md`. The "Always" section replaces them, and Copilot reads `AGENTS.md`. Keep the project's own rules.

9. **Run the formatter and the checks of the project,** such as `pnpm lint:fix` and `pnpm lint:check`. When the spelling check fails on words from the standards, add them to the project's dictionary.

## Verification

```bash
ls docs/standards
grep -n '](\.\./' docs/standards/*.md
grep -c 'famiglio:always' AGENTS.md
grep -qx '@AGENTS.md' CLAUDE.md && echo "CLAUDE.md imports AGENTS.md"
```

Every chosen standard is in `docs/standards/` and its README, `grep` finds no relative link that leaves `docs/standards/`, `AGENTS.md` has both markers, and `CLAUDE.md` imports it.
