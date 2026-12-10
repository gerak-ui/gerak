import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    exclude: ['**/node_modules/**', '**/dist/**', '**/registry-worker/**'],
  },
  resolve: {
    alias: [
      {
        find: /^@\//,
        replacement: `${fileURLToPath(new URL('./apps/web/src/', import.meta.url))}`,
      },
      {
        find: /^gerak-ui$/,
        replacement: fileURLToPath(new URL('./packages/gerak/src/index.ts', import.meta.url)),
      },
      {
        find: /^gerak-ui\/(react|sounds)$/,
        replacement: fileURLToPath(new URL('./packages/gerak/src/$1/index.ts', import.meta.url)),
      },
    ],
  },
});
