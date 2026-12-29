import { defineConfig, devices } from '@playwright/test';

const hostname = '127.0.0.1';
const port = 3217;
const baseURL = `http://${hostname}:${port}`;

/** `pnpm build:production` 결과를 띄워 검사한다. */
export default defineConfig({
  testDir: './tests/browser',
  fullyParallel: Boolean(process.env.CI),
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 1,
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `pnpm start --hostname ${hostname} --port ${port}`,
    url: `${baseURL}/ko`,
    reuseExistingServer: false,
    env: {
      VERCEL_ENV: 'production',
      VERCEL: '1',
      NEXT_PUBLIC_GA_MEASUREMENT_ID: 'G-TEST123',
      NODE_OPTIONS: '--import ./tests/browser/support/mock-invite-api.ts',
    },
  },
});
