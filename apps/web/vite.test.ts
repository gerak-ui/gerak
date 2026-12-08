import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, createServer, resolveConfig } from 'vite';
import { expect, it } from 'vitest';
import { renderRobots, renderSeo, renderSitemap } from './seo';

const appRoot = fileURLToPath(new URL('.', import.meta.url));
const source = fileURLToPath(new URL('../../packages/gerak/src/', import.meta.url));

it.each(['../../vite.config.ts', './vite.config.ts'])(
  'serves app and package source with %s',
  async (file) => {
    const configFile = fileURLToPath(new URL(file, import.meta.url));
    const config = await resolveConfig({ configFile }, 'serve');
    expect(config.root + '/').toBe(appRoot);
    const resolve = config.createResolver();
    for (const [id, path] of Object.entries({
      gerak: 'index.ts',
      'gerak/react': 'react/index.ts',
      'gerak/sounds': 'sounds/index.ts',
      'gerak/element': 'element/index.ts',
      'gerak/icons/bell': 'icons/bell.ts',
    })) {
      expect(await resolve(id, undefined, true)).toBe(source + path);
    }
  },
);

it.each(['build', 'preview'] as const)('leaves package exports intact in %s', async (mode) => {
  const configFile = fileURLToPath(new URL('../../vite.config.ts', import.meta.url));
  const config = await resolveConfig(
    { configFile },
    mode === 'build' ? 'build' : 'serve',
    'production',
    'production',
    mode === 'preview',
  );
  expect(await config.createResolver()('gerak/react', undefined, true)).toBeUndefined();
});

it('uses the requested docs route rather than the dev fallback HTML path', async () => {
  const server = await createServer({
    configFile: fileURLToPath(new URL('./vite.config.ts', import.meta.url)),
    server: { middlewareMode: true, hmr: false, watch: null },
  });
  try {
    const entry = await readFile(join(appRoot, 'index.html'), 'utf8');
    const html = await server.transformIndexHtml('/index.html', entry, '/docs/?from=nav');
    expect(html).toContain('<title>Documentation | Gerak</title>');
    expect(html).toContain('rel="canonical" href="https://gerak.dendiaa.com/docs/"');
    expect(html).toContain('property="og:url" content="https://gerak.dendiaa.com/docs/"');
    expect(html).not.toContain('Icons in motion. | Gerak');
  } finally {
    await server.close();
  }
});

it('returns a quiet 404 for Chrome DevTools discovery rather than transforming it as HTML', async () => {
  const server = await createServer({
    configFile: fileURLToPath(new URL('./vite.config.ts', import.meta.url)),
    server: { host: '127.0.0.1', port: 0, hmr: false, watch: null },
  });
  try {
    await server.listen();
    const address = server.httpServer?.address();
    if (!address || typeof address === 'string') throw new Error('No TCP server address');
    const response = await fetch(
      `http://127.0.0.1:${address.port}/.well-known/appspecific/com.chrome.devtools.json`,
      { headers: { accept: '*/*' } },
    );
    expect(response.status).toBe(404);
    expect(await response.text()).toBe('');
  } finally {
    await server.close();
  }
});

it('ships an agent index that matches the free icon manifests and search keywords', () => {
  const script = fileURLToPath(new URL('../../scripts/build-llms.ts', import.meta.url));
  expect(execFileSync(process.execPath, [script, '--check'], { encoding: 'utf8' })).toContain(
    'Agent index is in sync',
  );
});

it('emits static homepage, library, docs and legal entries with root-relative assets', async () => {
  // macOS /var is a symlink; Vite resolves input files to their real paths.
  const root = await realpath(await mkdtemp(join(tmpdir(), 'gerak-static-docs-')));
  const legal = [
    ['privacy', 'Privacy'],
    ['terms', 'Terms'],
    ['license', 'License'],
  ];
  try {
    await writeFile(
      join(root, 'index.html'),
      '<!--seo:start--><!--seo:end--><script type="module" src="/index.js"></script>',
    );
    await mkdir(join(root, 'library'));
    await writeFile(
      join(root, 'library/index.html'),
      '<!--seo:start--><!--seo:end--><script type="module" src="/index.js"></script>',
    );
    for (const [path] of legal) {
      await mkdir(join(root, path));
      await writeFile(
        join(root, path, 'index.html'),
        '<!--seo:start--><!--seo:end--><script type="module" src="/index.js"></script>',
      );
    }
    await writeFile(join(root, 'index.js'), 'document.body.textContent = "fixture"');
    const configFile = fileURLToPath(new URL('./vite.config.ts', import.meta.url));
    const config = await resolveConfig({ configFile }, 'build');
    const plugin = config.plugins.find(({ name }) => name === 'gerak-static-docs');
    expect(plugin).toBeDefined();
    const input = config.build.rollupOptions.input as string[];
    expect(input).toEqual([
      join(appRoot, 'index.html'),
      join(appRoot, 'library/index.html'),
      ...legal.map(([path]) => join(appRoot, path, 'index.html')),
    ]);
    await build({
      configFile: false,
      root,
      plugins: [plugin],
      logLevel: 'silent',
      build: {
        rollupOptions: { input: input.map((file) => join(root, file.slice(appRoot.length))) },
      },
    });
    const html = await readFile(join(root, 'dist/index.html'), 'utf8');
    expect(await readFile(join(root, 'dist/docs/index.html'), 'utf8')).toBe(
      renderSeo(html, '/docs/'),
    );
    expect(html).toMatch(/src="\/assets\//);
    const library = await readFile(join(root, 'dist/library/index.html'), 'utf8');
    expect(library).toContain('<title>Icon library | Gerak</title>');
    expect(library).toContain('property="og:url" content="https://gerak.dendiaa.com/library/"');
    expect(await readFile(join(root, 'dist/sitemap.xml'), 'utf8')).toBe(renderSitemap());
    expect(await readFile(join(root, 'dist/robots.txt'), 'utf8')).toBe(renderRobots());
    expect(library).toMatch(/src="\/assets\//);
    for (const [path, title] of legal) {
      const page = await readFile(join(root, 'dist', path, 'index.html'), 'utf8');
      expect(page).toContain(`<title>${title} | Gerak</title>`);
      expect(page).toMatch(/src="\/assets\//);
    }
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
