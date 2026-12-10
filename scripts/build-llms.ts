import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = new URL('../', import.meta.url);
const { outputFiles } = await build({
  absWorkingDir: fileURLToPath(root),
  stdin: {
    contents:
      'export { icons } from "./packages/gerak/src/icons"; export { keywords } from "./apps/web/src/data/keywords";',
    resolveDir: fileURLToPath(root),
    loader: 'ts',
  },
  bundle: true,
  platform: 'node',
  format: 'esm',
  write: false,
});
const { icons, keywords } = (await import(
  'data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64')
)) as {
  icons: Record<string, { name: string; description: string; states: readonly string[] }>;
  keywords: Record<string, readonly string[]>;
};
const index = Object.entries(icons)
  .map(([id, icon]) => {
    if (!keywords[id]?.length) throw new Error(`Add search keywords for ${id}`);
    const component = id
      .split('-')
      .map((word) => word[0].toUpperCase() + word.slice(1))
      .join('');
    return `### ${icon.name} (\`${id}\`)

- Description: ${icon.description}
- States: ${icon.states.join(', ')}
- Keywords: ${keywords[id].join(', ')}
- Manifest: default import from \`gerak-ui/icons/${id}\`
- Components: \`${component}\` and \`${component}Icon\` from \`gerak-ui/react\`, \`gerak-ui/vue\`, or \`gerak-ui/svelte\`
- Vanilla: \`<gerak-icon name="${id}"></gerak-icon>\`
- shadcn: https://gerak.dev/r/${id}.json`;
  })
  .join('\n\n');
const content = `# Gerak

> Original 24×24 SVG icons that move on click with Web Animations. Each has three styles and an optional sound cue.

- [Icon library](https://gerak.dev/library/): Find an icon by name, state, or action, then copy the code.
- [Documentation](https://gerak.dev/docs/): Ring your first bell, tune sound and styles, or install via the registry.

## Install

\`\`\`sh
bun add gerak-ui
npm i gerak-ui
pnpm add gerak-ui
npx shadcn add https://gerak.dev/r/bell.json
\`\`\`

## Usage

- React: \`import { Bell, GerakProvider } from "gerak-ui/react"\`; render \`<GerakProvider><Bell /></GerakProvider>\`.
- Vue: \`import { Bell, GerakProvider } from "gerak-ui/vue"\`; render \`<GerakProvider><Bell /></GerakProvider>\` in a template.
- Svelte: \`import { Bell, GerakProvider } from "gerak-ui/svelte"\`; render \`<GerakProvider><Bell /></GerakProvider>\` in a Svelte component.
- Vanilla: \`import { defineGerakElement, gerak } from "gerak-ui/element"\`; call \`defineGerakElement()\` and add \`<gerak-icon name="bell"></gerak-icon>\`. Use a bundler or import map for bare imports.
- shadcn: Run the registry install command for the desired icon and import the copied component from \`components/icons/\`.

## Options

- Sound is off by default in the SDK. Opt in with \`<GerakProvider sound volume={0.45}>\`, the icon's own options, or \`gerak.set({ sound: true, volume: 0.45 })\` for Vanilla. Call \`registerAllSounds()\` from \`gerak-ui/sounds\` for the bundled recordings.
- Set \`--gerak-primary\` (defaults to \`#00B2FF\`) and \`--gerak-accent\` (optional, defaults to a tint of the primary color). Use \`variant="duotone"\`, \`"outline"\`, or \`"solid"\`, with \`size\` and \`state\` as needed.
- For keyboard-friendly controls, use \`trigger="manual"\` and call the icon handle's \`play()\` from a button. Reduced motion skips animation without hiding explicit states.

## Free icons

${index}
`;

const output = new URL('apps/web/public/llms.txt', root);
if (process.argv.includes('--check')) {
  if (readFileSync(output, 'utf8') !== content)
    throw new Error('Agent index is stale. Run npm run build:llms.');
  console.log('Agent index is in sync');
} else {
  writeFileSync(output, content);
  console.log(`Built agent index for ${Object.keys(icons).length} icons`);
}
