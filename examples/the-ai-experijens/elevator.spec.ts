import { expect, test } from "@playwright/test";
import { start, view, walkToBoss, walkToColleague, walkToLift, winDuel } from "./play";

test.beforeEach(({ page }) => start(page));

test("the elevator stays closed until the VP is beaten, then rides up, and down at any time", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await walkToLift(page);
  await page.keyboard.press("ArrowUp");
  await page.waitForTimeout(200);
  expect(await view(page)).toMatchObject({ floor: 1, liftOpen: false });

  await walkToColleague(page);
  await winDuel(page);
  await walkToBoss(page);
  await winDuel(page);
  expect((await view(page)).liftOpen).toBe(true);

  await walkToLift(page);
  await page.keyboard.press("ArrowUp");
  await expect.poll(async () => (await view(page)).floor).toBe(2);
  await page.keyboard.press("ArrowDown");
  await expect.poll(async () => (await view(page)).floor).toBe(1);
});
