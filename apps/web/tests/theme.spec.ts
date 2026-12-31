import { expect, type Page, test } from "@playwright/test";
import type { Theme } from "@/data/appearance";

test.describe("theme toggle", () => {
  test.use({ colorScheme: "light" });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("switches the page to dark by keyboard", async ({ page }) => {
    await themeToggle(page).press("Enter");
    await expectColorScheme(page, "dark");
  });

  test("tells screen readers that dark mode is on", async ({ page }) => {
    const toggle = themeToggle(page);
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
  });

  test("remembers the choice after a reload", async ({ page }) => {
    await themeToggle(page).click();
    await page.reload();
    await expectColorScheme(page, "dark");
  });

  test("updates when the system setting changes", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await expect(themeToggle(page)).toHaveAttribute("aria-pressed", "true");
  });

  test("overrides a dark system setting", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await themeToggle(page).click();
    await expectColorScheme(page, "light");
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("follows the system setting", async ({ page }) => {
    await expectColorScheme(page, "light dark");
  });

  test("hides the toggle", async ({ page }) => {
    await expect(page.locator("#theme-toggle")).toBeHidden();
  });
});

// HELPERS

function themeToggle(page: Page) {
  return page.getByRole("button", { name: "Dark mode" });
}

async function expectColorScheme(
  page: Page,
  colorScheme: Theme | "light dark",
) {
  await expect(page.locator("html")).toHaveCSS("color-scheme", colorScheme);
}
