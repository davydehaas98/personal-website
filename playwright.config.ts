import { defineConfig } from '@playwright/test'

// The tests run against the built site, in the browser that is already installed (Edge here, Chrome on GitHub's
// runners), so nothing has to be downloaded.
export default defineConfig({
  testDir: 'e2e',
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  webServer: {
    command: 'pnpm preview --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
  },
  use: { baseURL: 'http://localhost:4173', channel: process.env.CI ? 'chrome' : 'msedge' },
})
