import { expect, test } from "@playwright/test";

const wrongAddress = "/no/such/page";

test("answers a wrong address with a 404 status", async ({ request }) => {
  const response = await request.get(wrongAddress);
  expect(response.status()).toBe(404);
});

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
