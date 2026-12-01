import { expect, test } from "@playwright/test";
import { beatEveryone, loseDuel, start, view, walkToColleague } from "./play";

test.beforeEach(({ page }) => start(page));

test("exactly 80% does not pass: three lost duels, then every duel won", async ({ page }) => {
  // Twelve duels to win after three to lose, three floors of walking.
  test.setTimeout(300_000);
  await walkToColleague(page);
  for (let duel = 0; duel < 3; duel++) await loseDuel(page);
  // 9 wrong picks so far, 36 right ones to come: 36 of 45 is 80%.
  await beatEveryone(page);
  expect(await view(page)).toMatchObject({ verdict: "NOT PASSED" });
});
