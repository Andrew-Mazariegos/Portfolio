import { defineConfig, devices } from "@playwright/test";

// Well away from 4321, because `pnpm dev` moves to the next port if that's busy.
const port = 4400;
const url = `http://localhost:${port}`;

export default defineConfig({
  testDir: "./tests",
  outputDir: "./node_modules/.playwright",
  reporter: "list",
  // Uses the installed Chrome instead of downloading a browser.
  use: { baseURL: url, channel: "chrome" },
  projects: [
    { name: "desktop", use: devices["Desktop Chrome"] },
    { name: "phone", use: devices["Pixel 7"] },
  ],
  webServer: {
    // Cloudflare's local server, because Astro's doesn't apply public/_headers.
    command: `pnpm build && pnpm exec wrangler dev --port ${port}`,
    url,
  },
});
