// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  retries: 0,

  
  timeout:30*1000,
  expect:{
    timeout: 40*1000
  },
  reporter: 'html',
  
  use: {

       browserName : 'chromium',
       headless : false,
       screenshot: 'on',
       trace: 'on',
  },


});
