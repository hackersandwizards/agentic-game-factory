import { expect, test } from "vitest";
import { judge, outcome, passed, percent, rank, seeded, shuffled, type Myth, type Score } from "./duel";
import { FLOORS } from "./myths";

const [myth] = FLOORS[0].colleagues[0].myths;
const wrong = (myth.right + 1) % myth.comebacks.length;
const fresh = (): Score => ({ you: 0, them: 0, learned: [], right: 0, picks: 0 });

test("the right comeback gives you a point and teaches nothing", () => {
  const score = fresh();
  judge(myth, myth.right, score);
  expect(score).toEqual({ you: 1, them: 0, learned: [], right: 1, picks: 1 });
});

test("a wrong comeback gives them a point and teaches the right one", () => {
  const score = fresh();
  judge(myth, wrong, score);
  expect(score).toEqual({ you: 0, them: 1, learned: [myth.comebacks[myth.right]], right: 0, picks: 1 });
});

test("the same myth missed twice is learned once", () => {
  const score = fresh();
  judge(myth, wrong, score);
  judge(myth, wrong, score);
  expect(score).toEqual({ you: 0, them: 2, learned: [myth.comebacks[myth.right]], right: 0, picks: 2 });
});

test("three points end the duel, for either side", () => {
  expect(outcome({ ...fresh(), you: 2, them: 2 })).toBeNull();
  expect(outcome({ ...fresh(), you: 3, them: 2 })).toBe("won");
  expect(outcome({ ...fresh(), you: 2, them: 3 })).toBe("lost");
});

test("the score is the share of right picks, rounded down, so only no mistakes shows 100%", () => {
  expect(percent({ ...fresh(), right: 0, picks: 0 })).toBeNull();
  expect(percent({ ...fresh(), right: 36, picks: 36 })).toBe(100);
  expect(percent({ ...fresh(), right: 199, picks: 200 })).toBe(99);
  expect(percent({ ...fresh(), right: 1, picks: 3 })).toBe(33);
});

test("more than 80% passes, exactly 80% does not", () => {
  expect(passed({ ...fresh(), right: 37, picks: 45 })).toBe(true);
  expect(passed({ ...fresh(), right: 36, picks: 45 })).toBe(false);
});

test("the rank climbs with the score, and only 100% makes him a consultant", () => {
  const ranks = [100, 99, 81, 80, 61, 60, 41, 40, 0].map(rank);
  expect(ranks).toEqual([
    "AI Consultant",
    "AI Lead",
    "AI Lead",
    "Prompt Engineer",
    "Prompt Engineer",
    "Chatbot Whisperer",
    "Chatbot Whisperer",
    "Prompt Intern",
    "Prompt Intern",
  ]);
});

const { myths } = FLOORS[0].colleagues[0];
/** What a shuffle must keep, in any order: each myth, its right comeback by text, and its four comebacks. */
const contents = (list: Myth[]) =>
  Object.fromEntries(
    list.map((each) => [each.myth, [each.comebacks[each.right], [...each.comebacks].sort()]]),
  );

test("two seeds ask the same myths in another order, each with its right comeback kept", () => {
  const one = shuffled(myths, seeded(1));
  const two = shuffled(myths, seeded(2));
  expect(contents(one)).toEqual(contents(myths));
  expect(contents(two)).toEqual(contents(myths));
  expect(one.map((each) => each.myth)).not.toEqual(two.map((each) => each.myth));
  expect(one.map((each) => each.comebacks)).not.toEqual(myths.map((each) => each.comebacks));
});

test("the same seed shuffles the same way", () => {
  expect(shuffled(myths, seeded(7))).toEqual(shuffled(myths, seeded(7)));
});
