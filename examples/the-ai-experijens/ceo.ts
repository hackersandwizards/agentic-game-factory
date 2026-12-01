import type Phaser from "phaser";
import { bake, poses } from "./bake";

const LEGEND: Record<string, string> = {
  h: "#8a8f98", // hair
  H: "#c3c7cd", // hair, lit
  s: "#f0c8a0", // skin
  S: "#cf9f78", // skin, shaded
  o: "#f1ead9", // eye white
  e: "#0b1118", // pupil
  m: "#8b3a2e", // mouth
  r: "#8b3a2e", // suit
  R: "#b0503f", // suit, lit
  w: "#f1ead9", // shirt
  t: "#f59e0b", // tie
  p: "#6e2c23", // trousers
  P: "#8b3a2e", // trousers, lit
  b: "#0b1118", // shoes
  B: "#3a2c22", // soles
};

const CEO = [
  "................................",
  "...........hhhhhhhhhh...........",
  "..........hhHHHhhhhhhh..........",
  ".........hhHHhhhhhhhhhh.........",
  ".........hsssssssssshhh.........",
  ".........sssssssssssshh.........",
  ".........sssssssssssshh.........",
  ".........sseosssoessSss.........",
  ".........ssssssssssSSss.........",
  "........sssssssssssSSss.........",
  ".........sssmmmsssssSss.........",
  ".........ssssssssssSSs..........",
  "..........ssssssssSS............",
  ".............SSssss.............",
  ".............SSssss.............",
  ".......rrrrrrwsssswrrrrrr.......",
  "......rRrrrrrrwttwrrrrrrrr......",
  "......rRrrrrrrwttwrrrrrrrr......",
  "......rRrrrrrrwttwrrrrrrrr......",
  "......rRrrrrrrwttwrrrrrrrr......",
  "......rRrrrrrrwttwrrrrrrrr......",
  "......rRrrrrrrwttwrrrrrrrr......",
  "......rRrrrrrrwttwrrrrrrrr......",
  "......rRrrrrrrwttwrrrrrrrr......",
  "......rRrrrrrrwttwrrrrrrrr......",
  "......rRrrrrrrwttwrrrrrrrr......",
  "......rRrrrrrrwttwrrrrrrrr......",
  "......rRrrrrrrrrrrrrrrrrrr......",
  "......rRrrrrrrrrrrrrrrrrrr......",
  "......SssrrrrrrrrrrrrrrssS......",
  "......SssrrrrrrrrrrrrrrssS......",
  "......SssrrrrrrrrrrrrrrssS......",
  "......SssrrrrrrrrrrrrrrssS......",
  "......SssrrrrrrrrrrrrrrssS......",
  "......sssppppppppppppppsss......",
  ".........pPpppppppppppp.........",
  ".........pPpppppppppppp.........",
  ".........pPpppppppppppp.........",
  ".........pPpppp..pppppp.........",
  ".........pPpppp..pppppp.........",
  ".........pPpppp..pppppp.........",
  ".........pPpppp..pppppp.........",
  ".........pPpppp..pppppp.........",
  ".........pPpppp..pppppp.........",
  ".........pPpppp..pppppp.........",
  ".........bbbbbb..bbbbbb.........",
  "........bbbbbbb.bbbbbbb.........",
  "........BBBBBBB.BBBBBBB.........",
];

/**
 * Draws the CEO into the texture `key`, in the frames of `poses`. He faces left, towards the open space. Until quest
 * 15 draws them, the VP and the CPTO wear his drawing under their own keys.
 */
export const bakeCeo = (scene: Phaser.Scene, key = "ceo") => bake(scene, key, poses(CEO), LEGEND);
