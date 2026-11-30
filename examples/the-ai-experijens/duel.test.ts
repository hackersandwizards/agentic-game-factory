import { expect, test } from "vitest";
import { CEO_MYTHS, judge, MYTHS, outcome, type Score } from "./duel";

const [myth] = MYTHS;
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

test("the CEO asks his own myths, each answered by a comeback the colleague's myths teach", () => {
  const taught = MYTHS.map((myth) => myth.comebacks[myth.right]);
  for (const myth of CEO_MYTHS) {
    expect(MYTHS.map((colleague) => colleague.myth)).not.toContain(myth.myth);
    expect(taught).toContain(myth.comebacks[myth.right]);
  }
});
