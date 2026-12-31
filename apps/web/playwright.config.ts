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
    {
      name: "phone",
      use: devices["Pixel 7"],
      // These check the same thing at any screen size, or set their own.
      testIgnore: [
        "link-preview.spec.ts",
        "look.spec.ts",
        "menu.spec.ts",
        "security.spec.ts",
        "sitemap.spec.ts",
        "theme.spec.ts",
      ],
    },
  ],
  webServer: {
    // Cloudflare's local server, because Astro's doesn't apply public/_headers.
    command: `pnpm build && pnpm exec wrangler dev --port ${port}`,
    url,
  },
});
