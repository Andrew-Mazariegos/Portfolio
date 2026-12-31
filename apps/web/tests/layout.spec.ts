import { expect, test } from "@playwright/test";
import { looks } from "@/data/appearance";
import { contactLinks } from "@/data/contact-links";
import { pages } from "@/data/pages";
import { saveLook } from "./helpers";

test("links the name in the header to the home page", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("banner").getByRole("link", { name: "Andrew Mazariegos" }),
  ).toHaveAttribute("href", "/");
});

for (const { label, href } of pages) {
  test(`links to ${label} in the main menu`, async ({ page }) => {
    await page.goto("/");

    await expect(
      page
        .getByRole("navigation", { name: "Main" })
        .getByRole("link", { name: label, exact: true }),
    ).toHaveAttribute("href", href);
  });
}

// Here because these tests also run at phone size.
for (const name of ["Accessible look", "Dark mode"]) {
  test(`turns on ${name} from the header`, async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name });

    await toggle.click();

    await expect(toggle).toHaveAttribute("aria-pressed", "true");
  });
}

for (const { label, href } of contactLinks) {
  test(`links to ${label} in the footer`, async ({ page }) => {
    await page.goto("/");

    await expect(
      page
        .getByRole("contentinfo")
        .getByRole("link", { name: label, exact: true }),
    ).toHaveAttribute("href", href);
  });
}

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

for (const look of looks) {
  test.describe(`skip link in the ${look} look`, () => {
    test.beforeEach(async ({ page }) => {
      await saveLook(page, look);
      await page.goto("/");
    });

    test("appears on the first press of Tab", async ({ page }) => {
      await page.keyboard.press("Tab");

      const link = page.getByRole("link", { name: "Skip to main content" });

      await expect(link).toBeFocused();
      await expect(link).toBeInViewport({ ratio: 1 });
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

    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");

    await expect(
      page.getByRole("main").getByRole("link").first(),
    ).toBeFocused();
  });
});
