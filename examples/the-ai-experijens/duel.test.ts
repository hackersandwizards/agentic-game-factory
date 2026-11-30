import { expect, test } from "vitest";
import { judge, outcome, type Score } from "./duel";
import { FLOORS } from "./myths";

const [myth] = FLOORS[0].colleagues[0].myths;
const wrong = (myth.right + 1) % myth.comebacks.length;
const fresh = (): Score => ({ you: 0, them: 0, learned: [] });

test("the right comeback gives you a point and teaches nothing", () => {
  const score = fresh();
  judge(myth, myth.right, score);
  expect(score).toEqual({ you: 1, them: 0, learned: [] });
});

test("a wrong comeback gives them a point and teaches the right one", () => {
  const score = fresh();
  judge(myth, wrong, score);
  expect(score).toEqual({ you: 0, them: 1, learned: [myth.comebacks[myth.right]] });
});

test("the same myth missed twice is learned once", () => {
  const score = fresh();
  judge(myth, wrong, score);
  judge(myth, wrong, score);
  expect(score).toEqual({ you: 0, them: 2, learned: [myth.comebacks[myth.right]] });
});

test("three points end the duel, for either side", () => {
  expect(outcome({ you: 2, them: 2, learned: [] })).toBeNull();
  expect(outcome({ you: 3, them: 2, learned: [] })).toBe("won");
  expect(outcome({ you: 2, them: 3, learned: [] })).toBe("lost");
});
