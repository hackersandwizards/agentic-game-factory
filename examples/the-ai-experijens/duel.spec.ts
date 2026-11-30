import { expect, test, type Page } from "@playwright/test";

const view = (page: Page) =>
  page.evaluate(() => {
    const { game } = window as unknown as { game: { scene: { getScene(key: string): unknown } } };
    const office = game.scene.getScene("office") as {
      hero: { x: number };
      duel: { myth: string; comebacks: string[] } | null;
      highlight: number;
    };
    return {
      heroX: office.hero.x,
      myth: office.duel?.myth ?? null,
      comebacks: office.duel?.comebacks.length ?? 0,
      highlighted: office.duel?.comebacks[office.highlight] ?? null,
      highlight: office.highlight,
    };
  });

const walkToColleague = async (page: Page) => {
  await page.keyboard.down("ArrowRight");
  await expect.poll(async () => (await view(page)).heroX, { intervals: [50] }).toBeGreaterThan(245);
  await page.keyboard.up("ArrowRight");
};

test.beforeEach(async ({ page }) => {
  await page.goto("/examples/the-ai-experijens/");
  await page.waitForFunction(() => "game" in window);
  await expect.poll(async () => (await view(page)).heroX).toBe(160);
});

test("space away from the colleague opens no duel", async ({ page }) => {
  await page.keyboard.press("Space");
  await page.waitForTimeout(200);
  expect((await view(page)).myth).toBeNull();
});

test("space next to the colleague opens a myth with four comebacks, and up and down move the highlight", async ({
  page,
}) => {
  await walkToColleague(page);
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).myth).toEqual(expect.any(String));
  const open = await view(page);
  expect(open.comebacks).toBe(4);
  expect(open.highlight).toBe(0);
  expect(open.highlighted).toEqual(expect.any(String));

  await page.keyboard.press("ArrowDown");
  await expect.poll(async () => (await view(page)).highlight).toBe(1);
  expect((await view(page)).highlighted).not.toBe(open.highlighted);

  await page.keyboard.press("ArrowUp");
  await expect.poll(async () => (await view(page)).highlight).toBe(0);
  await page.keyboard.press("ArrowUp");
  await page.waitForTimeout(200);
  expect((await view(page)).highlight).toBe(0);
});

test("the hero stands still while a duel is open", async ({ page }) => {
  await walkToColleague(page);
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).myth).toEqual(expect.any(String));
  const { heroX } = await view(page);
  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(300);
  await page.keyboard.up("ArrowRight");
  expect((await view(page)).heroX).toBe(heroX);
});
