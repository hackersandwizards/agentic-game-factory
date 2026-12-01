import type Phaser from "phaser";
import { BOARD_ROOM } from "./boardroom";
import { BAR, OPEN_SPACE, elevator, hangLamps } from "./furniture";
import { KITCHEN } from "./kitchen";
import { DEV_LAB } from "./lab";
import { MEETING_ROOM } from "./meeting";
import {
  FLOOR_Y,
  HEIGHT,
  LAMP_Y,
  LIT,
  NIGHT,
  SHADE,
  SPLIT_X,
  WOOD,
  WORLD_WIDTH,
  floorTop,
  hash,
  pick,
  type Lamp,
  type Pen,
  type Room,
} from "./place";
import { STONE } from "./walls";

const BOARDS = ["#c9a372", "#b89163", "#c19a6a", "#a98458"];
const GAP = "#6e5334";

/** Each floor's two rooms, left and right of `SPLIT_X`, from the bottom up. */
const ROOMS: [Room, Room][] = [
  [OPEN_SPACE, KITCHEN],
  [MEETING_ROOM, DEV_LAB],
  [BOARD_ROOM, BAR],
];

/** Floorboards 7 high, each row with its joints and grain in other places. */
function floorboards(pen: Pen) {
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
    pen(pick(STONE, hash(1, y)), SPLIT_X - 6, y, 12, 8);
    pen(SHADE, SPLIT_X - 6, y + 7, 12);
  }
  pen(SHADE, SPLIT_X + 6, 8, 3, FLOOR_Y - 8);
  pen(WOOD[2], 0, FLOOR_Y - 6, WORLD_WIDTH, 6);
  pen(LIT, 0, FLOOR_Y - 6, WORLD_WIDTH);
}

/** How bright the floor is at a pixel without its lamps, 1 as drawn: each room darkens towards its corners. */
function shadeAt(x: number, y: number, [left, right]: [Room, Room]) {
  const l = (x - SPLIT_X / 2) / 200;
  const r = (x - (SPLIT_X + WORLD_WIDTH) / 2) / 120;
  const v = (y - 100) / 100;
  // The two rooms' light meets over 48 pixels around the pillar, or a seam would run down it and across the floor.
  const mix = Math.min(1, Math.max(0, (x - SPLIT_X + 16) / 48));
  return (left.bright - 0.28 * l * l) * (1 - mix) + (right.bright - 0.28 * r * r) * mix - 0.22 * v * v;
}

/** How much lamp light falls on a pixel: a cone that widens and fades below each lamp, a small halo above it. */
function glowAt(x: number, y: number, lamps: Lamp[]) {
  const dy = y - LAMP_Y;
  let glow = 0;
  for (const lamp of lamps) {
    const t = dy < 0 ? Math.hypot(x - lamp.x, dy * 2) / 14 : Math.abs(x - lamp.x) / (12 + dy * 0.42);
    if (t < 1) glow += lamp.power * (1 - t) ** 1.5 * (1 - Math.max(0, dy) / 220);
  }
  return glow;
}

// Light comes in 12 steps, and a 2x2 pattern of pixels mixes two neighbouring steps: bands, as painted by hand.
const STEPS = 12;
const DITHER = [0, 0.5, 0.75, 0.25];

/** Shades a floor's picture once: darker corners, and amber added where a lamp shines. */
function light(ctx: CanvasRenderingContext2D, rooms: [Room, Room]) {
  const image = ctx.getImageData(0, 0, WORLD_WIDTH, HEIGHT);
  const { data } = image;
  const lamps = rooms.flatMap((room) => room.lamps);
  for (let y = 0; y < HEIGHT; y++)
    for (let x = 0; x < WORLD_WIDTH; x++) {
      const i = (y * WORLD_WIDTH + x) * 4;
      const dither = DITHER[(y & 1) * 2 + (x & 1)];
      const glow = Math.floor(glowAt(x, y, lamps) * STEPS + dither) / STEPS;
      const k = Math.floor(shadeAt(x, y, rooms) * STEPS + dither) / STEPS + glow;
      data[i] = data[i] * k + 86 * glow;
      data[i + 1] = data[i + 1] * k + 55 * glow;
      data[i + 2] = data[i + 2] * k + 4 * glow;
    }
  ctx.putImageData(image, 0, 0);
}

/** Paints one floor and its two rooms into the texture "building-<floor>", once per game. */
function bakeFloor(scene: Phaser.Scene, floor: number) {
  const rooms = ROOMS[floor];
  const texture = scene.textures.createCanvas(`building-${floor}`, WORLD_WIDTH, HEIGHT)!;
  const ctx = texture.getContext();
  const pen: Pen = (colour, x, y, w, h = 1) => {
    ctx.fillStyle = colour;
    ctx.fillRect(x, y, w, h);
  };
  rooms[0].wall(pen, 0, SPLIT_X);
  rooms[1].wall(pen, SPLIT_X, WORLD_WIDTH);
  frame(pen);
  floorboards(pen);
  for (const room of rooms) room.furnish(pen);
  elevator(pen);
  light(ctx, rooms);
  // After the light, so the lamps themselves stay bright.
  for (const room of rooms) {
    hangLamps(pen, room.lamps);
    room.shine?.(pen);
  }
  texture.refresh();
}

/** Paints every floor and shows each in its band of the world: showing them costs one picture a frame. */
export function addBuilding(scene: Phaser.Scene) {
  for (let floor = 0; floor < ROOMS.length; floor++) {
    if (!scene.textures.exists(`building-${floor}`)) bakeFloor(scene, floor);
    scene.add.image(0, floorTop(floor), `building-${floor}`).setOrigin(0);
  }
}
