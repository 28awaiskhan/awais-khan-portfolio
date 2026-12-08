import { expect, test } from "@playwright/test";

const viewports = [
  { width: 360, height: 800 },
  { width: 768, height: 900 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

test("layout and navigation stay within responsive viewport bounds", async ({
  page,
}) => {
  const runtimeErrors: string[] = [];
  page.on("pageerror", (error) => runtimeErrors.push(error.message));

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto("/", { waitUntil: "networkidle" });

    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(
      dimensions.scrollWidth,
      `Horizontal overflow at ${viewport.width}px`,
    ).toBeLessThanOrEqual(dimensions.clientWidth);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main footer")).toHaveCount(0);

    const githubLink = page.locator(".navigation__github");
    if (viewport.width <= 600) {
      await expect(githubLink).toBeHidden();
    } else {
      await expect(githubLink).toBeVisible();
    }

    await page.getByRole("button", { name: "Menu", exact: true }).click();
    const panel = page.locator("#navigation-menu");
    await expect(panel).toBeVisible();
    await page.waitForTimeout(250);
    const bounds = await panel.boundingBox();
    expect(bounds).not.toBeNull();
    if (bounds) {
      expect(bounds.x).toBeGreaterThanOrEqual(0);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(viewport.width);
    }

    const targets = await panel.locator("a").evaluateAll((links) =>
      links.map((link) => link.getAttribute("href")),
    );
    for (const target of targets) {
      expect(target).toBeTruthy();
      await expect(page.locator(target!)).toHaveCount(1);
    }

    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
  }

  expect(runtimeErrors).toEqual([]);
});

test("reduced motion presents static content without pinned sections", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  await expect(page.locator(".skills__word")).toHaveCount(13);
  await expect(page.locator(".life__word")).toHaveCount(8);
  await expect(page.locator(".hero__role").nth(1)).toHaveCSS("opacity", "1");

  const skillOpacities = await page
    .locator(".skills__word")
    .evaluateAll((words) =>
      words.map((word) => getComputedStyle(word).opacity),
    );
  expect(skillOpacities.every((opacity) => opacity === "1")).toBe(true);
  await expect(page.locator(".brands__panel--alpha")).toHaveCSS(
    "opacity",
    "1",
  );
});

test("mobile replaces pinned interactions with static lists", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  await expect(page.locator(".skills__list")).toHaveCSS("transform", "none");
  await expect(page.locator(".life__list")).toHaveCSS("transform", "none");
  await expect(page.locator(".hero__card:visible")).toHaveCount(5);
  await expect(page.locator(".hero__pill:visible")).toHaveCount(3);
});

test("real avatar and brand photos load successfully", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const avatar = page.getByRole("img", { name: "Awais Khan", exact: true });
  await avatar.scrollIntoViewIfNeeded();
  await expect
    .poll(() => avatar.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0))
    .toBe(true);

  const brandImages = page.locator(".brands__panel-image");
  await expect(brandImages).toHaveCount(2);
  await brandImages.first().scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      brandImages.evaluateAll((images: HTMLImageElement[]) =>
        images.every((image) => image.complete && image.naturalWidth > 0),
      ),
    )
    .toBe(true);
});

test("metadata, Open Graph image, and sitemap are available", async ({
  page,
  request,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page).toHaveTitle("Awais Khan | Frontend Developer");

  const ogImage = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  expect(ogImage).toBeTruthy();
  const ogUrl = new URL(ogImage!);
  const imageResponse = await request.get(`${ogUrl.pathname}${ogUrl.search}`);
  expect(imageResponse.ok()).toBe(true);
  expect(imageResponse.headers()["content-type"]).toContain("image/png");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain("<url>");
});

test("unconfigured contact form shows social links and protects the route", async ({
  page,
  request,
}) => {
  test.skip(
    Boolean(process.env.FORMSPREE_ENDPOINT),
    "This check is specific to the unconfigured contact fallback.",
  );

  await page.goto("/#contact", { waitUntil: "networkidle" });
  await expect(page.locator(".education__social-fallback")).toBeVisible();
  await expect(page.locator("form.education__form")).toHaveCount(0);

  const invalidResponse = await request.post("/api/contact", {
    data: { name: "", email: "invalid", message: "" },
  });
  expect(invalidResponse.status()).toBe(400);

  const validResponse = await request.post("/api/contact", {
    data: {
      name: "Test User",
      email: "test@example.com",
      message: "Test message",
    },
  });
  expect(validResponse.status()).toBe(503);
});
