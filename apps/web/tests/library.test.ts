import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { transformSync } from 'esbuild';
import { compile } from 'svelte/compiler';
import { staticSvg } from 'gerak-ui';
import * as reactIcons from 'gerak-ui/react';
import { categoryTotals, example, nextPose, searchIcons } from '../src/data/library';

const snippetOptions = {
  name: 'send',
  state: 'sending',
  size: 48,
  variant: 'outline',
  primaryColor: '#123456',
  accentColor: '#abcdef',
} as const;

it('keeps formatted framework examples valid with the selected settings', () => {
  const react = example('React', snippetOptions);
  const compiled = transformSync(react, { loader: 'tsx', jsx: 'automatic' }).code;
  expect(compiled).toContain('state: "sending"');
  expect(compiled).toContain('size: 48');
  expect(compiled).toContain('primaryColor: "#123456"');
  expect(compiled).toContain('accentColor: "#abcdef"');
  expect(compiled).toContain('variant: "outline"');
  expect(() => compile(example('Svelte', snippetOptions), { generate: false })).not.toThrow();
  for (const format of ['React', 'Vue', 'Svelte', 'Vanilla', 'shadcn'] as const)
    expect(
      Math.max(
        ...example(format, snippetOptions)
          .split('\n')
          .map((line) => line.length),
      ),
    ).toBeLessThanOrEqual(48);
});

it.each([
  ['external-link', 'ExternalLink'],
  ['arrow-right', 'ArrowRight'],
  ['more-vertical', 'MoreVertical'],
  ['more-horizontal', 'MoreHorizontal'],
] as const)('uses the %s component export in examples', (name, component) => {
  for (const format of ['React', 'Vue', 'Svelte'] as const) {
    expect(example(format, { ...snippetOptions, name })).toContain(`import { ${component} }`);
  }
});

it('ships valid shadcn components that match the React exports', () => {
  const directory = new URL('../public/r/', import.meta.url);
  const files = readdirSync(directory).filter((file) => file.endsWith('.json'));
  expect(files.length).toBeGreaterThan(0);
  for (const file of files) {
    const name = file.slice(0, -5);
    const component = name
      .split('-')
      .map((segment) => segment[0].toUpperCase() + segment.slice(1))
      .join('');
    const registry = JSON.parse(readFileSync(new URL(file, directory), 'utf8'));
    const entry = registry.files.find(
      ({ path }: { path: string }) => path === `registry/${name}.tsx`,
    );
    expect(entry?.content, file).toContain(`export const ${component} = reactIcon(icon);`);
    expect(() => transformSync(entry.content, { loader: 'tsx' }), file).not.toThrow();
    expect(reactIcons, file).toHaveProperty(component);
  }
});

it('indents SVG nesting without changing the exported artwork', () => {
  const svg = example('SVG', snippetOptions);
  expect(svg).toContain('\n  <g');
  expect(svg.replace(/>\s+</g, '><')).toBe(staticSvg(snippetOptions));
});

it('omits an unset accent without emitting undefined into any framework', () => {
  for (const format of ['React', 'Vue', 'Svelte', 'Vanilla'] as const)
    expect(example(format, { ...snippetOptions, accentColor: undefined })).not.toContain(
      'undefined',
    );
});

it('keeps catalog category totals when a search returns no matches', () => {
  expect(searchIcons('dsjiao')).toEqual([]);
  expect(Object.fromEntries(categoryTotals)).toEqual({
    All: 129,
    Communication: 19,
    'Files & saving': 16,
    Interface: 84,
    'Media & Audio': 10,
  });
});

it('finds Volume by mute and toggles its persistent pose', () => {
  expect(searchIcons('mute')).toEqual(['volume']);
  expect(nextPose('volume', 'off')).toBe('on');
  expect(nextPose('volume', 'on')).toBe('off');
});

it.each([
  ['chain', 'link', 'connect'],
  ['forward', 'share', 'share'],
  ['sheet', 'file', 'pat'],
  ['approve', 'thumbs-up', 'approve'],
  ['pushpin', 'pin', 'plant'],
] as const)('includes %s in the Library', (query, name, pose) => {
  expect(searchIcons(query)).toContain(name);
  expect(nextPose(name)).toBe(pose);
});

it("finds the new icons by action and cycles Heart's like state", () => {
  expect(searchIcons('clipboard')).toEqual(['copy']);
  expect(searchIcons('reaction')).toEqual(['heart', 'thumbs-up']);
  expect(nextPose('heart')).toBe('liked');
  expect(nextPose('heart', 'liked')).toBe('unliked');
});

it.each([
  ['recycle bin', 'trash', 'drop'],
  ['password', 'lock', 'latch'],
  ['query', 'search', 'scan'],
  ['rating', 'star', 'shine'],
  ['inbox', 'mail', 'seal'],
  ['preferences', 'gear', 'turn'],
  ['birthday', 'gift', 'unwrap'],
  ['sync', 'refresh', 'turn'],
] as const)('finds %s and plays its momentary preview', (query, name, pose) => {
  expect(searchIcons(query)).toEqual([name]);
  expect(nextPose(name)).toBe(pose);
});
