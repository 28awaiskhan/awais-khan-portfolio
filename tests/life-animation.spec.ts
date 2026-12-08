import { expect, test } from "@playwright/test";

const interests = [
  "Reading Books",
  "Historical Places",
  "Football",
  "Meditation",
  "Nightly Exercise",
  "Tech",
  "Learning",
  "Exploring",
];

test("Life words stay inside the animation viewport at 944×376", async ({
  page,
}) => {
  const runtimeErrors: string[] = [];
  page.on("pageerror", (error) => runtimeErrors.push(error.message));

  await page.setViewportSize({ width: 944, height: 376 });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect
    .poll(
      () =>
        page.evaluate(() =>
          document
            .querySelector("#life")
            ?.parentElement?.classList.contains("pin-spacer"),
        ),
      { timeout: 30000 },
    )
    .toBe(true);

  const scrollRange = await page.evaluate(() => {
    const section = document.querySelector("#life");
    const spacer = section?.parentElement;
    if (!section || !spacer) throw new Error("Life pin spacer not found");

    return {
      start: spacer.getBoundingClientRect().top + window.scrollY,
      distance: spacer.getBoundingClientRect().height - window.innerHeight,
    };
  });

  for (const [index, interest] of interests.entries()) {
    await page.evaluate(
      ({ start, distance, progress }) => {
        window.scrollTo(0, start + distance * progress);
      },
      {
        ...scrollRange,
        progress: index / (interests.length - 1),
      },
    );

    const activeWord = page.locator(".life__word.is-active");
    await expect(activeWord).toHaveText(interest);
    await page.waitForTimeout(600);

    const wordBounds = await activeWord.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      const bounds = range.getBoundingClientRect();
      return {
        x: bounds.x,
        y: bounds.y,
        width: bounds.width,
        height: bounds.height,
      };
    });
    const viewportBounds = await page
      .locator(".life__viewport")
      .boundingBox();
    expect(viewportBounds).not.toBeNull();

    if (viewportBounds) {
      expect(
        wordBounds.x,
        `${interest} is clipped on the left`,
      ).toBeGreaterThanOrEqual(viewportBounds.x - 1);
      expect(
        wordBounds.x + wordBounds.width,
        `${interest} is clipped on the right`,
      ).toBeLessThanOrEqual(viewportBounds.x + viewportBounds.width + 1);
      expect(wordBounds.y).toBeGreaterThanOrEqual(viewportBounds.y - 1);
      expect(wordBounds.y + wordBounds.height).toBeLessThanOrEqual(
        viewportBounds.y + viewportBounds.height + 1,
      );
    }
  }

  expect(runtimeErrors).toEqual([]);
});
