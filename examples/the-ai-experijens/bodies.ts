/**
 * The bottom 33 rows of a 32x48 character, from the neck down: top `c`/`C` (lit), collar or strings `w`, tie `t`,
 * trousers `p`/`P`, bare legs or tights `l`, shoes `b`, soles `B`, hands `s`/`S`. Row 19 here is the belt, row 34 of
 * the whole grid, where `poses` breathes.
 */
/** A lit edge on the left, a plain top to the right. */
const PLAIN = "......cCcccccccccccccccccc......";
/** The arms ending in hands at both sides. */
const ARMS = "......SssccccccccccccccssS......";

const SUIT = [
  ".......ccccccwsssswcccccc.......",
  ...Array<string>(11).fill("......cCccccccwttwcccccccc......"),
  ...Array<string>(2).fill(PLAIN),
  ...Array<string>(5).fill(ARMS),
];

const SWEATER_TOP = [
  ".......cccccccssssccccccc.......",
  ...Array<string>(13).fill(PLAIN),
  ...Array<string>(5).fill(ARMS),
];

const TROUSERS = [
  "......sssppppppppppppppsss......",
  ...Array<string>(3).fill(".........pPpppppppppppp........."),
  ...Array<string>(7).fill(".........pPpppp..pppppp........."),
  ".........bbbbbb..bbbbbb.........",
  "........bbbbbbb.bbbbbbb.........",
  "........BBBBBBB.BBBBBBB.........",
];

const HOODIE = [
  ".......ccccccwsssswcccccc.......",
  ...Array<string>(4).fill("......cCcccccwccccwccccccc......"),
  ...Array<string>(4).fill(PLAIN),
  "......cCccCCCCCCCCCCcccccc......",
  ...Array<string>(4).fill(PLAIN),
  ...Array<string>(5).fill(ARMS),
];

const SKIRT = [
  "......sssccccccccccccccsss......",
  ...Array<string>(2).fill(".........cCcccccccccccc........."),
  ...Array<string>(2).fill("........cCcccccccccccccc........"),
  ...Array<string>(2).fill(".......cCcccccccccccccccc......."),
  ".......cccccccccccccccccc.......",
  ...Array<string>(3).fill("..........llll....llll.........."),
  ...TROUSERS.slice(11),
];

export const BODIES = {
  suit: [...SUIT, ...TROUSERS],
  sweater: [...SWEATER_TOP, ...TROUSERS],
  hoodie: [...HOODIE, ...TROUSERS],
  dress: [...SWEATER_TOP, ...SKIRT],
};
export type Body = keyof typeof BODIES;
