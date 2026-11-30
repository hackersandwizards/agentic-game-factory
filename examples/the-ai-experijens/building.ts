import type Phaser from "phaser";
import { furnish, hangLamps } from "./furniture";
import {
  AMBER,
  BAR_X,
  BRICK,
  DUSK,
  FLOOR_Y,
  HEIGHT,
  LAMP_Y,
  LAMPS,
  LIT,
  NIGHT,
  SAND,
  SHADE,
  WOOD,
  WORLD_WIDTH,
  hash,
  pick,
  type Pen,
} from "./place";

interface Wall {
  bricks: string[];
  worn: string[];
  mortar: string;
}
const RED_BRICK: Wall = {
  bricks: ["#6f2d24", "#7d3429", BRICK, BRICK, "#9a4534"],
  worn: ["#b0664a", "#c08a63"],
  mortar: "#a8855c",
};
const BLUE_BRICK: Wall = {
  bricks: ["#182138", DUSK, DUSK, "#26345a"],
  worn: ["#34467a", "#40558a"],
  mortar: "#101827",
};
const STONE = [SAND, "#c9a372", "#b89163"];
const BOARDS = ["#c9a372", "#b89163", "#c19a6a", "#a98458"];
const GAP = "#6e5334";
const FRAME = "#2a1a14";
// The sky in a window, from its top down to the roofs.
const SKY = ["#141c30", DUSK, "#2b3760", "#44447a", "#7a4a6e", "#b85c4a", "#e08a3a"];
const WINDOWS = [56, 216, 356];
const ARCH_Y = 50;
const ARCH_R = 22;
const SILL_Y = 100;

/** A wall of bricks 7 wide and 3 high in their mortar, every other row shifted by half a brick. */
function bricks(pen: Pen, from: number, to: number, wall: Wall) {
  pen(wall.mortar, from, 0, to - from, FLOOR_Y);
  for (let row = 0; row * 4 < FLOOR_Y; row++)
    for (let x = from - (row % 2) * 4; x < to; x += 8) {
      const left = Math.max(x, from);
      const width = Math.min(x + 7, to) - left;
      // Wear comes in patches 48 wide and 5 rows high, where about half the bricks have lost their face.
      const worn = hash(Math.floor(x / 48), Math.floor(row / 5)) < 0.3 && hash(x, row + 500) < 0.55;
      pen(pick(worn ? wall.worn : wall.bricks, hash(x, row)), left, row * 4, width, 3);
      pen(SHADE, left, row * 4 + 2, width);
      if (hash(row, x) < 0.35) pen(wall.mortar, left + Math.floor(hash(x + 7, row) * width), row * 4 + 1, 1);
    }
}

/** What one pixel of a window shows: its bars, the roofs across the street, a star or the dusk. */
function glass(dx: number, x: number, y: number) {
  if (dx === 0 || dx === -1 || y === ARCH_Y || y === 76) return FRAME;
  const roof = 92 - Math.floor(hash(Math.floor(x / 5), 7) * 12);
  if (y >= roof) return hash(x, y) < 0.08 ? AMBER : NIGHT;
  if (y < 60 && hash(x, y) < 0.012) return SAND;
  return SKY[Math.min(SKY.length - 1, Math.floor((y - (ARCH_Y - ARCH_R)) / 9))];
}

/** A window under a round arch of stone, its middle at `cx`. */
function archedWindow(pen: Pen, cx: number) {
  for (let y = ARCH_Y - ARCH_R - 4; y < SILL_Y; y++)
    for (let x = cx - ARCH_R - 4; x < cx + ARCH_R + 4; x++) {
      const d = y < ARCH_Y ? Math.hypot(x + 0.5 - cx, y + 0.5 - ARCH_Y) : Math.abs(x + 0.5 - cx);
      if (d >= ARCH_R + 4) continue;
      if (d < ARCH_R) pen(glass(x - cx, x, y), x, y, 1);
      else if (d < ARCH_R + 1) pen(FRAME, x, y, 1);
      else pen(pick(STONE, hash(Math.floor(x / 5), Math.floor(y / 5))), x, y, 1);
    }
  pen(STONE[0], cx - ARCH_R - 6, SILL_Y, 2 * ARCH_R + 12, 3);
  pen(SHADE, cx - ARCH_R - 6, SILL_Y + 3, 2 * ARCH_R + 12, 2);
}

/** Floorboards 7 high, each row with its joints and grain in other places. */
function floor(pen: Pen) {
  for (let board = 0; board * 7 < HEIGHT - FLOOR_Y; board++) {
    const y = FLOOR_Y + board * 7;
    pen(BOARDS[board % BOARDS.length], 0, y, WORLD_WIDTH, 7);
    for (let x = 0; x < WORLD_WIDTH; x += 3)
      if (hash(x, y) < 0.3)
        pen(SHADE, x, y + 1 + Math.floor(hash(y, x) * 5), 3 + Math.floor(hash(x, y + 1) * 8));
    for (let x = (board * 23) % 56; x < WORLD_WIDTH; x += 56) pen(GAP, x, y, 1, 6);
    pen(GAP, 0, y + 6, WORLD_WIDTH);
  }
  pen(LIT, 0, FLOOR_Y, WORLD_WIDTH);
}

/** The ceiling with its beam ends, the stone pillar between the two rooms and the skirting board. */
function frame(pen: Pen) {
  pen(NIGHT, 0, 0, WORLD_WIDTH, 8);
  for (let x = 28; x < WORLD_WIDTH; x += 64) pen(WOOD[2], x, 0, 8, 11);
  pen(SHADE, 0, 8, WORLD_WIDTH, 3);
  for (let y = 8; y < FLOOR_Y; y += 8) {
    pen(pick(STONE, hash(1, y)), BAR_X - 6, y, 12, 8);
    pen(SHADE, BAR_X - 6, y + 7, 12);
  }
  pen(SHADE, BAR_X + 6, 8, 3, FLOOR_Y - 8);
  pen(WOOD[2], 0, FLOOR_Y - 6, WORLD_WIDTH, 6);
  pen(LIT, 0, FLOOR_Y - 6, WORLD_WIDTH);
}

/** How bright the room is at a pixel without its lamps, 1 as drawn: each room darkens towards its corners. */
function shadeAt(x: number, y: number) {
  const office = (x - BAR_X / 2) / 200;
  const bar = (x - (BAR_X + WORLD_WIDTH) / 2) / 120;
  const v = (y - 100) / 100;
  // The two rooms' light meets over 48 pixels around the pillar, or a seam would run down it and across the floor.
  const mix = Math.min(1, Math.max(0, (x - BAR_X + 16) / 48));
  return (0.92 - 0.28 * office * office) * (1 - mix) + (0.74 - 0.28 * bar * bar) * mix - 0.22 * v * v;
}

/** How much lamp light falls on a pixel: a cone that widens and fades below each lamp, a small halo above it. */
function glowAt(x: number, y: number) {
  const dy = y - LAMP_Y;
  let glow = 0;
  for (const lamp of LAMPS) {
    const t = dy < 0 ? Math.hypot(x - lamp.x, dy * 2) / 14 : Math.abs(x - lamp.x) / (12 + dy * 0.42);
    if (t < 1) glow += lamp.power * (1 - t) ** 1.5 * (1 - Math.max(0, dy) / 220);
  }
  return glow;
}

// Light comes in 12 steps, and a 2x2 pattern of pixels mixes two neighbouring steps: bands, as painted by hand.
const STEPS = 12;
const DITHER = [0, 0.5, 0.75, 0.25];

/** Shades the whole picture once: darker corners, and amber added where a lamp shines. */
function light(ctx: CanvasRenderingContext2D) {
  const image = ctx.getImageData(0, 0, WORLD_WIDTH, HEIGHT);
  const { data } = image;
  for (let y = 0; y < HEIGHT; y++)
    for (let x = 0; x < WORLD_WIDTH; x++) {
      const i = (y * WORLD_WIDTH + x) * 4;
      const dither = DITHER[(y & 1) * 2 + (x & 1)];
      const glow = Math.floor(glowAt(x, y) * STEPS + dither) / STEPS;
      const k = Math.floor(shadeAt(x, y) * STEPS + dither) / STEPS + glow;
      data[i] = data[i] * k + 86 * glow;
      data[i + 1] = data[i + 1] * k + 55 * glow;
      data[i + 2] = data[i + 2] * k + 4 * glow;
    }
  ctx.putImageData(image, 0, 0);
}

/** Paints the whole building into the texture "building", once per game: showing it costs one picture a frame. */
export function bakeBuilding(scene: Phaser.Scene) {
  if (scene.textures.exists("building")) return;
  const texture = scene.textures.createCanvas("building", WORLD_WIDTH, HEIGHT)!;
  const ctx = texture.getContext();
  const pen: Pen = (colour, x, y, w, h = 1) => {
    ctx.fillStyle = colour;
    ctx.fillRect(x, y, w, h);
  };
  bricks(pen, 0, BAR_X, RED_BRICK);
  bricks(pen, BAR_X, WORLD_WIDTH, BLUE_BRICK);
  for (const cx of WINDOWS) archedWindow(pen, cx);
  frame(pen);
  floor(pen);
  furnish(pen);
  light(ctx);
  // After the light, so the lamps themselves stay bright.
  hangLamps(pen);
  texture.refresh();
}
