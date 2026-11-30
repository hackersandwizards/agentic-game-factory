import { expect, test } from "vitest";
import { CHATS } from "./chat";

const LINE = 38;

test.each(Object.entries(CHATS))("the %s's chat fits the screen", (_name, chat) => {
  expect(chat.opener.length).toBeLessThanOrEqual(2 * LINE);
  expect(chat.choices.length).toBeGreaterThanOrEqual(2);
  expect(chat.choices.length).toBeLessThanOrEqual(4);
  for (const { say, reply } of chat.choices) {
    expect(say.length).toBeLessThan(LINE);
    expect(reply.length).toBeLessThanOrEqual(2 * LINE);
  }
});
