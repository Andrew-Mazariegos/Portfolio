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

test("gives screen readers only the introduction, not the artwork", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("main")).toMatchAriaSnapshot(`
    - main:
      - /children: equal
      - heading "Andrew Mazariegos" [level=1]
      - paragraph
      - link "View the code on GitHub"
  `);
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
