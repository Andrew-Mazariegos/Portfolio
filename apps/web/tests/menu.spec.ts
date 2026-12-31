import { expect, type Page, test } from "@playwright/test";
import { pages } from "@/data/pages";

for (const { label, href } of pages) {
  test(`links to ${label} on a wide screen`, async ({ page }) => {
    await page.goto("/");

    await expect(
      mainMenu(page).getByRole("link", { name: label, exact: true }),
    ).toHaveAttribute("href", href);
  });
}

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("starts with the main menu closed", async ({ page }) => {
    await expect(menuButton(page)).toHaveAttribute("aria-expanded", "false");
    await expect(mainMenu(page)).toBeHidden();
  });

  test("opens the main menu by keyboard", async ({ page }) => {
    await menuButton(page).press("Enter");

    await expect(menuButton(page)).toHaveAttribute("aria-expanded", "true");
    await expect(mainMenu(page)).toBeVisible();
  });

  test("closes the main menu", async ({ page }) => {
    await menuButton(page).click();
    await menuButton(page).click();

    await expect(mainMenu(page)).toBeHidden();
  });

  test("closes with Esc and returns to the menu button", async ({ page }) => {
    await menuButton(page).click();

    await mainMenu(page).getByRole("link").first().press("Escape");

    await expect(mainMenu(page)).toBeHidden();
    await expect(menuButton(page)).toBeFocused();
  });
});

test.describe("on a phone without JavaScript", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    javaScriptEnabled: false,
  });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("shows the main menu", async ({ page }) => {
    await expect(mainMenu(page)).toBeVisible();
  });

  test("hides the menu button", async ({ page }) => {
    await expect(page.locator("#menu-button")).toBeHidden();
  });
});

// HELPERS

function mainMenu(page: Page) {
  return page.locator("#main-menu");
}

function menuButton(page: Page) {
  return page.getByRole("button", { name: "Menu" });
}
