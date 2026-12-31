import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const looks = ["expressive", "accessible"] as const;

// Add every new page here.
const paths = ["/", "/404"];

for (const path of paths) {
  test.describe(`accessibility of ${path}`, () => {
    for (const look of looks) {
      for (const colorScheme of ["light", "dark"] as const) {
        test(`has no violations in the ${look} look in ${colorScheme} mode`, async ({
          page,
        }) => {
          await page.emulateMedia({ colorScheme });
          await page.addInitScript((saved) => {
            localStorage.setItem("look", saved);
          }, look);
          await page.goto(path);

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
