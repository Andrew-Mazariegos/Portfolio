import { expect, test } from "@playwright/test";

test("downloads each expressive font once", async ({ page }) => {
  const fonts: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("barlow")) fonts.push(request.url());
  });

  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  // A preload that doesn't match the styles adds a fourth download.
  expect(fonts).toHaveLength(3);
});

test("has the accessible fonts ready before a switch", async ({ page }) => {
  await page.goto("/");

  const areReady = () =>
    page.evaluate(() =>
      ["400", "700"].every((weight) =>
        document.fonts.check(`${weight} 1em "Atkinson Hyperlegible"`),
      ),
    );
  await expect.poll(areReady).toBe(true);
});
