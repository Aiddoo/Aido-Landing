import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    projects: [
      {
        extends: true,
        test: { name: 'unit', include: ['src/**/*.test.{ts,tsx}', 'tests/assets/*.test.ts'] },
      },
      // `pnpm build` 결과(.next)를 읽는다.
      { extends: true, test: { name: 'build', include: ['tests/build/*.test.ts'] } },
    ],
  },
});
