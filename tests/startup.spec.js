import { test, expect } from "@playwright/test";

test("all page entries bypass the legacy script even when its cached copy crashes", async ({
  page,
  request,
}) => {
  let legacyRequests = 0;
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/app.js*", (route) => {
    legacyRequests++;
    return route.fulfill({
      contentType: "application/javascript",
      body: 'document.getElementById("old-modal").addEventListener("click", () => {});',
    });
  });
  await page.addInitScript(() =>
    localStorage.setItem("inspire_lead_saved", "yes"),
  );
  for (const route of [
    "/",
    "/about",
    "/classes",
    "/study-materials",
    "/results",
    "/reviews",
    "/gallery",
    "/contact",
  ]) {
    const response = await page.goto(route);
    expect(response.headers()["cache-control"]).toContain("no-store");
    await expect(page.locator("main h1")).toBeVisible();
    await expect(page.locator("#startup-status")).toHaveCount(0);
  }
  for (const name of [
    "index",
    "about",
    "classes",
    "study-materials",
    "results",
    "reviews",
    "gallery",
    "contact",
    "faq",
  ]) {
    const html = await (await request.get(`/${name}.html`)).text();
    expect(html).toContain('src="/src/main.jsx"');
    expect(html).not.toContain('src="/app.js"');
  }
  expect(legacyRequests).toBe(0);
  expect(errors).toEqual([]);
});

test("failed module loading shows recovery instructions instead of a blank page", async ({
  page,
}) => {
  await page.route("**/src/main.jsx*", (route) => route.abort());
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Inspire Educational Institutions" }),
  ).toBeVisible();
  await expect(page.locator("#startup-help")).toBeVisible({ timeout: 10000 });
  await expect(page.locator("#startup-help")).toContainText("npm run dev");
});
