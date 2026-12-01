import { expect, type Page } from "@playwright/test";
import { STAFF } from "./staff";

export const view = (page: Page) =>
  page.evaluate(() => {
    const { game } = window as unknown as { game: { scene: { getScene(key: string): unknown } } };
    const office = game.scene.getScene("office") as {
      hero: { x: number; frame: { name: string | number } };
      colleague: { x: number; y: number; height: number; frame: { name: string | number } };
      chat: object | null;
      branch: number;
      speech: {
        line: {
          text: string;
          visible: boolean;
          style: { color: string };
          getBounds(): { left: number; right: number; bottom: number };
        };
      };
      duel: { myth: string; comebacks: string[]; right: number } | null;
      highlight: number;
      answered: boolean;
      score: { you: number; them: number; learned: string[] };
      outcome: string | null;
      locked: boolean;
      won: boolean;
      floor: number;
      liftOpen: boolean;
      scorecard: { rate: { text: string } };
    };
    const bounds = office.speech.line.getBounds();
    return {
      heroX: office.hero.x,
      heroFrame: office.hero.frame.name,
      colleagueFrame: office.colleague.frame.name,
      line: {
        visible: office.speech.line.visible,
        color: office.speech.line.style.color,
        spans: bounds.left <= office.colleague.x && office.colleague.x <= bounds.right,
        above: bounds.bottom <= office.colleague.y - office.colleague.height,
      },
      myth: office.duel?.myth ?? null,
      comebacks: office.duel?.comebacks.length ?? 0,
      highlighted: office.duel?.comebacks[office.highlight] ?? null,
      highlight: office.highlight,
      right: office.duel?.right ?? -1,
      answered: office.answered,
      waiting: office.duel !== null && !office.answered,
      you: office.score.you,
      them: office.score.them,
      learned: office.score.learned.length,
      outcome: office.outcome,
      locked: office.locked,
      won: office.won,
      floor: office.floor + 1,
      liftOpen: office.liftOpen,
      chat: office.chat !== null,
      branch: office.branch,
      said: office.speech.line.text,
      rate: office.scorecard.rate.text,
    };
  });

/** The certificate's lines tests read, each `undefined` until the game is won. */
export const certificate = (page: Page) =>
  page.evaluate(() => {
    const { game } = window as unknown as { game: { scene: { getScene(key: string): unknown } } };
    type Line = { text: string } | null;
    const { scorecard } = game.scene.getScene("office") as {
      scorecard: { title: Line; best: Line; verdict: Line };
    };
    return { title: scorecard.title?.text, best: scorecard.best?.text, verdict: scorecard.verdict?.text };
  });

export const walk = async (page: Page, key: "ArrowLeft" | "ArrowRight", arrived: (x: number) => boolean) => {
  await page.keyboard.down(key);
  await expect
    .poll(async () => arrived((await view(page)).heroX), { intervals: [50], timeout: 10_000 })
    .toBe(true);
  await page.keyboard.up(key);
};
/** Walks him until he stands within talking range of `x`, from whichever side he is on. */
export const walkTo = async (page: Page, x: number) => {
  const near = (at: number) => Math.abs(at - x) <= 30;
  const { heroX } = await view(page);
  if (!near(heroX)) await walk(page, heroX < x ? "ArrowRight" : "ArrowLeft", near);
};
export const walkToColleague = (page: Page) => walk(page, "ArrowRight", (x) => x > 245);
export const walkToBoss = (page: Page) => walk(page, "ArrowRight", (x) => x > 405);
export const walkToLift = (page: Page) => walk(page, "ArrowLeft", (x) => x < 40);

/** Holds the right arrow for a moment and reads how far he got. */
export const pushRight = async (page: Page) => {
  const { heroX } = await view(page);
  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(300);
  await page.keyboard.up("ArrowRight");
  return (await view(page)).heroX - heroX;
};

/** Moves the highlight down to panel line `line` and presses Return on it. */
const confirm = async (page: Page, line: number) => {
  for (let step = 0; step < line; step++) await page.keyboard.press("ArrowDown");
  await expect.poll(async () => (await view(page)).highlight).toBe(line);
  await page.keyboard.press("Enter");
};

/** Confirms the right comeback of the open myth, or the one below it, and waits for the exchange to be counted. */
export const pick = async (page: Page, wrong: boolean) => {
  const { right } = await view(page);
  await confirm(page, wrong ? (right + 1) % 4 : right);
  await expect.poll(async () => (await view(page)).answered).toBe(true);
};

/** Picks `branch` in the open chat, Space hears the reply and Space again starts the duel; returns the reply heard. */
export const chatThrough = async (page: Page, branch: number) => {
  await confirm(page, branch);
  await expect.poll(async () => (await view(page)).branch).toBe(branch);
  const chosen = (await view(page)).said;
  let heard = chosen;
  await page.keyboard.press("Space");
  await expect.poll(async () => (heard = (await view(page)).said)).not.toBe(chosen);
  await page.keyboard.press("Space");
  return heard;
};

/** Opens the duel, through the chat at a first meeting, or goes on to the next myth, and waits until that myth waits for a pick. */
export const next = async (page: Page) => {
  await page.keyboard.press("Space");
  let chat = false;
  await expect
    .poll(async () => {
      const state = await view(page);
      chat = state.chat;
      return state.waiting || chat;
    })
    .toBe(true);
  if (chat) await chatThrough(page, 0);
  await expect.poll(async () => (await view(page)).waiting).toBe(true);
};

/** Waits for a decided duel to close by itself: a Space here could come after the close and open the next duel. */
export const closed = (page: Page) =>
  expect.poll(async () => (await view(page)).myth, { timeout: 3000 }).toBeNull();

/** Wins the duel with whoever stands in talking range, and closes it. */
export const winDuel = async (page: Page) => {
  for (let point = 0; point < 3; point++) {
    await next(page);
    await pick(page, false);
  }
  await closed(page);
};

/** Loses the duel with whoever stands in talking range, with three wrong picks, and closes it. */
export const loseDuel = async (page: Page) => {
  for (let point = 0; point < 3; point++) {
    await next(page);
    await pick(page, true);
  }
  await closed(page);
};

/** Beats everyone, floor by floor and each boss last, riding up between floors, until the game is won. */
export const beatEveryone = async (page: Page) => {
  for (const [floor, posts] of STAFF.entries()) {
    for (const post of posts) {
      await walkTo(page, post.x);
      await winDuel(page);
    }
    if (floor === STAFF.length - 1) break;
    await walkToLift(page);
    await page.keyboard.press("ArrowUp");
    await expect.poll(async () => (await view(page)).floor).toBe(floor + 2);
  }
  await expect.poll(async () => (await view(page)).won).toBe(true);
};

type Scenes = { game?: { scene: { getScene(key: string): unknown; isActive(key: string): boolean } } };

/** Waits until scene `key` runs: `isActive` turns true once its create() has run, so its parts exist. */
export const running = (page: Page, key: "title" | "office") =>
  page.waitForFunction((key) => (window as unknown as Scenes).game?.scene.isActive(key), key);

/** The title's lines: its name, and this browser's best, `null` while none is kept. */
export const titleView = (page: Page) =>
  page.evaluate(() => {
    type Line = { text: string; visible: boolean };
    const { name, best } = (window as unknown as Scenes).game!.scene.getScene("title") as {
      name: Line;
      best: Line;
    };
    return { name: name.text, best: best.visible ? best.text : null };
  });

/** Opens the game, with `seed` fixing the order of myths and comebacks, and waits for the title. */
export const open = async (page: Page, seed?: number) => {
  await page.goto(`/examples/the-ai-experijens/${seed === undefined ? "" : `?seed=${seed}`}`);
  await running(page, "title");
};

/** Presses Space on the title and waits until he stands at his start. */
export const enter = async (page: Page) => {
  await page.keyboard.press("Space");
  await running(page, "office");
  await expect.poll(async () => (await view(page)).heroX).toBe(160);
};

/** Opens the game and enters it from the title. */
export const start = async (page: Page, seed?: number) => {
  await open(page, seed);
  await enter(page);
};
