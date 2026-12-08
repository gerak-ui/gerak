import { cpSync, readdirSync } from 'node:fs';
import { buildSync } from 'esbuild';
import { defineConfig } from 'tsup';

const entries = ['index', 'react/index', 'element/index', 'vue/index', 'svelte/index'];
for (const folder of ['icons', 'sounds']) {
  entries.push(
    ...readdirSync(`src/${folder}`)
      .filter((name) => name.endsWith('.ts'))
      .map((name) => `${folder}/${name.slice(0, -3)}`),
  );
}
const worker = buildSync({
  entryPoints: ['src/synth.worker.ts'],
  bundle: true,
  minify: true,
  write: false,
  platform: 'browser',
}).outputFiles[0].text;

export default defineConfig({
  entry: Object.fromEntries(entries.map((entry) => [entry, `src/${entry}.ts`])),
  format: ['esm', 'cjs'],
  dts: true,
  splitting: true,
  clean: true,
  target: 'es2022',
  external: ['react', 'react/jsx-runtime', 'vue', 'svelte'],
  define: { __GERAK_WORKER_SOURCE__: JSON.stringify(worker) },
  onSuccess: async () => {
    cpSync('svelte-components', 'dist/svelte-components', { recursive: true });
  },
});
