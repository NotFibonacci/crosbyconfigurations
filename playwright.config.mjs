import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  retries: process.env.CI ? 1 : 0,
  // GitHub's runners draw the 3D in software, so give each test more time there
  timeout: process.env.CI ? 120000 : 30000,
  expect: { timeout: process.env.CI ? 15000 : 5000 },
  use: { baseURL: 'http://localhost:4173' },
  webServer: {
    command: 'npx serve -l 4173 .',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['iPhone 13'], browserName: 'chromium' } },
  ],
});
