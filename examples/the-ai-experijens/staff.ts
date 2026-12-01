import type { Character } from "./cast";
import type { Myth } from "./duel";
import { FLOORS } from "./myths";
import { BOSS_X, COLLEAGUE_X } from "./place";

/** Someone who duels him: who they are, where they stand on their floor, and the myths they ask. */
export interface Post {
  key: Character;
  x: number;
  myths: Myth[];
  boss: boolean;
}

const boss = (floor: number, key: Character): Post => ({
  key,
  x: BOSS_X,
  myths: FLOORS[floor].boss.myths,
  boss: true,
});

/**
 * Who stands where, floor by floor from the bottom. Until quest 15 moves the cast in, floor 1 has one colleague, who
 * asks Birte's myths, and floors 2 and 3 only their boss.
 */
export const STAFF: Post[][] = [
  [{ key: "colleague", x: COLLEAGUE_X, myths: FLOORS[0].colleagues[0].myths, boss: false }, boss(0, "vp")],
  [boss(1, "cpto")],
  [boss(2, "ceo")],
];
