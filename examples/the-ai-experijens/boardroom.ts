import { plant } from "./furniture";
import {
  AMBER,
  BRICK,
  DUSK,
  FLOOR_Y,
  LIT,
  SHADE,
  STEEL,
  TEAL,
  WHITE,
  WOOD,
  hash,
  type Pen,
  type Room,
} from "./place";
import { FRAME, RED_BRICK, brickWall } from "./walls";

const PANEL_Y = 106;
const TABLE_X = 112;
const TABLE_W = 224;
const TABLE_Y = 120;
const DARK_WOOD = ["#4a2c1c", "#3b2418", FRAME];
const LEATHER = "#5a2620";
// The painting's sky, from its top down to the hills.
const DUSK_SKY = [DUSK, "#2b3760", "#44447a", "#7a4a6e", "#b85c4a"];

/** Dark wood panels from the window sills down to the skirting board, a rail on top and grain in each. */
function panelling(pen: Pen, from: number, to: number) {
  pen(DARK_WOOD[0], from, PANEL_Y, to - from, FLOOR_Y - PANEL_Y);
  for (let x = from + 4; x + 20 < to; x += 24) {
    pen(DARK_WOOD[1], x, PANEL_Y + 8, 20, 30);
    pen(SHADE, x, PANEL_Y + 8, 20);
    pen(LIT, x, PANEL_Y + 37, 20);
    for (let grain = 0; grain < 3; grain++)
      pen(DARK_WOOD[0], x + 2 + Math.floor(hash(x, grain) * 12), PANEL_Y + 12 + grain * 8, 6);
  }
  pen(WOOD[1], from, PANEL_Y, to - from, 3);
  pen(LIT, from, PANEL_Y, to - from);
}

/** A painting in a gold frame: a sun going down over teal hills. */
function painting(pen: Pen) {
  const x = 108;
  const y = 36;
  pen(AMBER, x, y, 60, 44);
  pen("#b8730a", x + 2, y + 2, 56, 40);
  for (let row = 0; row < 38; row++)
    for (let col = 0; col < 54; col++) {
      const hill = 26 + Math.round(5 * Math.sin(col / 7) + hash(col, 3) * 2);
      const sun = Math.hypot(col - 36, row - 22) < 6;
      const colour = row >= hill ? TEAL[row > hill + 4 ? 2 : 1] : sun ? AMBER : DUSK_SKY[Math.floor(row / 6)];
      pen(colour, x + 3 + col, y + 3 + row, 1);
    }
  pen(SHADE, x + 2, y + 44, 58, 2);
}

/** The board table, five high-backed leather chairs behind it, a carafe, glasses and the quarterly report. */
function table(pen: Pen) {
  for (let cx = TABLE_X + 24; cx < TABLE_X + TABLE_W; cx += 44) {
    pen(LEATHER, cx - 6, TABLE_Y - 26, 12, 26);
    pen(LEATHER, cx - 5, TABLE_Y - 27, 10);
    pen(LIT, cx - 5, TABLE_Y - 27, 10);
    for (const stud of [TABLE_Y - 22, TABLE_Y - 14]) pen(AMBER, cx, stud, 1);
    pen(SHADE, cx + 4, TABLE_Y - 26, 2, 26);
  }
  pen(DARK_WOOD[1], TABLE_X, TABLE_Y, TABLE_W, 4);
  pen(LIT, TABLE_X, TABLE_Y, TABLE_W);
  pen(DARK_WOOD[2], TABLE_X + 4, TABLE_Y + 4, TABLE_W - 8, 6);
  for (const leg of [TABLE_X + 8, TABLE_X + TABLE_W - 14])
    pen(DARK_WOOD[2], leg, TABLE_Y + 10, 6, FLOOR_Y - TABLE_Y - 10);
  pen(TEAL[0], TABLE_X + 60, TABLE_Y - 9, 5, 9);
  pen(TEAL[0], TABLE_X + 61, TABLE_Y - 12, 3, 3);
  pen(LIT, TABLE_X + 60, TABLE_Y - 9, 1, 9);
  for (const x of [TABLE_X + 70, TABLE_X + 140]) pen(WHITE, x, TABLE_Y - 4, 3, 4);
  pen(WHITE, TABLE_X + 100, TABLE_Y - 3, 14, 3);
  pen(BRICK, TABLE_X + 100, TABLE_Y - 2, 14);
  pen(STEEL, TABLE_X + 180, TABLE_Y - 1, 8);
  pen(AMBER, TABLE_X + 182, TABLE_Y - 7, 4, 6);
}

/** Floor 3, left: the board room, panelled in dark wood, its table under a painting of a sunset. */
export const BOARD_ROOM: Room = {
  wall(pen, from, to) {
    brickWall(RED_BRICK, [56, 216, 356])(pen, from, to);
    panelling(pen, from, to);
  },
  furnish(pen) {
    painting(pen);
    table(pen);
    plant(pen, 372);
  },
  lamps: [
    { x: 136, power: 0.5 },
    { x: 288, power: 0.5 },
  ],
  bright: 0.82,
};
