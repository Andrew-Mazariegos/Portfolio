import { expect, test } from "@playwright/test";

test("preloads the font that the headings use", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));

  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  const preloaded = await page
    .locator('link[rel="preload"][as="font"]')
    .evaluate((link: HTMLLinkElement) => link.href);
  // A preload that doesn't match the styles downloads the font a second time.
  expect(requests.filter((url) => url.includes("barlow-condensed"))).toEqual([
    preloaded,
  ]);
});
