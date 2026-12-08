---
name: create-standard
description: Write and review a Famiglio standard - the page that records one convention for people, with a decision, its reasons, numbered requirements such as GC-1, how to adopt it, examples, and exceptions - and keep the skills written from it in step. Use when creating or changing a file in standards/, or when a skill needs a convention that no standard records.
license: MIT
metadata:
  author: famiglio
  category: workflow
---

# Create Standard

Write a standard that records what Famiglio chose, why, and the requirements that a review checks, so the skills can be written from it.

## Prerequisites

- Read `standards/README.md` and check that no standard covers the topic. Extend that standard instead of writing a second one.

## Procedure

1. **Copy [the standard template](assets/standard.template.md)** to `standards/<topic>.md`. Name it after the topic, with nouns in kebab-case, such as `git-commits.md`, never after a task.

2. **Fill in the frontmatter:**
   - `id`: the file name, without `.md`.
   - `title`: the topic in sentence case, the same as the `# ` title.
   - `summary`: the convention in one quoted sentence. Repeat it word for word in the `> ` line under the title.
   - `prefix`: two to four capital letters that no other standard uses, such as `GC` for git-commits.
   - `labels`: one or more labels from `.config/standards/labels.txt`. Add a label there first if none fits.
   - `skills`: the skills that apply the standard, or `[]`. Each of them names the standard in `metadata.standard`.
   - `status`: `draft` while it is discussed, `adopted` when projects must follow it, `deprecated` when another standard replaces it.

3. **Keep the sections in this order:** Decision, Why, Requirements, Adopt it, Examples, Exceptions, Related. Write "None" in a section that has nothing.

4. **Write each requirement on one line:** `- **GC-1** (must) <one sentence>`, with `must`, `should`, or `must not`. A review must be able to check it. Number them from 1, in order.

5. **Never renumber or reuse an ID.** Skills, reviews, and issues cite them. To drop a requirement, keep its line, and replace the level with `removed`.

6. **Leave the steps to the skills.** "Adopt it" names the skills that do the work. Commands, prerequisites, verification, and troubleshooting belong in the skills.

7. **Include the example instead of linking to it.** Link only to other standards (`./<name>.md`), to skills (`../skills/<name>/SKILL.md`), and to ADRs.

8. **List it in `standards/README.md`,** under the right section, with its summary.

9. **Copy the requirements into its skills** with `pnpm sync:skills:fix`, so a skill installed without `standards/` still has them.

## Verification

```bash
pnpm lint:standards
```

It fails when the frontmatter, the summary line, the prefix, the IDs, the sections, the skills, the links, or the index entry do not match.
