---
name: set-up-github-copilot
description: Install the rede rules for GitHub Copilot in a project - ask the user which ones (all, a section, or a list), copy them to rules/, list the rules without globs in .github/copilot-instructions.md, and add a .github/instructions/ file for each rule with globs. Use when a project that GitHub Copilot works on adopts the Famiglio rules, adds or updates some of them, or asks which rules Copilot follows.
license: MIT
metadata:
  author: famiglio
  category: workflow
---

# Set Up GitHub Copilot

Copy the rede rules that the user chooses into `rules/` of the project, and make GitHub Copilot apply each one where it belongs.

## Prerequisites

- Find the plugin folder: it is two folders above the folder of this skill. Its `rules/` holds the rules, its `.github/copilot-instructions.md` lists the rules without globs by section, its `.github/instructions/` holds one file for each rule with globs, and its `plugin.json` holds the rede version.
- Read what the project has: `AGENTS.md`, `rules/`, `.github/copilot-instructions.md`, and `.github/instructions/`.

## Procedure

1. **Ask the user which rules to install,** and wait for the answer. Offer:
   - all the rules;
   - one or more sections of `<plugin>/.github/copilot-instructions.md`: Always apply, Apply when relevant, Apply to matching files;
   - a list of rules. Suggest the ones that match the files of the project, such as `typescript-modules` for `tsconfig.json`, or `github-actions-security` for `.github/workflows/`.

   Say which ones the project already has: installing them again updates them. Never choose for the user.

2. **Copy each chosen rule without changes** from `<plugin>/rules/<topic>.md` to `rules/<topic>.md`. Replace an older copy. Never change or delete a rule of the project that rede does not have.

3. **Copy the Copilot file of each chosen rule with globs** from `<plugin>/.github/instructions/<topic>.instructions.md` to `.github/instructions/<topic>.instructions.md`, without changes. Its link `../../rules/<topic>.md` works because the rule is in `rules/`.

4. **List each chosen rule without globs in `.github/copilot-instructions.md`.** Copy its line from the same section of the plugin's file:

   ```markdown
   - [`atomic-commits`](../rules/atomic-commits.md): Keep Git commits atomic, stage explicit paths, exclude secrets, protect shared history, and preserve hooks.
   ```

   Without the file, start it with a `# GitHub Copilot Instructions` title, a line that points to `AGENTS.md`, and a line with the rede version, such as "The rules in `rules/` come from [rede](https://github.com/famiglio/rede) 0.3.0." Keep only the sections that have a rule, and keep the "Apply to matching files" section when `.github/instructions/` has a file. With the file, update the rede version, and add the missing lines in their section. Keep the project's own lines.

5. **Link the rules from `AGENTS.md`,** one line each, as the `create-agents-md` skill shows. Copilot reads `AGENTS.md` too.

6. **Run the formatter and the checks of the project,** such as `pnpm lint:fix` and `pnpm lint:check`. When the spelling check fails on words from the rules, add them to the project's dictionary.

## Verification

```bash
ls rules .github/instructions
grep -oh 'rules/[a-z0-9-]*\.md' .github/copilot-instructions.md .github/instructions/*.instructions.md | sort -u | xargs ls
```

Every chosen rule is in `rules/`, and `ls` names no missing file. Each chosen rule with `globs` has a file in `.github/instructions/` whose `applyTo` matches them, and each one without `globs` is in `.github/copilot-instructions.md`.
