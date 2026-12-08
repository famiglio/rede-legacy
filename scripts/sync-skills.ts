/**
 * @file Copies the requirements of each standard into the SKILL.md of the
 * skills written from it, between `<!-- requirements:start <id> -->` and
 * `<!-- requirements:end -->`, so a skill installed without standards/ still
 * has them.
 *
 * With `--check`, it changes nothing, and fails when a block differs from its
 * standard.
 */

import { existsSync, globSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const check = process.argv.includes('--check');
const block =
  /\n?<!-- requirements:start [a-z0-9-]+ -->\n[\s\S]*?<!-- requirements:end -->\n/;
const errors: string[] = [];
const expected = new Map<string, string>();

for (const file of globSync('standards/*.md')) {
  const text = readFileSync(file, 'utf8');
  const frontmatter = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? '';
  if (!/^prefix: /m.test(frontmatter)) continue;
  const id = path.basename(file, '.md');
  const title = /^title: (.+)$/m.exec(frontmatter)?.[1] ?? id;
  // Links are relative to standards/, so the copy keeps only their text.
  const section =
    /\n## Requirements\n([\s\S]*?)(?=\n## |$)/.exec(text)?.[1] ?? '';
  const requirements = section
    .match(/^- \*\*[A-Z]{2,4}-\d+\*\* \((?!removed\)).+$/gm)
    ?.join('\n')
    .replaceAll(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const skills = (/^skills: \[([^\]]*)\]/m.exec(frontmatter)?.[1] ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  for (const skill of skills) {
    expected.set(
      skill,
      [
        `<!-- requirements:start ${id} -->`,
        '',
        '## Requirements',
        '',
        `Follow these requirements of the ${title} standard (\`standards/${id}.md\`). Cite their IDs in reviews and commit messages.`,
        '',
        requirements ?? '',
        '',
        '<!-- requirements:end -->',
        '',
      ].join('\n'),
    );
  }
}

for (const file of globSync('skills/*/SKILL.md')) {
  const name = path.basename(path.dirname(file));
  const text = readFileSync(file, 'utf8');
  const wanted = expected.get(name);
  let updated = text.replace(block, '');
  if (wanted) {
    // Put the block before the first section, after the opening sentence.
    const first = updated.search(/^## /m);
    updated =
      first === -1
        ? `${updated.trimEnd()}\n\n${wanted}`
        : `${updated.slice(0, first)}${wanted}\n${updated.slice(first)}`;
  }
  if (updated === text) continue;
  const relative = file.replaceAll('\\', '/');
  if (check) {
    errors.push(
      `${relative}: the requirements differ from its standard. Run "pnpm sync:skills:fix".`,
    );
  } else {
    writeFileSync(file, updated);
    console.log(`Updated ${relative}.`);
  }
}

for (const skill of expected.keys()) {
  if (!existsSync(`skills/${skill}/SKILL.md`)) {
    errors.push(`skills/${skill}/SKILL.md: the skill does not exist.`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else if (check) {
  const count = expected.size;
  console.log(
    `Checked the requirements of ${count} skill${count === 1 ? '' : 's'}.`,
  );
}
