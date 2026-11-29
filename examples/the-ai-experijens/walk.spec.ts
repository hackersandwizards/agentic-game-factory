import { expect, test, type Page } from "@playwright/test";

const heroX = (page: Page) =>
  page.evaluate(() => {
    const { game } = window as unknown as { game: { scene: { getScene(key: string): unknown } } };
    return (game.scene.getScene("office") as { hero: { x: number } }).hero.x;
  });

test("the arrow keys walk the hero right and left", async ({ page }) => {
  await page.goto("/examples/the-ai-experijens/");
  await page.waitForFunction(() => "game" in window);
  await expect.poll(() => heroX(page)).toBe(160);

  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(400);
  await page.keyboard.up("ArrowRight");
  const right = await heroX(page);
  expect(right).toBeGreaterThan(160);

  await page.keyboard.down("ArrowLeft");
  await page.waitForTimeout(800);
  await page.keyboard.up("ArrowLeft");
  expect(await heroX(page)).toBeLessThan(160);
});
