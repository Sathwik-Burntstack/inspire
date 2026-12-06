import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("inspire_lead_saved", "yes"),
  );
});

const routes = [
  "/",
  "/about",
  "/classes",
  "/study-materials",
  "/results",
  "/reviews",
  "/gallery",
  "/contact",
];
for (const width of [1440, 390]) {
  test(`all eight pages share navigation and fit a ${width}px viewport`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator("main h1")).toHaveCount(1);
      await expect(page.locator(".site-header .logo img")).toBeVisible();
      if (width < 801)
        await page
          .getByRole("button", { name: "Open navigation menu" })
          .click();
      const nav = page.getByRole("navigation", { name: "Primary navigation" });
      await expect(nav.getByRole("link")).toHaveCount(8);
      await expect(nav.locator('a[aria-current="page"]')).toHaveCount(1);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
      if (width < 801)
        await page
          .getByRole("button", { name: "Close navigation menu" })
          .click();
    }
    expect(errors).toEqual([]);
  });
}

test("navigation works client-side, supports history and legacy HTML links", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => (window.__navigationMarker = 1));
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "About", exact: true })
    .click();
  await expect(page).toHaveURL(/\/about$/);
  expect(await page.evaluate(() => window.__navigationMarker)).toBe(1);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await page.goto("/classes.html#schedule");
  await expect(page).toHaveURL(/\/classes#schedule$/);
  await expect(page.getByRole("table")).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Tuition Classes & Subjects" }),
  ).toBeVisible();
});

test("mobile menu closes after selecting a page", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Gallery" })
    .click();
  await expect(page).toHaveURL(/\/gallery$/);
  await expect(
    page.getByRole("button", { name: "Open navigation menu" }),
  ).toHaveAttribute("aria-expanded", "false");
});

test("classes, materials search, filters, preview, download and empty state work", async ({
  page,
  request,
}) => {
  await page.goto("/classes");
  await page.getByRole("button", { name: "By subject", exact: true }).click();
  await expect(page.locator(".offering-card")).toHaveCount(4);
  await page.getByRole("button", { name: "Enquire about mathematics" }).click();
  await expect(
    page
      .getByRole("dialog")
      .getByRole("combobox", { name: "Subject", exact: true }),
  ).toHaveValue("Mathematics");
  await page.keyboard.press("Escape");
  await page.goto("/study-materials");
  await expect(page.locator(".resource-card")).toHaveCount(8);
  await page
    .getByRole("combobox", { name: "Class", exact: true })
    .selectOption("Class 10");
  await page
    .getByRole("combobox", { name: "Subject", exact: true })
    .selectOption("Mathematics");
  await expect(page.locator(".resource-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Preview", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").locator("iframe")).toHaveAttribute(
    "src",
    /quadratic/,
  );
  await page.keyboard.press("Escape");
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download PDF" }).click();
  expect((await download).suggestedFilename()).toContain("quadratic");
  await page.getByRole("button", { name: "Clear filters" }).click();
  for (const href of await page
    .getByRole("link", { name: "Download PDF" })
    .evaluateAll((elements) => elements.map((e) => e.getAttribute("href")))) {
    const response = await request.get(href);
    expect(response.ok()).toBe(true);
    expect((await response.body()).subarray(0, 4).toString()).toBe("%PDF");
  }
  await page.getByRole("searchbox").fill("does-not-exist");
  await expect(
    page.getByRole("heading", { name: "No matching resources" }),
  ).toBeVisible();
});

test("Google cards retain four-star feedback, scroll, pause and respect reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1000, height: 900 });
  await page.goto("/reviews");
  await expect(page.locator(".review-card")).toHaveCount(5);
  await expect(
    page.locator('.review-card .stars[aria-label="4 out of 5 stars"]'),
  ).toHaveCount(1);
  await expect(
    page.getByRole("link", { name: "Read original review" }),
  ).toHaveCount(5);
  await page.getByRole("button", { name: "Next reviews" }).click();
  await expect
    .poll(() =>
      page.locator(".review-grid").evaluate((node) => node.scrollLeft),
    )
    .toBeGreaterThan(100);
  await expect(
    page.getByRole("button", { name: "Play review scrolling" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Previous reviews" }).click();
  await expect
    .poll(() =>
      page.locator(".review-grid").evaluate((node) => node.scrollLeft),
    )
    .toBeLessThan(5);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".pause-reviews")).toBeDisabled();
});

test("gallery filters and accessible photo viewer work", async ({ page }) => {
  await page.goto("/gallery");
  await expect(page.locator(".gallery-tile")).toHaveCount(13);
  await page.getByRole("button", { name: "Teaching", exact: true }).click();
  await expect(page.locator(".gallery-tile")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Enlarge Guided study photo" })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect
    .poll(() =>
      page
        .getByRole("dialog")
        .locator("img")
        .evaluate((img) => img.naturalWidth),
    )
    .toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "All photos", exact: true }).click();
  await page.getByRole("button", { name: "Enlarge Classroom photo" }).click();
  await page.getByRole("button", { name: "Next photo" }).click();
  await expect(page.getByRole("dialog").getByRole("heading")).toHaveText(
    "Guided study",
  );
  await page.keyboard.press("Escape");
  await expect(page.locator("video")).toHaveCount(9);
});

test("enquiry validates and prepares a WhatsApp handoff without claiming a saved lead", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.open = (url) => {
      window.__whatsapp = url;
      return null;
    };
  });
  await page.goto("/contact");
  await page.getByLabel("Parent’s name").fill("Test Parent");
  await page.getByLabel("Phone number").fill("9876543210");
  await page.getByLabel("Student’s class").selectOption("Class 10");
  await page
    .getByRole("combobox", { name: "Subject", exact: true })
    .selectOption("Mathematics");
  await page.getByLabel("Preferred time").selectOption("Call to discuss");
  await page.getByRole("button", { name: "Send enquiry", exact: true }).click();
  await expect(
    page.getByRole("status").filter({ hasText: "press Send" }),
  ).toBeVisible();
  const url = await page.evaluate(() => window.__whatsapp);
  expect(decodeURIComponent(url)).toContain("Class: Class 10");
  expect(decodeURIComponent(url)).toContain("Subject: Mathematics");
});

test("desktop and mobile visual captures", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.screenshot({ path: "test-results/home-desktop.png" });
  await page.goto("/reviews");
  await page.screenshot({
    path: "test-results/reviews-desktop.png",
    fullPage: true,
  });
  await page.goto("/study-materials");
  await page.screenshot({
    path: "test-results/materials-desktop.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/about");
  await page.screenshot({
    path: "test-results/about-mobile.png",
    fullPage: true,
  });
});
