import { expect, test } from "@playwright/test";

test("sends the security headers", async ({ request }) => {
  const response = await request.get("/");
  expect(response.headers()).toMatchObject({
    "content-security-policy":
      "default-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'",
    "permissions-policy": "camera=(), geolocation=(), microphone=()",
    "x-content-type-options": "nosniff",
  });
});

test("loads without breaking the content security policy", async ({ page }) => {
  const messages: string[] = [];
  page.on("console", (message) => {
    messages.push(message.text());
  });
  await page.goto("/");
  expect(messages).toEqual([]);
});
