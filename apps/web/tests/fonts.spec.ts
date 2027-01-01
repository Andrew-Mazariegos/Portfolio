import { expect, test } from "@playwright/test";
import { looks } from "@/data/appearance";
import { saveLook } from "./helpers";

for (const look of looks) {
  test(`keeps the header height while fonts load in the ${look} look`, async ({
    page,
  }) => {
    await saveLook(page, look);
    const header = page.getByRole("banner");

    await page.route("**/*.woff2", (route) => route.abort());
    await page.goto("/");
    const heightBefore = (await header.boundingBox())?.height;

    await page.unroute("**/*.woff2");
    await page.reload();
    await page.evaluate(() => document.fonts.ready);

    await expect(header).toHaveCSS("height", `${heightBefore}px`);
  });
}
