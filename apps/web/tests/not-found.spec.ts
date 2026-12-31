import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const wrongAddress = "/no/such/page";

test("answers a wrong address with a 404 status", async ({ request }) => {
  const response = await request.get(wrongAddress);
  expect(response.status()).toBe(404);
});

for (const look of ["expressive", "accessible"]) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`has no accessibility violations in the ${look} look in ${colorScheme} mode`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme });
      await page.addInitScript((saved) => {
        localStorage.setItem("look", saved);
      }, look);
      await page.goto(wrongAddress);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations).toEqual([]);
    });
  }
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("explains the problem and links home", async ({ page }) => {
    await page.goto(wrongAddress);
    await expect(
      page.getByRole("heading", { level: 1, name: "Page not found" }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Go to the home page" }).click();
    await expect(page).toHaveURL("/");
  });
});
