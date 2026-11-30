import { expect, test, type Page } from "@playwright/test";

const view = (page: Page) =>
  page.evaluate(() => {
    const { game } = window as unknown as { game: { scene: { getScene(key: string): unknown } } };
    const office = game.scene.getScene("office") as {
      hero: { x: number };
      duel: { myth: string; comebacks: string[]; right: number } | null;
      highlight: number;
      answered: boolean;
      score: { you: number; them: number; learned: string[] };
      outcome: string | null;
      locked: boolean;
      won: boolean;
    };
    return {
      heroX: office.hero.x,
      myth: office.duel?.myth ?? null,
      comebacks: office.duel?.comebacks.length ?? 0,
      highlighted: office.duel?.comebacks[office.highlight] ?? null,
      highlight: office.highlight,
      right: office.duel?.right ?? -1,
      answered: office.answered,
      waiting: office.duel !== null && !office.answered,
      you: office.score.you,
      them: office.score.them,
      learned: office.score.learned.length,
      outcome: office.outcome,
      locked: office.locked,
      won: office.won,
    };
  });

const walk = async (page: Page, key: "ArrowLeft" | "ArrowRight", arrived: (x: number) => boolean) => {
  await page.keyboard.down(key);
  await expect
    .poll(async () => arrived((await view(page)).heroX), { intervals: [50], timeout: 10_000 })
    .toBe(true);
  await page.keyboard.up(key);
};
const walkToColleague = (page: Page) => walk(page, "ArrowRight", (x) => x > 245);
const walkToCeo = (page: Page) => walk(page, "ArrowRight", (x) => x > 405);

/** Holds the right arrow for a moment and reads how far he got. */
const pushRight = async (page: Page) => {
  const { heroX } = await view(page);
  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(300);
  await page.keyboard.up("ArrowRight");
  return (await view(page)).heroX - heroX;
};

/** Confirms the right comeback of the open myth, or the one below it, and waits for the exchange to be counted. */
const pick = async (page: Page, wrong: boolean) => {
  const { right } = await view(page);
  const target = wrong ? (right + 1) % 4 : right;
  for (let line = 0; line < target; line++) await page.keyboard.press("ArrowDown");
  await expect.poll(async () => (await view(page)).highlight).toBe(target);
  await page.keyboard.press("Enter");
  await expect.poll(async () => (await view(page)).answered).toBe(true);
};

/** Opens the duel, or goes on to the next myth, and waits until that myth waits for a pick. */
const next = async (page: Page) => {
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).waiting).toBe(true);
};

/** Wins the duel with whoever stands in talking range, and closes it. */
const winDuel = async (page: Page) => {
  for (let point = 0; point < 3; point++) {
    await next(page);
    await pick(page, false);
  }
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).myth).toBeNull();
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

test("return locks in a comeback, space does not", async ({ page }) => {
  await walkToColleague(page);
  await next(page);
  await page.keyboard.press("Space");
  await page.waitForTimeout(200);
  expect(await view(page)).toMatchObject({ answered: false, you: 0, them: 0 });
  await page.keyboard.press("Enter");
  await expect.poll(async () => (await view(page)).answered).toBe(true);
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

test("three right comebacks win the duel and teach nothing", async ({ page }) => {
  await walkToColleague(page);
  await next(page);
  await pick(page, false);
  expect(await view(page)).toMatchObject({ you: 1, them: 0, outcome: null });
  await next(page);
  await pick(page, false);
  await next(page);
  await pick(page, false);
  expect(await view(page)).toMatchObject({ you: 3, them: 0, learned: 0, outcome: "won" });

  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).myth).toBeNull();
});

test("three wrong comebacks lose the duel, teach three, and the duel starts again", async ({ page }) => {
  await walkToColleague(page);
  await next(page);
  const first = (await view(page)).myth;
  await pick(page, true);
  expect(await view(page)).toMatchObject({ you: 0, them: 1, learned: 1, outcome: null });
  await next(page);
  expect((await view(page)).myth).not.toBe(first);
  await pick(page, true);
  await next(page);
  await pick(page, true);
  expect(await view(page)).toMatchObject({ you: 0, them: 3, learned: 3, outcome: "lost" });

  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).myth).toBeNull();
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).myth).toBe(first);
  expect(await view(page)).toMatchObject({ you: 0, them: 0, learned: 3, outcome: null });
});

test("a lost duel leaves the CEO locked", async ({ page }) => {
  await walkToColleague(page);
  for (let point = 0; point < 3; point++) {
    await next(page);
    await pick(page, true);
  }
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).myth).toBeNull();

  await walkToCeo(page);
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).locked).toBe(true);
});

test("autopilot: the CEO is locked, then beating the colleague and the CEO wins the game", async ({
  page,
}) => {
  await walkToCeo(page);
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).locked).toBe(true);
  expect(await view(page)).toMatchObject({ myth: null, won: false });
  expect(await pushRight(page)).toBe(0);
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).locked).toBe(false);

  await walk(page, "ArrowLeft", (x) => x < 315);
  await winDuel(page);
  expect((await view(page)).won).toBe(false);

  await walkToCeo(page);
  await winDuel(page);
  await expect.poll(async () => (await view(page)).won).toBe(true);
  expect(await pushRight(page)).toBe(0);
  await page.keyboard.press("Space");
  await page.waitForTimeout(200);
  expect((await view(page)).myth).toBeNull();
});
