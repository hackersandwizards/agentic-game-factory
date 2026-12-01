import type Phaser from "phaser";
import { bake, poses } from "./bake";
import { addCharacter } from "./cast";
import { sfx } from "./sound";
import { STEPS } from "./walk";

// Change the rows to redraw him, the legend to recolour him.
const LEGEND: Record<string, string> = {
  c: "#f4b6c8", // cap
  K: "#fcdbe5", // cap, lit
  C: "#d98aa3", // cap band and brim
  s: "#e8b98a", // skin
  S: "#c9966b", // skin, shaded
  o: "#f1ead9", // eye white
  e: "#0b1118", // pupil
  d: "#9c7653", // stubble
  m: "#8b3a2e", // mouth
  t: "#23262d", // T-shirt
  T: "#343841", // T-shirt, lit
  w: "#f1ead9", // skull and bones
  p: "#0e0f13", // trousers
  P: "#1c1e25", // trousers, lit: the belt and a seam
  b: "#f1ead9", // shoes
  B: "#9aa0a8", // soles
};

const HERO = [
  "................................",
  "............cccccccc............",
  "...........cKKKcccccc...........",
  "..........cKKccccccccc..........",
  "..........cKcccccccccc..........",
  "..........cccccccccccc..........",
  "..........ccccccccccccCCCCC.....",
  "..........CCCCCCCCCCCCCCCCCC....",
  "..........Ssssssssssss..........",
  "..........Ssssoesssoes..........",
  ".........sSsssssssssss..........",
  ".........sSssssssssssss.........",
  "..........dsssssssssss..........",
  "..........ddssddddddds..........",
  "..........dddsmmmmmsdd..........",
  "..........dddddddddddd..........",
  "...........dddddddddd...........",
  "............dddddddd............",
  ".............SSssss.............",
  ".............SSssss.............",
  ".......tttttttssssttttttt.......",
  "......tTtttttttttttttttttt......",
  "......tTtttttttttttttttttt......",
  "......tTtttttwwwwwwttttttt......",
  "......tTttttwwwwwwwwtttttt......",
  "......tTttttwttwwttwtttttt......",
  "......SsstttwttwwttwtttssS......",
  "......SsstttwwwttwwwtttssS......",
  "......SssttttwwwwwwttttssS......",
  "......SssttttwtwtwwttttssS......",
  "......SssttwwttttttwwttssS......",
  "......SssttttwwwwwwttttssS......",
  "......SssttwwttttttwwttssS......",
  "......SssttttttttttttttssS......",
  "......sssPPPPPPPPPPPPPPsss......",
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
  ".........bbbbbbb.bbbbbbb........",
  ".........BBBBBBB.BBBBBBB........",
];

/** The walk in frames of the texture "hero": after the frames of `poses` come his two steps. */
const HERO_WALK = [4, 0, 5, 0];

/** Draws the hero into the texture "hero". He faces right. */
export const bakeHero = (scene: Phaser.Scene) =>
  bake(
    scene,
    "hero",
    [...poses(HERO), ...STEPS.map((feet) => [...HERO.slice(0, -feet.length), ...feet])],
    LEGEND,
  );

/** Puts him on the floor at `x` with his walk, "walk", which ticks on each step. */
export function addHero(scene: Phaser.Scene, x: number) {
  const hero = addCharacter(scene, "hero", x);
  scene.anims.create({
    key: "walk",
    frames: HERO_WALK.map((frame) => ({ key: "hero", frame })),
    frameRate: 8,
    repeat: -1,
  });
  // HERO_WALK alternates a step frame with standing: every second frame puts a foot down. The talk and idle
  // animations fire this event too.
  hero.on("animationupdate", (anim: Phaser.Animations.Animation, frame: Phaser.Animations.AnimationFrame) => {
    if (anim.key === "walk" && frame.index % 2 === 1) sfx.step();
  });
  return hero;
}
