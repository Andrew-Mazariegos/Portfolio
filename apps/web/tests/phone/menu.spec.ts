import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { looks, themes } from "@/data/appearance";
import { saveLook } from "../helpers";

test.describe("menu button", () => {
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

  test.describe("without JavaScript", () => {
    test.use({ javaScriptEnabled: false });

    test("shows the main menu", async ({ page }) => {
      await expect(mainMenu(page)).toBeVisible();
    });

    test("hides the menu button", async ({ page }) => {
      await expect(page.locator("#menu-button")).toBeHidden();
    });
  });
});

test.describe("accessibility of the open menu", () => {
  for (const look of looks) {
    for (const colorScheme of themes) {
      test(`has no violations in the ${look} look in ${colorScheme} mode`, async ({
        page,
      }) => {
        await page.emulateMedia({ colorScheme });
        await saveLook(page, look);
        await page.goto("/");
        await menuButton(page).click();
        await expect(mainMenu(page)).toBeVisible();

        const { violations } = await new AxeBuilder({ page }).analyze();

        expect(violations).toEqual([]);
      });
    }
  }
});

// HELPERS

function mainMenu(page: Page) {
  return page.locator("#main-menu");
}

function menuButton(page: Page) {
  return page
    .getByRole("navigation", { name: "Main" })
    .getByRole("button", { name: "Menu" });
}
