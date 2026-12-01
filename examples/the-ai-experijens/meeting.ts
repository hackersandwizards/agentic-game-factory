import { plant } from "./furniture";
import {
  AMBER,
  DUSK,
  FLOOR_Y,
  LIT,
  NIGHT,
  SAND,
  SHADE,
  STEEL,
  TEAL,
  WOOD,
  type Pen,
  type Room,
} from "./place";
import { RED_BRICK, brickWall } from "./walls";

const TABLE_Y = 122;
const TABLE_X = 116;
const TABLE_W = 216;

/** How high the hype curve stands `i` pixels into the slide: a peak, a trough and a slow plateau. */
const hype = (i: number) =>
  26 * Math.exp(-(((i - 14) / 6) ** 2)) + (i > 28 ? 12 * (1 - Math.exp(-(i - 28) / 10)) : 0);

/** The wall screen between the first two windows: a slide with a title and the hype curve. */
function screen(pen: Pen) {
  const x = 100;
  pen(NIGHT, x, 40, 72, 48);
  pen(DUSK, x + 2, 42, 68, 42);
  pen(SAND, x + 6, 46, 30, 2);
  pen(TEAL[0], x + 6, 50, 18);
  pen(STEEL, x + 6, 80, 60);
  pen(STEEL, x + 6, 54, 1, 26);
  for (let i = 0; i < 58; i++) pen(AMBER, x + 8 + i, 78 - Math.round(hype(i)), 1, 2);
  pen(SHADE, x, 88, 72, 2);
}

/** The long table, five chairs behind it and laptops and bottles on top. */
function table(pen: Pen) {
  for (let cx = TABLE_X + 24; cx < TABLE_X + TABLE_W; cx += 40) {
    pen(TEAL[2], cx - 6, TABLE_Y - 18, 12, 18);
    pen(LIT, cx - 6, TABLE_Y - 18, 12);
    pen(SHADE, cx - 6, TABLE_Y - 4, 12, 4);
    pen(STEEL, cx - 5, TABLE_Y + 6, 1, FLOOR_Y - TABLE_Y - 6);
    pen(STEEL, cx + 4, TABLE_Y + 6, 1, FLOOR_Y - TABLE_Y - 6);
  }
  pen(WOOD[0], TABLE_X, TABLE_Y, TABLE_W, 3);
  pen(LIT, TABLE_X, TABLE_Y, TABLE_W);
  pen(WOOD[1], TABLE_X + 4, TABLE_Y + 3, TABLE_W - 8, 3);
  pen(SHADE, TABLE_X + 4, TABLE_Y + 5, TABLE_W - 8);
  for (const leg of [TABLE_X + 6, TABLE_X + TABLE_W - 10])
    pen(WOOD[2], leg, TABLE_Y + 6, 4, FLOOR_Y - TABLE_Y - 6);
  for (const x of [TABLE_X + 30, TABLE_X + 110, TABLE_X + 150]) {
    pen(STEEL, x, TABLE_Y - 1, 11);
    pen(STEEL, x + 10, TABLE_Y - 8, 1, 7);
    pen(TEAL[0], x + 9, TABLE_Y - 7, 1, 5);
  }
  for (const x of [TABLE_X + 66, TABLE_X + 190]) {
    pen(TEAL[0], x, TABLE_Y - 6, 3, 6);
    pen(STEEL, x + 1, TABLE_Y - 8, 1, 2);
  }
}

/** Floor 2, left: the meeting room, a long table before a screen that shows the hype curve. */
export const MEETING_ROOM: Room = {
  wall: brickWall(RED_BRICK, [56, 216, 356]),
  furnish(pen) {
    screen(pen);
    table(pen);
    plant(pen, 372);
  },
  lamps: [
    { x: 160, power: 0.5 },
    { x: 280, power: 0.5 },
  ],
  bright: 0.9,
};
