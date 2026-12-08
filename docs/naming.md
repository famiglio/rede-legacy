# Naming

The names that `pnpm lint:standards` checks, and the ones it does not.

| What                 | Form                                                                            | Example                                                      |
| -------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Standard             | A noun for its topic, kebab-case, never the name of a skill                     | `standards/git-commits.md`                                   |
| Standard title       | The topic, in sentence case                                                     | `# Git commits`                                              |
| Requirement          | The prefix of its standard and a number, in order, never reused                 | `GC-1`                                                       |
| Skill and its folder | An imperative verb from the list in `scripts/lint-standards.ts`, and its object | `configure-lefthook`, `commit-change`                        |
| Skill title          | The skill name in title case                                                    | `# Commit Change`                                            |
| Reference            | The task or tool, kebab-case                                                    | `skills/review-pull-request/references/coderabbit-review.md` |
| Template             | `<name>.template.<ext>`, in a skill's assets                                    | `.claude/skills/create-standard/assets/standard.template.md` |
| Plugin               | `rede`, in the `famiglio` marketplace                                           | `/rede:commit-change`                                        |

Skill names start with a verb in the imperative, so that they read as the command that calls them. They name their object in the singular unless it is a set or a name, and never contain `anthropic` or `claude`. The `create-standard` and `create-agent-skill` skills in `.claude/skills/` explain each form, and the [naming](../standards/naming.md) standard covers the files of every project.

The reasons are in the [decisions](./adr/README.md).
