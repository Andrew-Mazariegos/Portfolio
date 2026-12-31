import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const look of ["expressive", "accessible"]) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`has no accessibility violations in the ${look} look in ${colorScheme} mode`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme });
      await page.addInitScript((saved) => {
        localStorage.setItem("look", saved);
      }, look);
      await page.goto("/");
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations).toEqual([]);
    });
  }
}

test("hides the artwork from screen readers", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("big-wall")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
});

test("shows the top of the wall on a wide screen", async ({ page }) => {
  await page.setViewportSize({ width: 2560, height: 1300 });
  await page.goto("/");

  const headerBottom = await page
    .getByRole("banner")
    .evaluate((header) => header.getBoundingClientRect().bottom);
  const wallTop = await page
    .getByTestId("big-wall")
    .locator(".fill-art-rock")
    .evaluate((wall) => wall.getBoundingClientRect().top);

  expect(wallTop).toBeGreaterThan(headerBottom);
});

test("fits the screen without sideways scrolling", async ({ page }) => {
  await page.goto("/");
  // Not window.innerWidth, which grows on phones when the content is too wide.
  const overflow = await page.evaluate(() => {
    const { scrollWidth, clientWidth } = document.documentElement;
    return scrollWidth - clientWidth;
  });
  expect(overflow).toBeLessThanOrEqual(0);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("shows the name and the link to the code", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: "Andrew Mazariegos" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "View the code on GitHub" }),
    ).toHaveAttribute("href", "https://github.com/Andrew-Mazariegos/Portfolio");
  });
});
