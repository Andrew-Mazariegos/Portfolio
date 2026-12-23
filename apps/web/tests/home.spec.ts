import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("shows the placeholder page", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: "Andrew Mazariegos" }),
  ).toBeVisible();
});

for (const colorScheme of ["light", "dark"] as const) {
  test.describe(`${colorScheme} system setting`, () => {
    test.use({ colorScheme });

    test("starts from the system setting", async ({ page }) => {
      await page.goto("/");
      await expect(
        page.getByRole("button", { name: "Dark mode" }),
      ).toHaveAttribute("aria-pressed", String(colorScheme === "dark"));
    });

    test("has no accessibility violations", async ({ page }) => {
      await page.goto("/");
      await expect(
        page.getByRole("button", { name: "Dark mode" }),
      ).toBeVisible();
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations).toEqual([]);
    });
  });
}

test("switches theme by keyboard and remembers the choice", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Dark mode" });
  await expect(toggle).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(toggle).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveClass(/dark/);

  await page.reload();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("shows the content and hides the toggle", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("#theme-toggle")).toBeHidden();
  });
});
