# Famiglio Rede

> Counsel for humans and agents.

Standards for people, and skills and rules for AI agents, packaged as an [Agent Plugin](https://agent-plugins.org/specification).

## Philosophy

Famiglio's projects take their names from witchcraft. In folklore, a witch's **familiar**, _famiglio_ in Italian, is a spirit that helps the witch and acts for them: what an AI agent is to a developer. This plugin, Famiglio's rede, teaches these familiars their craft, and [spellbook](https://github.com/famiglio/spellbook) holds the packages they work with.

The name **Rede** has two sources. In Old English, _rǣd_ means "counsel". In witchcraft, the **Wiccan Rede** is the short code that witches follow: "An it harm none, do what ye will." This repository is the rede of the familiars:

- **Rules** are the code itself: the limits that apply in every session, such as never committing a secret.
- **Skills** are the spells: the steps of one task, which an agent loads only when it needs them.
- **Standards** give the same counsel to people, so people and agents follow one source, in plain Markdown.

## Get started

The plugin is `rede`, from the `famiglio` marketplace. In Claude Code:

```text
/plugin marketplace add famiglio/rede
/plugin install rede@famiglio
```

For Antigravity, GitHub Copilot, updates, and local tests, read [installation](./docs/installation.md). Then, in the repository you want to change:

1. **Adopt the standards.** Run `/rede:adopt-famiglio`, and choose the standards that fit the project. The agent copies them to `docs/standards/`, and writes their `must` requirements in `AGENTS.md`, so every agent follows them.
2. **Work as usual.** Ask for a change. The agent loads the skill that matches each task, such as `commit-change` to commit or `review-pull-request` to review, and you can run any skill as a command, such as `/rede:add-tests`.
3. **Review the result.** The [standards](./standards/README.md) say what the agent does and why, with requirement IDs that the agent cites. The agent never merges a pull request: a person does.

To start a new project, run `/rede:bootstrap-repository`.

## Learn more

- [Standards](./standards/README.md): the conventions, for people.
- [Docs](./docs/README.md): how rede is built, named, and released.
- [CONTRIBUTING.md](./CONTRIBUTING.md): how to add or change a skill, a rule, or a standard.

## License

[MIT](./LICENSE)
