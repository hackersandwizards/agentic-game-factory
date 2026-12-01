import { expect, test } from "@playwright/test";
import { beatEveryone, certificate, loseDuel, start, walkToColleague } from "./play";

test.beforeEach(({ page }) => start(page));

test("exactly 80% does not pass and ranks lower, below a better best kept from before", async ({ page }) => {
  await page.evaluate(() => localStorage.setItem("the-ai-experijens-best", "90"));
  // Twelve duels to win after three to lose, three floors of walking.
  test.setTimeout(300_000);
  await walkToColleague(page);
  for (let duel = 0; duel < 3; duel++) await loseDuel(page);
  // 9 wrong picks so far, 36 right ones to come: 36 of 45 is 80%.
  await beatEveryone(page);
  expect(await certificate(page)).toEqual({
    verdict: "NOT PASSED",
    title: "PROMPT ENGINEER",
    best: "Best 90%, AI Lead",
  });
});
