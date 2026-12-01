import { expect, test } from "@playwright/test";
import { start, view, walkTo, walkToLift, winDuel } from "./play";
import { STAFF } from "./staff";

test.beforeEach(({ page }) => start(page));

test("the elevator stays closed until the VP is beaten after her floor, then rides up, and down at any time", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await walkToLift(page);
  await page.keyboard.press("ArrowUp");
  await page.waitForTimeout(200);
  expect(await view(page)).toMatchObject({ floor: 1, liftOpen: false });

  for (const post of STAFF[0]) {
    await walkTo(page, post.x);
    await winDuel(page);
  }
  expect((await view(page)).liftOpen).toBe(true);

  await walkToLift(page);
  await page.keyboard.press("ArrowUp");
  await expect.poll(async () => (await view(page)).floor).toBe(2);
  await page.keyboard.press("ArrowDown");
  await expect.poll(async () => (await view(page)).floor).toBe(1);
});
