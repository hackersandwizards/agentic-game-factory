import { plant } from "./furniture";
import {
  AMBER,
  BRICK,
  FLOOR_Y,
  LIT,
  NIGHT,
  SAND,
  SHADE,
  SPLIT_X,
  STEEL,
  TEAL,
  WHITE,
  WOOD,
  hash,
  type Pen,
  type Room,
} from "./place";
import { archedWindow } from "./walls";

const GROUT = "#b89163";
const TILES = ["#e2d6bc", "#d6c8aa", SAND, "#c9b48e"];
const BAND_Y = 88;
const WORKTOP = "#3a3f47";
const LEFT = SPLIT_X + 56;
const RIGHT = SPLIT_X + 168;
const TOP_Y = 114;

/** Square tiles 7 wide in their grout, a teal band at hip height and a chipped one here and there. */
function tiles(pen: Pen, from: number, to: number) {
  pen(GROUT, from, 0, to - from, FLOOR_Y);
  for (let y = 0; y < FLOOR_Y; y += 8)
    for (let x = from; x < to; x += 8) {
      const colour = y === BAND_Y ? TEAL[1] : TILES[Math.floor(hash(x, y) * TILES.length)];
      pen(colour, x, y, Math.min(7, to - x), 7);
      pen(SHADE, x, y + 6, Math.min(7, to - x));
      if (hash(y, x) < 0.06) pen(GROUT, x + 1 + Math.floor(hash(x, y + 3) * 5), y + 1, 2);
    }
}

/** The fridge by the pillar: two white doors in a steel rim, handles, magnets and a note. */
function fridge(pen: Pen) {
  const x = SPLIT_X + 12;
  pen(STEEL, x, 64, 26, FLOOR_Y - 64);
  pen(WHITE, x + 1, 65, 24, FLOOR_Y - 66);
  pen(STEEL, x + 1, 92, 24);
  pen(STEEL, x + 22, 70, 1, 12);
  pen(STEEL, x + 22, 96, 1, 16);
  pen(SAND, x + 6, 100, 6, 7);
  pen(NIGHT, x + 7, 102, 4);
  pen(NIGHT, x + 7, 104, 3);
  pen(AMBER, x + 8, 99, 2, 2);
  pen(TEAL[1], x + 14, 72, 2, 2);
  pen(BRICK, x + 5, 80, 2, 2);
  pen(SHADE, x + 23, 65, 2, FLOOR_Y - 66);
}

/** The cupboards under the worktop and above it: wooden doors with steel handles. */
function cupboards(pen: Pen) {
  pen(WOOD[1], LEFT, TOP_Y + 4, RIGHT - LEFT, FLOOR_Y - TOP_Y - 4);
  pen(WOOD[0], LEFT, 52, RIGHT - LEFT - 16, 26);
  for (let x = LEFT; x < RIGHT; x += 28) {
    pen(WOOD[2], x, TOP_Y + 4, 1, FLOOR_Y - TOP_Y - 4);
    pen(STEEL, x + 11, TOP_Y + 8, 6);
    if (x < RIGHT - 28) {
      pen(WOOD[2], x, 52, 1, 26);
      pen(STEEL, x + 11, 75, 6);
    }
  }
  pen(LIT, LEFT, 52, RIGHT - LEFT - 16);
  pen(SHADE, LEFT, 78, RIGHT - LEFT - 16, 3);
  pen(NIGHT, LEFT, FLOOR_Y - 3, RIGHT - LEFT, 3);
}

/** The worktop with a sink and its tap, two mugs and the coffee machine at the left end. */
function worktop(pen: Pen) {
  pen(WORKTOP, LEFT - 2, TOP_Y, RIGHT - LEFT + 4, 4);
  pen(LIT, LEFT - 2, TOP_Y, RIGHT - LEFT + 4);
  const sink = LEFT + 72;
  pen("#6b717a", sink, TOP_Y, 24, 2);
  pen(STEEL, sink + 18, TOP_Y - 10, 2, 10);
  pen(STEEL, sink + 11, TOP_Y - 10, 9, 2);
  for (const [x, colour] of [
    [LEFT + 44, TEAL[1]],
    [LEFT + 51, BRICK],
  ] as const) {
    pen(colour, x, TOP_Y - 5, 5, 5);
    pen(colour, x + 5, TOP_Y - 4, 1, 3);
  }
  const m = LEFT + 6;
  pen(WOOD[1], m + 5, TOP_Y - 27, 8, 5);
  pen(STEEL, m, TOP_Y - 22, 18, 3);
  pen(NIGHT, m, TOP_Y - 19, 18, 19);
  pen(AMBER, m + 3, TOP_Y - 16, 2, 2);
  pen(TEAL[0], m + 7, TOP_Y - 16, 2, 2);
  pen("#2a1a14", m + 4, TOP_Y - 11, 10, 10);
  pen(STEEL, m + 8, TOP_Y - 11, 2, 2);
  pen(WHITE, m + 7, TOP_Y - 5, 4, 4);
  pen(SHADE, m + 15, TOP_Y - 19, 3, 19);
}

/** Floor 1, right: a tiled kitchen with a fridge, cupboards, the coffee machine and a window over the street. */
export const KITCHEN: Room = {
  wall(pen, from, to) {
    tiles(pen, from, to);
    archedWindow(pen, SPLIT_X + 204);
  },
  furnish(pen) {
    fridge(pen);
    cupboards(pen);
    worktop(pen);
    plant(pen, SPLIT_X + 222);
  },
  lamps: [
    { x: SPLIT_X + 80, power: 0.6 },
    { x: SPLIT_X + 150, power: 0.6 },
  ],
  bright: 0.78,
};
