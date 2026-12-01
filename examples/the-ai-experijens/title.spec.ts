import { expect, test } from "@playwright/test";
import { enter, open, titleView, view } from "./play";

test("the title shows the name and no best yet, and Space puts him on floor 1", async ({ page }) => {
  await open(page);
  expect(await titleView(page)).toMatchObject({ name: "THE AI EXPERIJENS", best: null });
  await enter(page);
  expect(await view(page)).toMatchObject({ heroX: 160, floor: 1 });
});

test("the title shows this browser's best and its rank", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("the-ai-experijens-best", "87"));
  await open(page);
  expect((await titleView(page)).best).toBe("Best 87%, AI Lead");
});
