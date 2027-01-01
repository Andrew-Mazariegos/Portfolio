import { expect, test } from "@playwright/test";

test("links to a preview image that exists", async ({ page, request }) => {
  await page.goto("/");
  const imagePath = await page
    .locator('meta[property="og:image"]')
    .evaluate((tag: HTMLMetaElement) => new URL(tag.content).pathname);

  const response = await request.get(imagePath);

  expect(response.headers()["content-type"]).toBe("image/png");
});
