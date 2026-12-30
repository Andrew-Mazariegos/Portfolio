import { expect, test } from "@playwright/test";

test("links the name in the header to the home page", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("banner").getByRole("link", { name: "Andrew Mazariegos" }),
  ).toHaveAttribute("href", "/");
});
