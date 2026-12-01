import type Phaser from "phaser";
import { bake, poses } from "./bake";
import { BODIES, type Body } from "./bodies";
import type { Opponent } from "./cast";
import { glasses, HEADS, type Head } from "./heads";
import { BRICK, NIGHT, WHITE } from "./place";

const EYES = { o: WHITE, e: NIGHT, m: BRICK, k: NIGHT };
const LIGHT = { s: "#f0c8a0", S: "#cf9f78" };
const MEDIUM = { s: "#d9a070", S: "#b07a4e" };
const DARK = { s: "#9a643e", S: "#7a4a2a" };

/** One person: a head and a body from the parts, and the colours of the letters in them. */
interface Look {
  head: Head;
  body: Body;
  glasses?: boolean;
  colours: Record<string, string>;
}

/** Everyone who duels him, all invented, facing left towards the elevator. */
const LOOKS: Record<Opponent, Look> = {
  birte: {
    head: "long",
    body: "sweater",
    colours: {
      ...LIGHT,
      h: "#1a1410",
      H: "#3a2c22",
      c: "#2fa39a",
      C: "#5cc4bb",
      p: "#1f2a44",
      P: "#33436b",
      b: "#f59e0b",
      B: "#0b1118",
    },
  },
  okan: {
    head: "beard",
    body: "hoodie",
    colours: {
      ...MEDIUM,
      h: "#2a1d14",
      c: "#c8642e",
      C: "#e88a50",
      w: "#f1ead9",
      p: "#3a3f4a",
      P: "#565c6a",
      b: "#f1ead9",
      B: "#0b1118",
    },
  },
  frauke: {
    head: "bun",
    body: "dress",
    colours: {
      ...LIGHT,
      h: "#c89a5a",
      H: "#f0d6a8",
      c: "#5f8f4a",
      C: "#86b86a",
      l: "#3a2c22",
      b: "#6e2c23",
      B: "#0b1118",
    },
  },
  vp: {
    head: "ponytail",
    body: "suit",
    colours: {
      ...LIGHT,
      h: "#a8452a",
      H: "#d0683e",
      c: "#2e4a8a",
      C: "#4a6fb8",
      w: "#f1ead9",
      t: "#8fb8e8",
      p: "#1f2a44",
      P: "#2e4a8a",
      b: "#0b1118",
      B: "#3a2c22",
    },
  },
  lasse: {
    head: "short",
    body: "sweater",
    colours: {
      ...LIGHT,
      h: "#d0a848",
      H: "#f5dc90",
      c: "#b8902a",
      C: "#dcb44a",
      p: "#3a4a6a",
      P: "#52648a",
      b: "#f1ead9",
      B: "#0b1118",
    },
  },
  priya: {
    head: "long",
    body: "dress",
    colours: {
      ...DARK,
      h: "#120e0c",
      H: "#2e2420",
      c: "#a8304a",
      C: "#d04c66",
      l: "#0b1118",
      b: "#3a2c22",
      B: "#0b1118",
    },
  },
  torben: {
    head: "curly",
    body: "hoodie",
    glasses: true,
    colours: {
      ...LIGHT,
      h: "#5a3a22",
      H: "#7a5232",
      c: "#4a6a3a",
      C: "#6e9452",
      w: "#f1ead9",
      p: "#1f2a44",
      P: "#33436b",
      b: "#9aa0a8",
      B: "#0b1118",
    },
  },
  cpto: {
    head: "bun",
    body: "suit",
    colours: {
      ...LIGHT,
      h: "#9aa0a8",
      H: "#c3c7cd",
      c: "#5a3a8a",
      C: "#7a56b0",
      w: "#f1ead9",
      t: "#c9a0e8",
      p: "#3a2a5a",
      P: "#5a3a8a",
      b: "#0b1118",
      B: "#3a2c22",
    },
  },
  henrike: {
    head: "ponytail",
    body: "suit",
    colours: {
      ...LIGHT,
      h: "#6e4a2a",
      H: "#94683e",
      c: "#b84a3a",
      C: "#e0705a",
      w: "#f1ead9",
      t: "#f1ead9",
      p: "#3a2622",
      P: "#5a3a32",
      b: "#0b1118",
      B: "#3a2c22",
    },
  },
  jannik: {
    head: "short",
    body: "sweater",
    glasses: true,
    colours: {
      ...DARK,
      h: "#0e0c0a",
      H: "#2a2622",
      c: "#2e7fa8",
      C: "#4aa6cc",
      p: "#2a2a2e",
      P: "#44444a",
      b: "#f1ead9",
      B: "#0b1118",
    },
  },
  sven: {
    head: "long",
    body: "hoodie",
    colours: {
      ...LIGHT,
      h: "#b88a40",
      H: "#e8c878",
      c: "#3a3a44",
      C: "#5a5a68",
      w: "#d9b382",
      p: "#1f2a44",
      P: "#33436b",
      b: "#6e2c23",
      B: "#0b1118",
    },
  },
  ceo: {
    head: "short",
    body: "suit",
    colours: {
      ...LIGHT,
      h: "#8a8f98",
      H: "#c3c7cd",
      c: "#8b3a2e",
      C: "#b0503f",
      w: "#f1ead9",
      t: "#f59e0b",
      p: "#6e2c23",
      P: "#8b3a2e",
      b: "#0b1118",
      B: "#3a2c22",
    },
  },
};

/** Draws everyone into a texture named by their key, in the frames of `poses`. */
export function bakePeople(scene: Phaser.Scene) {
  for (const [key, look] of Object.entries(LOOKS)) {
    const head = look.glasses ? glasses(HEADS[look.head]) : HEADS[look.head];
    bake(scene, key, poses([...head, ...BODIES[look.body]]), { ...EYES, ...look.colours });
  }
}
