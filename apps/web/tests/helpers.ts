import type { Page } from "@playwright/test";
import type { Look } from "@/data/appearance";

/** Opens the next pages in this look, as if the visitor had chosen it before. */
export async function saveLook(page: Page, look: Look) {
  await page.addInitScript((saved) => {
    localStorage.setItem("look", saved);
  }, look);
}
