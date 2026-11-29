import { expect, test, type Page } from "@playwright/test";

const view = (page: Page) =>
  page.evaluate(() => {
    const { game } = window as unknown as { game: { scene: { getScene(key: string): unknown } } };
    const office = game.scene.getScene("office") as {
      hero: { x: number };
      cameras: { main: { scrollX: number } };
    };
    return { heroX: office.hero.x, scrollX: office.cameras.main.scrollX };
  });

test.beforeEach(async ({ page }) => {
  await page.goto("/examples/the-ai-experijens/");
  await page.waitForFunction(() => "game" in window);
  await expect.poll(() => view(page)).toEqual({ heroX: 160, scrollX: 0 });
});

test("the arrow keys walk the hero right and left", async ({ page }) => {
  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(400);
  await page.keyboard.up("ArrowRight");
  expect((await view(page)).heroX).toBeGreaterThan(160);

  await page.keyboard.down("ArrowLeft");
  await page.waitForTimeout(800);
  await page.keyboard.up("ArrowLeft");
  expect((await view(page)).heroX).toBeLessThan(160);
});

test("the building scrolls with the hero and stops at its right end", async ({ page }) => {
  await page.keyboard.down("ArrowRight");
  await expect.poll(() => view(page), { timeout: 12_000 }).toEqual({ heroX: 624, scrollX: 320 });
  await page.keyboard.up("ArrowRight");
});
