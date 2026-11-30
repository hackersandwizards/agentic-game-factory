import type Phaser from "phaser";
import { bake, poses } from "./bake";

const LEGEND: Record<string, string> = {
  h: "#1a1410", // hair
  H: "#3a2c22", // hair, lit
  s: "#f0c8a0", // skin
  S: "#cf9f78", // skin, shaded
  o: "#f1ead9", // eye white
  e: "#0b1118", // pupil
  m: "#8b3a2e", // mouth
  g: "#2fa39a", // sweater
  G: "#5cc4bb", // sweater, lit
  j: "#1f2a44", // jeans
  J: "#33436b", // jeans, lit
  b: "#f59e0b", // sneakers
  B: "#0b1118", // soles
};

const COLLEAGUE = [
  "................................",
  "...........hhhhhhhhhh...........",
  "..........hhHHHhhhhhhh..........",
  ".........hhHHhhhhhhhhhh.........",
  ".........hhhhhhhhhhhhhh.........",
  ".........hhsssssssshhhh.........",
  ".........hsssssssssshhh.........",
  ".........hseosssoessShh.........",
  ".........hsssssssssSShh.........",
  "........sssssssssssSShh.........",
  ".........hssmmmsssssShh.........",
  ".........hhsssssssssShh.........",
  ".........hhhssssssshhhh.........",
  ".........hhhhSSsssshhhh.........",
  ".........hhhhSSsssshhhh.........",
  ".......gggggggssssggggggg.......",
  "......gGgggggggggggggggggg......",
  "......gGgggggggggggggggggg......",
  "......gGgggggggggggggggggg......",
  "......gGgggggggggggggggggg......",
  "......gGgggggggggggggggggg......",
  "......gGgggggggggggggggggg......",
  "......gGgggggggggggggggggg......",
  "......gGgggggggggggggggggg......",
  "......gGgggggggggggggggggg......",
  "......gGgggggggggggggggggg......",
  "......gGgggggggggggggggggg......",
  "......gGgggggggggggggggggg......",
  "......gGgggggggggggggggggg......",
  "......SssggggggggggggggssS......",
  "......SssggggggggggggggssS......",
  "......SssggggggggggggggssS......",
  "......SssggggggggggggggssS......",
  "......SssggggggggggggggssS......",
  "......sssjjjjjjjjjjjjjjsss......",
  ".........jJjjjjjjjjjjjj.........",
  ".........jJjjjjjjjjjjjj.........",
  ".........jJjjjjjjjjjjjj.........",
  ".........jJjjjj..jjjjjj.........",
  ".........jJjjjj..jjjjjj.........",
  ".........jJjjjj..jjjjjj.........",
  ".........jJjjjj..jjjjjj.........",
  ".........jJjjjj..jjjjjj.........",
  ".........jJjjjj..jjjjjj.........",
  ".........jJjjjj..jjjjjj.........",
  ".........bbbbbb..bbbbbb.........",
  "........bbbbbbb.bbbbbbb.........",
  "........BBBBBBB.BBBBBBB.........",
];

/** Draws the colleague into the texture "colleague", in the frames of `poses`. They face left, towards the open space. */
export const bakeColleague = (scene: Phaser.Scene) => bake(scene, "colleague", poses(COLLEAGUE), LEGEND);
