// Playwright runs every test twice: on a desktop browser and on a phone-sized viewport.
import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env.PORT) || 4173;

export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  expect: { timeout: 15_000 },
  fullyParallel: true,
  // each test opens a fresh browser that renders hundreds of SVG stickers; more than a few at once just fight over the CPU
  workers: process.env.CI ? 2 : 3,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://127.0.0.1:${port}/`,
    // a trace snapshots the whole DOM on every step, which is slow with this many inline SVGs, so only record one when a test is retried
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    // the service worker would cache files between steps of a test and make network checks unreliable; tests/pwa.spec.js turns it on
    serviceWorkers: 'block',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1400, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'node tests/serve.js',
    url: `http://127.0.0.1:${port}/`,
    reuseExistingServer: !process.env.CI,
    env: { PORT: String(port) },
  },
});
