import { expect, test, type Page } from "@playwright/test";
import { CHATS } from "./chat";
import { certificate, pushRight, running, start, titleView, view, walkTo, walkToLift, winDuel } from "./play";
import { STAFF } from "./staff";

const SEED = 1;
test.beforeEach(({ page }) => start(page, SEED));

/** Everyone's myths and comebacks in this run's order. */
const order = (page: Page) =>
  page.evaluate(() => {
    const { game } = window as unknown as { game: { scene: { getScene(key: string): unknown } } };
    const { people } = game.scene.getScene("office") as { people: { myths: object[] }[] };
    return JSON.stringify(people.map(({ myths }) => myths));
  });

test("the same seed replays the same order of myths and comebacks", async ({ page }) => {
  const first = await order(page);
  await start(page, SEED);
  expect(await order(page)).toBe(first);
});

test("autopilot: everyone opens their own chat, each boss only after their floor, and beating them all wins and Space returns to the title", async ({
  page,
}) => {
  // Twelve duels with a chat each, three floors of walking.
  test.setTimeout(240_000);
  for (const [floor, posts] of STAFF.entries()) {
    // STAFF lists each floor's boss last.
    const boss = posts.at(-1)!;
    await walkTo(page, boss.x);
    await page.keyboard.press("Space");
    await expect.poll(async () => (await view(page)).locked).toBe(true);
    expect(await pushRight(page)).toBe(0);
    await page.keyboard.press("Space");
    await expect.poll(async () => (await view(page)).locked).toBe(false);

    for (const post of posts) {
      await walkTo(page, post.x);
      await page.keyboard.press("Space");
      await expect.poll(async () => (await view(page)).said).toBe(CHATS[post.key].opener);
      await winDuel(page);
    }
    if (floor === STAFF.length - 1) break;
    expect((await view(page)).won).toBe(false);
    await walkToLift(page);
    await page.keyboard.press("ArrowUp");
    await expect.poll(async () => (await view(page)).floor).toBe(floor + 2);
  }
  await expect.poll(async () => (await view(page)).won).toBe(true);
  expect(await certificate(page)).toEqual({
    verdict: "PASSED",
    title: "AI CONSULTANT",
    best: "Best 100%, AI Consultant",
  });
  expect(await pushRight(page)).toBe(0);
  // Space reloads the page, so the title reads the best back from storage.
  await Promise.all([page.waitForEvent("load"), page.keyboard.press("Space")]);
  await running(page, "title");
  expect((await titleView(page)).best).toBe("Best 100%, AI Consultant");
});
