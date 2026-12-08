import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: [
      {
        find: /^@\//,
        replacement: `${fileURLToPath(new URL('./apps/web/src/', import.meta.url))}`,
      },
      {
        find: /^gerak$/,
        replacement: fileURLToPath(new URL('./packages/gerak/src/index.ts', import.meta.url)),
      },
      {
        find: /^gerak\/(react|sounds)$/,
        replacement: fileURLToPath(new URL('./packages/gerak/src/$1/index.ts', import.meta.url)),
      },
    ],
  },
});
