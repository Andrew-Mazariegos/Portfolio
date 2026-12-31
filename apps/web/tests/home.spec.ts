import { expect, test } from "@playwright/test";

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

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("shows the name", async ({ page }) => {
    await expect(
      page.getByRole("heading", { level: 1, name: "Andrew Mazariegos" }),
    ).toBeVisible();
  });

  test("links to the code", async ({ page }) => {
    await expect(
      page.getByRole("link", { name: "View the code on GitHub" }),
    ).toHaveAttribute("href", "https://github.com/Andrew-Mazariegos/Portfolio");
  });
});
