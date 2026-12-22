// @ts-check
import { defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout: 40 * 1000,
  expect: {
    //Untuk part timeout yang digunakan untuk mem-validasi
    timeout: 5000
  },

  use: {
    //Browser yang digunakan untuk automation
    browserName: 'chromium',

    //Untuk running test tanpa menampilkan browser (headless), kasih value true
    headless: false,

    //Untuk kebutuhan report
    reporter: 'html',

    trace: 'on-first-retry',
  }
});

