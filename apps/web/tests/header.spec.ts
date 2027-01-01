import { expect, test } from "@playwright/test";
import { looks } from "@/data/appearance";
import { pages } from "@/data/pages";
import { saveLook } from "./helpers";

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
  test(`folds the links before they wrap in the ${look} look`, async ({
    page,
  }) => {
    await saveLook(page, look);
    await page.goto("/");

    // Covers the width where each look folds.
    for (let width = 1040; width <= 1240; width += 8) {
      await page.setViewportSize({ width, height: 600 });

      const tops = await page
        .locator("#main-menu li")
        .evaluateAll((links) =>
          links.map((link) => link.getBoundingClientRect().top),
        );

      // Folded links all report 0, so they count as one row too.
      expect(new Set(tops).size, `rows at ${width}px`).toBe(1);
    }
  });
}
