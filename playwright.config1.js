// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  retries: 1,
  workers: 4,
  timeout: 30 * 1000,
  expect: {
    timeout: 40 * 1000
  },
  reporter: 'html',
  projects: [
    {
      name: 'firefox',
      use: {
        browserName: 'firefox',
        headless: false,
        screenshot: 'on',
        trace: 'on',
        //viewport:{width:720,height:720},
      }
    },
      {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        trace: 'on',
        ...devices['pixel 5'],
        ignoreHTTPSErrors: true,
        permissions: ['geolocation'],
        video: 'retain-on-failure',

      }
    }
  ]


});
