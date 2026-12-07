# Changelog

All notable changes to rede, newest first. Each release follows [Semantic Versioning](https://semver.org/), and [docs/releasing.md](docs/releasing.md) explains how it is made.

## rede--v0.3.0 (2026-12-07)

### BREAKING CHANGE

- /rede:structure-monorepo is now /rede:bootstrap-monorepo-with-pnpm.

### Feat

- ✨ add the set-up-github-copilot skill (#202)
- ✨ add prompts grouped by topic, as Claude Code commands (#189)
- ✨ add the writing-file-headers guide (#178)
- ✨ add the configure-branch-rulesets skill (#161)
- ✨ add the set-up-standards and configure-coderabbit skills (#159)

### Fix

- 🐛 quote the placeholders that Prettier turned into redirections (#206)

### Refactor

- 🧹 rename structure-monorepo to bootstrap-monorepo-with-pnpm (#180)
- 🧹 rename write-* to create-* and add bootstrap-repository (#176)
- 🧹 name guides with a gerund and add bootstrap-repository (#175)
- 🧹 name the object of a skill in the singular (#168)
- 🧹 rename structure-monorepos to structure-monorepo (#163)
- 🧹 name the skills with an imperative verb (#156)

## rede--v0.2.0 (2026-12-05)

The first release of rede, the plugin of skills, rules, and standards for AI agents. Install it in Claude Code with `/plugin install rede@famiglio`, or in Antigravity with `agy plugin install https://github.com/famiglio/rede`.

### Feat

- 64 skills, named with a gerund such as `writing-commit-messages`, and run as `/rede:<skill>`. They cover the Git and pull request workflow, commit messages and releases, the famiglio tool configurations (ESLint, Prettier, CSpell, Commitlint, czg, Lefthook, EditorConfig, TypeScript, VS Code), Node.js and Python projects with pnpm and uv, monorepos, tests with Vitest, Playwright, and pytest, security, logging, accessibility, and writing agent skills, rules, plugins, and docs.
- 23 rules, named after their topic such as `commit-messages`, that agents apply to matching files, with the same rules for GitHub Copilot in `.github/instructions/`.
- A standard for every skill in `standards/`, with the correct and the bad way, examples, and troubleshooting, listed in `standards/README.md`.
- Every skill is checked against the Agent Skills specification with skills-ref, and kept under 500 lines and about 5000 tokens.
