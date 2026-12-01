import type { Opponent } from "./cast";
import type { Myth } from "./duel";
import { FLOORS } from "./myths";
import { BOSS_X, COLLEAGUE_X } from "./place";

/** Someone who duels him: who they are, where they stand on their floor, and the myths they ask. */
export interface Post {
  key: Opponent;
  x: number;
  myths: Myth[];
  boss: boolean;
}

/** Where each person in the floor files stands, by their `name` there, and the key of their texture and chat. */
const SPOTS: Record<string, { key: Opponent; x: number }> = {
  Birte: { key: "birte", x: COLLEAGUE_X },
  Okan: { key: "okan", x: 80 },
  Frauke: { key: "frauke", x: 570 },
  Ronja: { key: "vp", x: BOSS_X },
  Lasse: { key: "lasse", x: 100 },
  Priya: { key: "priya", x: COLLEAGUE_X },
  Torben: { key: "torben", x: 530 },
  Dagmar: { key: "cpto", x: BOSS_X },
  Henrike: { key: "henrike", x: 100 },
  Jannik: { key: "jannik", x: COLLEAGUE_X },
  Sven: { key: "sven", x: 590 },
  Konrad: { key: "ceo", x: BOSS_X },
};

function post({ name, myths }: { name: string; myths: Myth[] }, boss: boolean): Post {
  if (!Object.hasOwn(SPOTS, name)) throw new Error(`${name} has no spot in SPOTS.`);
  return { ...SPOTS[name], myths, boss };
}

/** Who stands where, floor by floor from the bottom: the three colleagues, then the boss. */
export const STAFF: Post[][] = FLOORS.map(({ colleagues, boss }) => [
  ...colleagues.map((colleague) => post(colleague, false)),
  post(boss, true),
]);
