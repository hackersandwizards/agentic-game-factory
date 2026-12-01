import { expect, test } from "@playwright/test";
import {
  closed,
  next,
  pick,
  pushRight,
  start,
  view,
  walk,
  walkToBoss,
  walkToColleague,
  walkToLift,
  winDuel,
} from "./play";

test.beforeEach(({ page }) => start(page));

test("space away from the colleague opens no duel", async ({ page }) => {
  await page.keyboard.press("Space");
  await page.waitForTimeout(200);
  expect((await view(page)).myth).toBeNull();
});

test("space next to the colleague opens a myth with four comebacks, and up and down move the highlight", async ({
  page,
}) => {
  await walkToColleague(page);
  await next(page);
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

test("after a comeback the next myth comes by itself", async ({ page }) => {
  await walkToColleague(page);
  await next(page);
  const first = (await view(page)).myth;
  await pick(page, false);
  await expect.poll(async () => (await view(page)).waiting, { timeout: 3000 }).toBe(true);
  expect((await view(page)).myth).not.toBe(first);
});

test("a won duel closes by itself, and he can walk again", async ({ page }) => {
  await walkToColleague(page);
  await winDuel(page);
  expect(await pushRight(page)).toBeGreaterThan(0);
});

test("walking into a talk, the hero stops stepping", async ({ page }) => {
  await page.keyboard.down("ArrowRight");
  await expect.poll(async () => (await view(page)).heroX, { intervals: [50] }).toBeGreaterThan(245);
  await page.keyboard.press("Space");
  await page.keyboard.up("ArrowRight");
  const frames = new Set<unknown>();
  for (let i = 0; i < 8; i++) {
    await page.waitForTimeout(80);
    frames.add((await view(page)).heroFrame);
  }
  expect([...frames].filter((frame) => frame === 4 || frame === 5)).toEqual([]);
});

test("the hero stands still while a duel is open", async ({ page }) => {
  await walkToColleague(page);
  await next(page);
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

  await closed(page);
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

  await closed(page);
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).myth).toBe(first);
  expect(await view(page)).toMatchObject({ you: 0, them: 0, learned: 3, outcome: null });
});

test("a lost duel leaves the VP locked", async ({ page }) => {
  await walkToColleague(page);
  for (let point = 0; point < 3; point++) {
    await next(page);
    await pick(page, true);
  }
  await closed(page);

  await walkToBoss(page);
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).locked).toBe(true);
});

test("autopilot: the VP is locked, then beating the colleague and a boss on each floor wins the game", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await walkToBoss(page);
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).locked).toBe(true);
  expect(await view(page)).toMatchObject({ myth: null, won: false });
  expect(await pushRight(page)).toBe(0);
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).locked).toBe(false);

  await walk(page, "ArrowLeft", (x) => x < 315);
  await winDuel(page);
  expect((await view(page)).won).toBe(false);

  for (const floor of [2, 3]) {
    await walkToBoss(page);
    await winDuel(page);
    expect((await view(page)).won).toBe(false);
    await walkToLift(page);
    await page.keyboard.press("ArrowUp");
    await expect.poll(async () => (await view(page)).floor).toBe(floor);
  }
  await walkToBoss(page);
  await winDuel(page);
  await expect.poll(async () => (await view(page)).won).toBe(true);
  expect(await pushRight(page)).toBe(0);
  await page.keyboard.press("Space");
  await page.waitForTimeout(200);
  expect((await view(page)).myth).toBeNull();
});

test("the colleague's myth shows above their head in their colour", async ({ page }) => {
  await walkToColleague(page);
  await next(page);
  expect((await view(page)).line).toEqual({ visible: true, color: "#5cc4bb", spans: true, above: true });
});

test("the colleague breathes and blinks while nobody talks", async ({ page }) => {
  const frames = new Set<unknown>();
  for (let i = 0; i < 30; i++) {
    frames.add((await view(page)).colleagueFrame);
    await page.waitForTimeout(100);
  }
  expect(frames.size).toBeGreaterThan(1);
});
