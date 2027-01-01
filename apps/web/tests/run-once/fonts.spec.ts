import { expect, test } from "@playwright/test";

test("downloads only the three fonts the expressive look uses", async ({
  page,
}) => {
  const fonts: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "font") fonts.push(request.url());
  });

  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  // A preload that doesn't match the styles adds a fourth download.
  expect(fonts).toHaveLength(3);
});
