import { expect, test, type Page } from "@playwright/test";
import { closed, next, pick, start, walkToColleague } from "./play";

/** The sound state the game exposes: the last effect played and whether M muted it. */
const heard = (page: Page) =>
  page.evaluate(() => {
    const { game } = window as unknown as { game: { scene: { getScene(key: string): unknown } } };
    const { jukebox } = game.scene.getScene("office") as { jukebox: { last: string; muted: boolean } };
    return { last: jukebox.last, muted: jukebox.muted };
  });

test.beforeEach(({ page }) => start(page));

test("a wrong pick buzzes, a right pick chimes, a won duel plays the jingle", async ({ page }) => {
  await walkToColleague(page);
  await next(page);
  await pick(page, true);
  await expect.poll(async () => (await heard(page)).last).toBe("wrong");
  for (let point = 0; point < 3; point++) {
    await next(page);
    await pick(page, false);
    expect((await heard(page)).last).toBe("right");
  }
  await closed(page);
  expect((await heard(page)).last).toBe("jingle");
});

test("M mutes, and the mute survives a reload", async ({ page }) => {
  expect((await heard(page)).muted).toBe(false);
  await page.keyboard.press("m");
  await expect.poll(async () => (await heard(page)).muted).toBe(true);
  await page.reload();
  await page.waitForFunction(() => "game" in window);
  await expect.poll(async () => (await heard(page)).muted).toBe(true);
  await page.keyboard.press("m");
  await expect.poll(async () => (await heard(page)).muted).toBe(false);
});

test("he ticks while he walks, never while he stands or speaks", async ({ page }) => {
  await walkToColleague(page);
  expect((await heard(page)).last).toBe("step");
  await next(page);
  await pick(page, true);
  // His comeback shows for REPLY_DELAY 1.2 s while his mouth moves.
  await page.waitForTimeout(1000);
  expect((await heard(page)).last).toBe("wrong");
});
