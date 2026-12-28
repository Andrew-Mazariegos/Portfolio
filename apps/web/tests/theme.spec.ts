import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const white = "rgb(255, 255, 255)";

test.use({ colorScheme: "light" });

test("switches by keyboard and remembers the choice", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Dark mode" });
  const body = page.locator("body");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(body).toHaveCSS("background-color", white);

  await toggle.press("Enter");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(body).not.toHaveCSS("background-color", white);

  await page.reload();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(body).not.toHaveCSS("background-color", white);
});

test("follows the system setting until a theme is picked", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Dark mode" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");

  await page.emulateMedia({ colorScheme: "dark" });
  await expect(toggle).toHaveAttribute("aria-pressed", "true");

  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("body")).toHaveCSS("background-color", white);
});

test.describe("dark system setting", () => {
  test.use({ colorScheme: "dark" });

  test("has no accessibility violations", async ({ page }) => {
    await page.goto("/");
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  });
});

test.describe("dark system setting without JavaScript", () => {
  test.use({ colorScheme: "dark", javaScriptEnabled: false });

  test("uses dark colors and hides the toggle", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("body")).not.toHaveCSS("background-color", white);
    await expect(page.locator("#theme-toggle")).toBeHidden();
  });
});
