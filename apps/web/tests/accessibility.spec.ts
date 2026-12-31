import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { looks, themes } from "@/data/appearance";
import { saveLook } from "./helpers";

// Add every new page here.
const paths = ["/", "/404"];

for (const path of paths) {
  test.describe(`accessibility of ${path}`, () => {
    for (const look of looks) {
      for (const colorScheme of themes) {
        test(`has no violations in the ${look} look in ${colorScheme} mode`, async ({
          page,
        }) => {
          await page.emulateMedia({ colorScheme });
          await saveLook(page, look);
          await page.goto(path);
          await expect(page.locator("html")).toHaveAttribute("data-look", look);

          const { violations } = await new AxeBuilder({ page }).analyze();

          expect(violations).toEqual([]);
        });
      }
    }

    test("fits the screen without sideways scrolling", async ({ page }) => {
      await page.goto(path);

      // Not window.innerWidth, which grows on phones when the content is too wide.
      const overflow = await page.evaluate(() => {
        const { scrollWidth, clientWidth } = document.documentElement;
        return scrollWidth - clientWidth;
      });

      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}

test.describe("accessibility of the open menu on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  for (const look of looks) {
    for (const colorScheme of themes) {
      test(`has no violations in the ${look} look in ${colorScheme} mode`, async ({
        page,
      }) => {
        await page.emulateMedia({ colorScheme });
        await saveLook(page, look);
        await page.goto("/");
        await page.getByRole("button", { name: "Menu" }).click();
        await expect(page.locator("#main-menu")).toBeVisible();

        const { violations } = await new AxeBuilder({ page }).analyze();

        expect(violations).toEqual([]);
      });
    }
  }
});
