# Getting started

Install rede, and let an agent do a first job with it.

## What rede gives you

| Part                                   | For    | What it is                                                                    |
| -------------------------------------- | ------ | ----------------------------------------------------------------------------- |
| [Skills](../../skills/)                | Agents | The steps of one task, such as configuring ESLint or writing a commit message |
| [Rules](../../rules/)                  | Agents | The policies that an agent follows while it works, such as atomic commits     |
| [Standards](../../standards/README.md) | People | The same topics as the skills, with the correct way and the bad way           |
| [Prompts](../../prompts/README.md)     | People | Ready requests that start a job of one or more skills                         |

You start the jobs with the prompts. You read the standards to know what the agent does, and to review its work.

## Install rede

Follow the [installation](../installation.md) for your agent. In Claude Code:

```text
/plugin marketplace add famiglio/rede
/plugin install rede@famiglio
```

## Run a first prompt

1. Open the agent in the repository that you want to change.
2. Run a prompt. In Claude Code, each prompt is a command with its values:

   ```text
   /rede:fix-failing-checks
   ```

   In other agents, copy the text of the prompt from [`prompts/`](../../prompts/README.md), and replace each `<placeholder>` with a value.

3. Answer the questions of the agent. A prompt makes the agent ask for the values that you leave out, and show you its plan or its findings before it changes files.
4. Review the result. Each guide says how to check it.

The agent never merges a pull request: a person reviews and merges it.

## Give values to a prompt

Write the values after the command, in the order of its hint. Put a value with spaces in quotes:

```text
/rede:start-node-project my-lib "parse dates" library yes
```

Leave a value out, and the agent asks for it.

## Next steps

Choose a topic in the [guides](./README.md), such as setup for a new project, or security for an audit.
