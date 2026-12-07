# Documentation

Write the docs of a project, record its decisions, and document its source files. The agent describes only what the code does now, and asks you for what the code does not show.

## Document a project

Use [`document-project`](../../prompts/documentation/document-project.md) when a new contributor cannot learn the project from its docs.

```text
/rede:document-project
```

The agent reads the code, the scripts, and the existing docs, and lists what is missing. It writes `docs/` with an index, the architecture, installation, and releasing, and keeps each fact in one place. It records the decisions that are hard to reverse, and asks you for their reasons. Then it links the docs from `AGENTS.md`.

Check it: read the list of what the agent could not verify, and follow the installation steps in a fresh clone.

Read more: [project docs](../../standards/write-docs.md), [decision records](../../standards/write-adr.md), [AGENTS.md](../../standards/create-agents-md.md).

## Record a decision

Use [`record-decision`](../../prompts/documentation/record-decision.md) for a choice that is hard to reverse, such as a framework or a database.

```text
/rede:record-decision "use PostgreSQL" "we need transactions" "PostgreSQL, SQLite" "PostgreSQL"
```

The values are the choice, the problem that forced it, the options, and the chosen option. If you did not choose yet, the agent compares the options in a table and waits for your choice. It writes the record in `docs/adr/`, adds it to the index, and marks any record that it replaces.

Check it: the record says why the other options lost, and the index links it.

Read more: [decision records](../../standards/write-adr.md).

## Document source files

Use [`document-source-files`](../../prompts/documentation/document-source-files.md) for a TypeScript package whose files and exports have no comments.

```text
/rede:document-source-files src
```

The value is the path. The agent adds a header to each file, with its role, its side effects, and the environment variables that it reads, and JSDoc to each public export. It does not change the code: when a name or a behavior is hard to explain, it tells you.

Check it: the checks pass, and read the list of exports that need a better name.

Read more: [file headers](../../standards/writing-file-headers.md), [JSDoc](../../standards/write-jsdoc.md).
