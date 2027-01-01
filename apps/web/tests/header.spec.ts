import { expect, test } from "@playwright/test";
import { pages } from "@/data/pages";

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
