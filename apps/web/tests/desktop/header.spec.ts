import { expect, test } from "@playwright/test";
import { type Look, looks } from "@/data/appearance";
import { pages } from "@/data/pages";
import { saveLook } from "../helpers";

/** The narrowest screens that show the links, from `wide-header` in global.css. */
const narrowestRow: Record<Look, number> = {
  expressive: 1080,
  accessible: 1208,
};

for (const { label, href } of pages) {
  test(`links to ${label}`, async ({ page }) => {
    await page.goto("/");

    await expect(
      page
        .locator("#main-menu")
        .getByRole("link", { name: label, exact: true }),
    ).toHaveAttribute("href", href);
  });
}

for (const look of looks) {
  test(`fits the links on one row in the ${look} look`, async ({ page }) => {
    await saveLook(page, look);
    await page.setViewportSize({ width: narrowestRow[look], height: 600 });

    await page.goto("/");

    const links = page.locator("#main-menu").getByRole("link");
    await expect(links).toHaveCount(pages.length);
    const first = await links.first().boundingBox();
    const last = await links.last().boundingBox();
    expect(last?.y).toBe(first?.y);
  });

  test(`folds the links when they stop fitting in the ${look} look`, async ({
    page,
  }) => {
    await saveLook(page, look);
    await page.setViewportSize({ width: narrowestRow[look] - 1, height: 600 });

    await page.goto("/");

    await expect(page.getByRole("button", { name: "Menu" })).toBeVisible();
  });

  test(`keeps its height while fonts load in the ${look} look`, async ({
    page,
  }) => {
    const header = page.getByRole("banner");
    await saveLook(page, look);
    await page.setViewportSize({ width: narrowestRow[look], height: 600 });

    await page.route("**/*.woff2", (route) => route.abort());
    await page.goto("/");
    const heightBefore = (await header.boundingBox())?.height;

    await page.unroute("**/*.woff2");
    await page.reload();
    await page.evaluate(() => document.fonts.ready);

    await expect(header).toHaveCSS("height", `${heightBefore}px`);
  });
}
