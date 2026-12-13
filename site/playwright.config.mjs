import { defineConfig } from '@playwright/test';

// The suite runs against the local build by default (CI's build job), and against a deployed site
// when BASE_URL names it (pages.yml's Verify production job, against the commit Pages serves).
// Every navigation in tests/ is relative ('./#/...'), so it resolves under a sub-path too.
const base = process.env.BASE_URL;

export default defineConfig({
  testDir: 'tests',
  timeout: 30000,
  reporter: [['list']],
  use: { baseURL: base || 'http://127.0.0.1:4791/', browserName: 'chromium' },
  webServer: base ? undefined : {
    command: 'python3 -m http.server 4791 --bind 127.0.0.1 --directory dist',
    url: 'http://127.0.0.1:4791/index.html',
    reuseExistingServer: false,
  },
});
