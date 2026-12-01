import { expect, test } from "vitest";
import { readBest } from "./best";

test("a kept best that is missing or not a score reads as a fresh start", () => {
  expect(readBest("87")).toBe(87);
  for (const kept of [null, "", "abc", "-5", "101", "12.5"]) expect(readBest(kept)).toBe(0);
});
