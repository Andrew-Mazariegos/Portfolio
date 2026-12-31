import { expect, type Page, test } from "@playwright/test";
import type { Look } from "@/data/appearance";

const headingFonts: Record<Look, RegExp> = {
  expressive: /Barlow/,
  accessible: /Atkinson/,
};

test.describe("look toggle", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("starts with the expressive look", async ({ page }) => {
    await expect(lookToggle(page)).toHaveAttribute("aria-pressed", "false");
  });

  test("switches the page to the accessible look by keyboard", async ({
    page,
  }) => {
    await lookToggle(page).press("Enter");
    await expectLook(page, "accessible");
  });

  test("tells screen readers when the accessible look is on", async ({
    page,
  }) => {
    const toggle = lookToggle(page);
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
  });

  test("hides the tick when the accessible look is off", async ({ page }) => {
    const toggle = lookToggle(page);
    await expect(toggle).toBeVisible();
    await expect(toggle.locator("svg")).toBeHidden();
  });

  test("shows a tick when the accessible look is on", async ({ page }) => {
    const toggle = lookToggle(page);
    await toggle.click();
    await expect(toggle.locator("svg")).toBeVisible();
  });

  test("remembers the choice after a reload", async ({ page }) => {
    await lookToggle(page).click();
    await page.reload();
    await expectLook(page, "accessible");
  });

  test("switches back to the expressive look", async ({ page }) => {
    const toggle = lookToggle(page);
    await toggle.click();
    await toggle.click();
    await expectLook(page, "expressive");
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("shows the expressive look", async ({ page }) => {
    await expectLook(page, "expressive");
  });

  test("hides the toggle", async ({ page }) => {
    await expect(page.locator("#look-toggle")).toBeHidden();
  });
});

// HELPERS

function lookToggle(page: Page) {
  return page.getByRole("button", { name: "Accessible look" });
}

async function expectLook(page: Page, look: Look) {
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS(
    "font-family",
    headingFonts[look],
  );
}
