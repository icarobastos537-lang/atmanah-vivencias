import {defineConfig, devices} from '@playwright/test';

const baseURL = 'http://127.0.0.1:3000';

export default defineConfig({
  testDir: './tests',
  use: {baseURL},
  projects: [
    {name: 'desktop', use: {...devices['Desktop Chrome'], viewport: {width: 1440, height: 900}}},
    {name: 'mobile', use: {...devices['Pixel 7'], defaultBrowserType: 'chromium'}},
  ],
  webServer: {
    command: 'npm run preview -- --strictPort',
    url: baseURL,
    reuseExistingServer: false,
  },
});
