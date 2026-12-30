import { expect, type Page, test } from "@playwright/test";

test("links the name in the header to the home page", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("banner").getByRole("link", { name: "Andrew Mazariegos" }),
  ).toHaveAttribute("href", "/");
});

test("shows the copyright line in the footer", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("contentinfo")).toHaveText(
    "© 2026 Andrew Mazariegos",
  );
});

for (const look of ["expressive", "accessible"]) {
  test.describe(`skip link in the ${look} look`, () => {
    test.beforeEach(async ({ page }) => {
      await page.addInitScript((saved) => {
        localStorage.setItem("look", saved);
      }, look);
      await page.goto("/");
    });

    test("appears on the first press of Tab", async ({ page }) => {
      await page.keyboard.press("Tab");
      const link = page.getByRole("link", { name: "Skip to main content" });
      await expect(link).toBeFocused();
      await expect(link).toBeInViewport({ ratio: 1 });
    });

    test("moves keyboard focus past the header", async ({ page }) => {
      await expectSkipLinkToWork(page);
    });
  });
}

test("shows the skip link above the header in the expressive look", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const headerTop = await page
    .getByRole("banner")
    .evaluate((header) => header.getBoundingClientRect().top);
  const linkBottom = await page
    .getByRole("link", { name: "Skip to main content" })
    .evaluate((link) => link.getBoundingClientRect().bottom);
  expect(linkBottom).toBeCloseTo(headerTop);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("skips past the header", async ({ page }) => {
    await page.goto("/");
    await expectSkipLinkToWork(page);
  });
});

// HELPERS

async function expectSkipLinkToWork(page: Page) {
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("main").getByRole("link").first()).toBeFocused();
}
