import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['{apps,packages,scripts}/**/*.test.{ts,tsx}', '*/icons/**/*.test.ts', '*/*.test.ts'],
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
