import { expect, test } from "@playwright/test";

const heading = { level: 1, name: "Andrew Mazariegos" } as const;

test.describe("look toggle", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("starts with the expressive look", async ({ page }) => {
    await expect(
      page.getByRole("button", { name: "Accessible look", pressed: false }),
    ).toBeVisible();
  });

  test("switches the page to the accessible look by keyboard", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "Accessible look" }).press("Enter");
    await expect(page.getByRole("heading", heading)).toHaveCSS(
      "font-family",
      /Atkinson/,
    );
  });

  test("tells screen readers when the accessible look is on", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "Accessible look" }).click();
    await expect(
      page.getByRole("button", { name: "Accessible look", pressed: true }),
    ).toBeVisible();
  });

  test("hides the tick when the accessible look is off", async ({ page }) => {
    await expect(
      page.getByRole("button", { name: "Accessible look" }),
    ).toBeVisible();
    await expect(page.locator("#look-toggle svg")).toBeHidden();
  });

  test("shows a tick when the accessible look is on", async ({ page }) => {
    await page.getByRole("button", { name: "Accessible look" }).click();
    await expect(page.locator("#look-toggle svg")).toBeVisible();
  });

  test("remembers the choice after a reload", async ({ page }) => {
    await page.getByRole("button", { name: "Accessible look" }).click();
    await page.reload();
    await expect(page.getByRole("heading", heading)).toHaveCSS(
      "font-family",
      /Atkinson/,
    );
  });

  test("switches back to the expressive look", async ({ page }) => {
    await page.getByRole("button", { name: "Accessible look" }).click();
    await page.getByRole("button", { name: "Accessible look" }).click();
    await expect(page.getByRole("heading", heading)).toHaveCSS(
      "font-family",
      /Barlow/,
    );
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("shows the expressive look", async ({ page }) => {
    await expect(page.getByRole("heading", heading)).toHaveCSS(
      "font-family",
      /Barlow/,
    );
  });

  test("hides the toggle", async ({ page }) => {
    await expect(page.locator("#look-toggle")).toBeHidden();
  });
});
