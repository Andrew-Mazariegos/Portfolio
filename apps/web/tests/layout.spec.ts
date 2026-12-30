import { expect, type Page, test } from "@playwright/test";

test("links the name in the header to the home page", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("banner").getByRole("link", { name: "Andrew Mazariegos" }),
  ).toHaveAttribute("href", "/");
});

test("shows the copyright line in the footer", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("contentinfo")).toContainText(
    "© 2026 Andrew Mazariegos",
  );
});

test("keeps the footer at the bottom of a tall window", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1400 });
  await page.goto("/");
  const footerBottom = await page
    .getByRole("contentinfo")
    .evaluate((footer) => footer.getBoundingClientRect().bottom);
  expect(footerBottom).toBeCloseTo(1400);
});

test("continues the footer color past the end of the page", async ({
  page,
}) => {
  await page.goto("/");
  const footerColor = await page
    .getByRole("contentinfo")
    .evaluate((footer) => getComputedStyle(footer).backgroundColor);
  await expect(page.locator("html")).toHaveCSS("background-color", footerColor);
  // Safari puts the body's color on top, so the body has to stay transparent.
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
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

  for (const [name, href] of [
    ["hello@andrewmazariegos.dev", "mailto:hello@andrewmazariegos.dev"],
    ["GitHub", "https://github.com/Andrew-Mazariegos"],
    ["LinkedIn", "https://www.linkedin.com/in/andrew-mazariegos/"],
  ] as const) {
    test(`links to ${name} in the footer`, async ({ page }) => {
      await page.goto("/");
      await expect(
        page.getByRole("contentinfo").getByRole("link", { name, exact: true }),
      ).toHaveAttribute("href", href);
    });
  }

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
