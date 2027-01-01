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
  // Tests run at both sizes, unless they are in one of these folders:
  // - run-once: the screen size makes no difference, so desktop runs them.
  // - desktop and phone: what they check only exists at that size.
  projects: [
    {
      name: "desktop",
      use: devices["Desktop Chrome"],
      testIgnore: "**/tests/phone/**",
    },
    {
      name: "phone",
      use: devices["Pixel 7"],
      testIgnore: ["**/tests/run-once/**", "**/tests/desktop/**"],
    },
  ],
  webServer: {
    // Cloudflare's local server, because Astro's doesn't apply public/_headers.
    command: `pnpm build && pnpm exec wrangler dev --port ${port}`,
    url,
  },
});
