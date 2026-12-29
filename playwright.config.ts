import { defineConfig, devices } from '@playwright/test';

const PORT = 3217;

/** `pnpm build:production` 결과를 띄워 검사한다. */
export default defineConfig({
  testDir: './tests/browser',
  fullyParallel: Boolean(process.env.CI),
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  // 로컬에서는 모든 시나리오가 Chromium 한 인스턴스를 재사용한다.
  workers: process.env.CI ? 2 : 1,
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `pnpm start --port ${PORT}`,
    url: `http://localhost:${PORT}/ko`,
    reuseExistingServer: false,
    env: {
      VERCEL_ENV: 'production',
      VERCEL: '1',
      NEXT_PUBLIC_GA_MEASUREMENT_ID: 'G-TEST123',
      NODE_OPTIONS: '--import ./tests/browser/support/mock-invite-api.ts',
    },
  },
});
