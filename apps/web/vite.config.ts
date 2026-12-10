import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { renderRobots, renderSeo, renderSitemap } from './seo';

const root = fileURLToPath(new URL('.', import.meta.url));
const gerakSource = resolve(root, '../../packages/gerak/src');
const fonts = resolve(dirname(fileURLToPath(import.meta.resolve('geist/font/sans'))), 'fonts');

export default defineConfig(({ command, isPreview }) => ({
  root,
  plugins: [
    tailwindcss(),
    {
      name: 'gerak-static-docs',
      configureServer(server) {
        server.middlewares.use((request, response, next) => {
          // Don't let Vite's SPA fallback turn missing static probes or audio
          // files into HTML that the SEO transformer mistakes for a page.
          const pathname = request.url?.split('?', 1)[0];
          if (
            pathname === '/.well-known/appspecific/com.chrome.devtools.json' ||
            (pathname?.startsWith('/sounds/') &&
              !existsSync(resolve(root, 'public', pathname.slice(1))))
          ) {
            response.statusCode = 404;
            response.end();
            return;
          }
          next();
        });
      },
      transformIndexHtml: {
        order: 'pre',
        handler: (html, context) => renderSeo(html, context.originalUrl ?? context.path),
      },
      async writeBundle({ dir }) {
        const output = resolve(dir ?? resolve(root, 'dist'));
        const docs = resolve(output, 'docs');
        await mkdir(docs, { recursive: true });
        const html = await readFile(resolve(output, 'index.html'), 'utf8');
        await writeFile(resolve(docs, 'index.html'), renderSeo(html, '/docs/'));
        await writeFile(resolve(output, 'sitemap.xml'), renderSitemap());
        await writeFile(resolve(output, 'robots.txt'), renderRobots());
      },
    },
  ],
  resolve: {
    alias: [
      { find: '@gerak-fonts', replacement: fonts },
      { find: /^@\//, replacement: `${resolve(root, 'src')}/` },
      ...(command === 'serve' && !isPreview
        ? [
            { find: /^gerak-ui\/(icons|sounds)\/([^/]+)$/, replacement: `${gerakSource}/$1/$2.ts` },
            {
              find: /^gerak-ui\/(react|sounds|element)$/,
              replacement: `${gerakSource}/$1/index.ts`,
            },
            { find: /^gerak-ui$/, replacement: resolve(gerakSource, 'index.ts') },
          ]
        : []),
    ],
  },
  build: {
    rollupOptions: {
      input: [
        resolve(root, 'index.html'),
        ...['library', 'privacy', 'terms', 'license'].map((page) =>
          resolve(root, page, 'index.html'),
        ),
      ],
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) {
            return 'react';
          }
          if (id.includes('node_modules/@base-ui/')) {
            return 'base-ui';
          }
          return undefined;
        },
      },
      onwarn(warning, warn) {
        if (
          warning.code === 'MODULE_LEVEL_DIRECTIVE' &&
          /\/(gerak\/dist\/react|@base-ui\/(?:react|utils))\//.test(warning.id ?? '') &&
          warning.message.includes('"use client"')
        )
          return;
        warn(warning);
      },
    },
  },
}));
