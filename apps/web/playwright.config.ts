import { defineConfig, devices } from "@playwright/test";

const localUrl = "http://localhost:4321";
// Set PREVIEW_URL to test a deployed preview instead of a local build.
const previewUrl = process.env["PREVIEW_URL"];
const isCI = Boolean(process.env["CI"]);

export default defineConfig({
  testDir: "./tests",
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: previewUrl ?? localUrl,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: devices["Desktop Chrome"] },
    { name: "phone", use: devices["Pixel 7"] },
  ],
  ...(previewUrl
    ? {}
    : {
        webServer: {
          command: "pnpm build && pnpm preview --ignore-lock",
          url: localUrl,
          reuseExistingServer: !isCI,
        },
      }),
});
