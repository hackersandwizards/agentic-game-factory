import { expect, test } from "@playwright/test";
import { CHATS } from "./chat";
import { FLOORS } from "./myths";
import { chatThrough, start, view, walkToColleague } from "./play";

test.beforeEach(({ page }) => start(page));

for (const branch of [0, 1]) {
  test(`the colleague's chat takes choice ${branch}, hears its reply and merges into the same duel`, async ({
    page,
  }) => {
    await walkToColleague(page);
    await page.keyboard.press("Space");
    await expect.poll(async () => (await view(page)).chat).toBe(true);
    expect(await view(page)).toMatchObject({ myth: null, said: CHATS.birte.opener, branch: -1 });
    expect(await chatThrough(page, branch)).toBe(CHATS.birte.choices[branch].reply);
    const myths = FLOORS[0].colleagues[0].myths.map(({ myth }) => myth);
    await expect.poll(async () => myths.includes((await view(page)).myth ?? "")).toBe(true);
    expect(await view(page)).toMatchObject({ chat: false, waiting: true, you: 0, them: 0 });
  });
}

test("the chat waits for space: no timer moves it on", async ({ page }) => {
  await walkToColleague(page);
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).chat).toBe(true);
  await page.keyboard.press("Enter");
  await expect.poll(async () => (await view(page)).branch).toBe(0);
  await page.keyboard.press("Space");
  await expect.poll(async () => (await view(page)).said).toBe(CHATS.birte.choices[0].reply);
  await page.waitForTimeout(2500);
  expect(await view(page)).toMatchObject({ chat: true, myth: null, said: CHATS.birte.choices[0].reply });
});
