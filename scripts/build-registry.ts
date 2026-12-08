import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const source = new URL('../packages/gerak/src/', import.meta.url);
const output = new URL('../apps/web/public/r/', import.meta.url);
mkdirSync(output, { recursive: true });
const read = (path: string) => readFileSync(new URL(path, source), 'utf8');
const collect = (path: string, content: string) => ({
  path: `registry/${path}`,
  content,
  type: 'registry:component',
  target: `components/icons/${path}`,
});
const shared = [
  'ReactIcon.tsx',
  'config.ts',
  'icon.ts',
  'motion.ts',
  'runtime.ts',
  'audio.ts',
  'synth.ts',
].map((file) => collect(`gerak/${file}`, read(file)));
for (const file of readdirSync(new URL('icons/', source))
  .filter((name) => name.endsWith('.ts'))
  .sort()) {
  const name = file.slice(0, -3);
  const component = name.replace(/(^|-)([a-z0-9])/g, (_, _separator, letter) =>
    letter.toUpperCase(),
  );
  const title = name[0].toUpperCase() + name.slice(1).replaceAll('-', ' ');
  const entry = `"use client";\n\nimport { reactIcon } from "./gerak/ReactIcon";\nimport icon from "./gerak/${file}";\n\nexport const ${component} = reactIcon(icon);\nexport { ${component} as ${component}Icon };\n`;
  const item = {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name,
    title: `${title} icon`,
    type: 'registry:component',
    description: `Original animated ${name} icon with optional sound.`,
    files: [
      collect(`${name}.tsx`, entry),
      collect(`gerak/${file}`, read(`icons/${file}`).replaceAll(/(\bfrom ['"])\.\.\//g, '$1./')),
      ...shared,
    ],
  };
  writeFileSync(new URL(`${name}.json`, output), JSON.stringify(item, null, 2) + '\n');
}
console.log('Built shadcn icon registry');
