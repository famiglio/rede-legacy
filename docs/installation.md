# Installation

The plugin is `rede`, from the `famiglio` marketplace. Its skills run as `/rede:<skill>`.

## Claude Code

```text
/plugin marketplace add famiglio/rede
/plugin install rede@famiglio
```

Update it:

```bash
claude plugin marketplace update famiglio
claude plugin update rede@famiglio
```

Then restart Claude Code, or run `/reload-plugins`. Remove it with `claude plugin uninstall rede@famiglio`.

## Antigravity

```bash
agy plugin install https://github.com/famiglio/rede
```

Remove it with `agy plugin uninstall rede`.

## GitHub Copilot

Copilot reads `AGENTS.md` from the repository it works in, and does not load the plugin. Run the `adopt-famiglio` skill in that repository from an agent that loads the plugin: it writes the requirements of the chosen standards in `AGENTS.md`, so Copilot follows them too.

## Try a local copy

```bash
claude --plugin-dir .
```
