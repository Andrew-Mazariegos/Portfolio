import { expect, test } from "@playwright/test";

test("sends the security headers", async ({ request }) => {
  const response = await request.get("/");

  expect(response.headers()).toMatchObject({
    "content-security-policy":
      "default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'",
    "permissions-policy": "camera=(), geolocation=(), microphone=()",
    "x-content-type-options": "nosniff",
  });
});

test("has nothing blocked by the content security policy", async ({ page }) => {
  await page.addInitScript(() => {
    const blocked: string[] = [];
    Object.assign(window, { blocked });
    document.addEventListener("securitypolicyviolation", (event) => {
      blocked.push(`${event.effectiveDirective}: ${event.blockedURI}`);
    });
  });

  await page.goto("/");

  expect(await page.evaluate("blocked")).toEqual([]);
});
