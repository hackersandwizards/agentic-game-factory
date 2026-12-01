import { expect, test, type Page } from "@playwright/test";
import { open, running, view } from "./play";

/** Holds a finger on button `name` for `ms` through Chrome's touch events, as a thumb on a phone does. */
const hold = async (page: Page, name: string, ms: number) => {
  const box = (await page.getByRole("button", { name }).boundingBox())!;
  const touchPoints = [{ x: box.x + box.width / 2, y: box.y + box.height / 2 }];
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints });
  await page.waitForTimeout(ms);
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
};
const tap = (page: Page, name: string) => page.getByRole("button", { name }).tap();

test("a keyboard player sees no touch buttons", async ({ page }) => {
  await open(page);
  await expect(page.getByRole("button", { name: "talk" })).toBeHidden();
});

test.describe("on a phone", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 844, height: 390 } });

  test("talk starts the game, right walks, talk and pick answer Birte's myth", async ({ page }) => {
    await open(page);
    await tap(page, "talk");
    await running(page, "office");
    await expect.poll(async () => (await view(page)).heroX).toBe(160);

    await hold(page, "right", 300);
    expect((await view(page)).heroX).toBeGreaterThan(160);
    while ((await view(page)).heroX < 250) await hold(page, "right", 300);

    await tap(page, "talk");
    await expect.poll(async () => (await view(page)).chat).toBe(true);
    await tap(page, "down");
    await expect.poll(async () => (await view(page)).highlight).toBe(1);
    await tap(page, "pick");
    await expect.poll(async () => (await view(page)).branch).toBe(1);
    const chosen = (await view(page)).said;
    await tap(page, "talk");
    await expect.poll(async () => (await view(page)).said).not.toBe(chosen);
    await tap(page, "talk");
    await expect.poll(async () => (await view(page)).waiting).toBe(true);
    await tap(page, "pick");
    await expect.poll(async () => (await view(page)).answered).toBe(true);
  });
});
