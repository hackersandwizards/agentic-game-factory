import type Phaser from "phaser";

// One letter is one pixel, "." is empty. Change the rows to redraw him, the legend to recolour him.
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
  "......tTttt..wwwwww..ttttt......",
  "......tTttt.wwwwwwww.ttttt......",
  "......tTttt.wttwwttw.ttttt......",
  "......Ssstt.wttwwttw.ttssS......",
  "......Ssstt.wwwttwww.ttssS......",
  "......Ssstt..wwwwww..ttssS......",
  "......Ssstt..wtwtww..ttssS......",
  "......Sssttww......wwttssS......",
  "......Ssstt..wwwwww..ttssS......",
  "......Sssttww......wwttssS......",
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

/** Draws the hero into the texture "hero", once per game. He faces right. */
export function bakeHero(scene: Phaser.Scene) {
  if (scene.textures.exists("hero")) return;
  const texture = scene.textures.createCanvas("hero", HERO[0].length, HERO.length)!;
  const ctx = texture.getContext();
  HERO.forEach((row, y) =>
    Array.from(row).forEach((char, x) => {
      if (!LEGEND[char]) return;
      ctx.fillStyle = LEGEND[char];
      ctx.fillRect(x, y, 1, 1);
    }),
  );
  texture.refresh();
}
