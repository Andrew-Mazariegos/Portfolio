import { expect, test } from "@playwright/test";

const site = "https://andrewmazariegos.dev";

test("leads search engines to the home page", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain(`${site}/sitemap-index.xml`);

  const index = await request.get("/sitemap-index.xml");
  expect(await index.text()).toContain(`${site}/sitemap-0.xml`);

  const sitemap = await request.get("/sitemap-0.xml");
  expect(await sitemap.text()).toContain(`<loc>${site}/</loc>`);
});
