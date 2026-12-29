import { expect, test } from "@playwright/test";

test.describe("theme toggle", () => {
  test.use({ colorScheme: "light" });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("switches the page to dark by keyboard", async ({ page }) => {
    await page.getByRole("button", { name: "Dark mode" }).press("Enter");
    await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  });

  test("tells screen readers that dark mode is on", async ({ page }) => {
    const toggle = page.getByRole("button", { name: "Dark mode" });
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
  });

  test("remembers the choice after a reload", async ({ page }) => {
    await page.getByRole("button", { name: "Dark mode" }).click();
    await page.reload();
    await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  });

  test("updates when the system setting changes", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await expect(
      page.getByRole("button", { name: "Dark mode" }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  test("overrides a dark system setting", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.getByRole("button", { name: "Dark mode" }).click();
    await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
  });
});

test.describe("without JavaScript", () => {
  test.use({ colorScheme: "dark", javaScriptEnabled: false });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("uses dark colors when the system does", async ({ page }) => {
    await expect(page.locator("body")).not.toHaveCSS(
      "background-color",
      "rgb(255, 255, 255)",
    );
  });

  test("hides the toggle", async ({ page }) => {
    await expect(page.locator("#theme-toggle")).toBeHidden();
  });
});
