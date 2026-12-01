import {
  AMBER,
  SPLIT_X,
  BRICK,
  COLLEAGUE_X,
  DUSK,
  FLOOR_Y,
  LAMP_Y,
  LIFT_X,
  LIT,
  NIGHT,
  SAND,
  SHADE,
  STEEL,
  TEAL,
  WHITE,
  WOOD,
  hash,
  pick,
  type Lamp,
  type Pen,
  type Room,
} from "./place";
import { BLUE_BRICK, RED_BRICK, brickWall } from "./walls";

const DESK_Y = 128;
const BOTTLES = [AMBER, TEAL[1], BRICK, SAND, TEAL[0], "#34467a"];

/** A desk 48 wide from `x`: a screen with lines of code, a mug, and drawers on the right. */
export function desk(pen: Pen, x: number) {
  pen(NIGHT, x + 6, DESK_Y - 20, 22, 15);
  pen(TEAL[2], x + 8, DESK_Y - 18, 18, 11);
  for (let line = 0; line < 4; line++)
    pen(TEAL[0], x + 10, DESK_Y - 16 + line * 2, 4 + Math.floor(hash(x, line) * 11));
  pen(NIGHT, x + 15, DESK_Y - 5, 4, 3);
  pen(NIGHT, x + 11, DESK_Y - 2, 12, 2);
  pen(WHITE, x + 36, DESK_Y - 5, 5, 5);
  pen(WHITE, x + 41, DESK_Y - 4, 1, 3);
  pen(WOOD[2], x + 2, DESK_Y + 3, 3, FLOOR_Y - DESK_Y - 3);
  pen(WOOD[1], x + 28, DESK_Y + 3, 18, 18);
  pen(WOOD[2], x + 28, DESK_Y + 11, 18);
  pen(AMBER, x + 35, DESK_Y + 7, 4);
  pen(AMBER, x + 35, DESK_Y + 15, 4);
  pen(WOOD[2], x + 43, DESK_Y + 21, 3, FLOOR_Y - DESK_Y - 21);
  pen(WOOD[0], x - 2, DESK_Y, 52, 3);
  for (let grain = 0; grain < 6; grain++) pen(SHADE, x + Math.floor(hash(x, grain) * 44), DESK_Y + 1, 5);
  pen(LIT, x - 2, DESK_Y, 52);
  pen(SHADE, x, DESK_Y + 3, 48);
}

const PINK = ["#f59ab8", "#e86a9a", "#b84a76"];
const TABLE_Y = 132;

/** A pink ping pong table 60 wide from `x`, seen from the side: net, two bats and a ball resting by the net. */
function pingPong(pen: Pen, x: number) {
  for (const leg of [x + 5, x + 53]) pen(STEEL, leg, TABLE_Y + 5, 2, FLOOR_Y - TABLE_Y - 5);
  pen(STEEL, x + 5, TABLE_Y + 12, 50);
  pen(PINK[0], x, TABLE_Y, 60, 2);
  pen(WHITE, x, TABLE_Y + 2, 60);
  pen(PINK[1], x, TABLE_Y + 3, 60, 2);
  pen(PINK[2], x, TABLE_Y + 5, 60);
  pen(LIT, x, TABLE_Y, 60);
  pen(SHADE, x + 2, TABLE_Y + 6, 56);
  pen(NIGHT, x + 29, TABLE_Y - 6, 2, 6);
  for (let y = TABLE_Y - 5; y < TABLE_Y; y += 2) pen(WHITE, x + 29, y, 2);
  for (const [bat, colour] of [
    [x + 8, BRICK],
    [x + 46, TEAL[1]],
  ] as const) {
    pen(colour, bat, TABLE_Y - 2, 6, 2);
    pen(WOOD[1], bat + 6, TABLE_Y - 1, 3);
  }
  pen(WHITE, x + 35, TABLE_Y - 2, 2, 2);
}

/** A whiteboard 56 wide from `x`: a chart that only goes up, and notes beside it. */
function whiteboard(pen: Pen, x: number) {
  pen(STEEL, x, 54, 56, 36);
  pen(WHITE, x + 2, 56, 52, 32);
  for (let bar = 0; bar < 5; bar++)
    pen(bar === 4 ? BRICK : TEAL[1], x + 7 + bar * 6, 80 - bar * bar, 4, bar * bar + 3);
  pen(NIGHT, x + 5, 83, 32);
  for (let line = 0; line < 4; line++) pen(DUSK, x + 40, 62 + line * 5, 5 + Math.floor(hash(x, line) * 6));
  pen(STEEL, x + 8, 90, 40, 2);
  pen(BRICK, x + 14, 89, 5);
  pen(SHADE, x, 92, 56);
}

/** A plant in a clay pot, its middle at `x`: leaves fan out wider towards the top. */
export function plant(pen: Pen, x: number) {
  for (let leaf = 0; leaf < 14; leaf++) {
    const y = 116 + leaf * 2;
    const reach = 11 - Math.floor(leaf / 2);
    const side = leaf % 2 ? 1 : -1;
    pen(
      TEAL[leaf % 3 === 0 ? 1 : 2],
      x + (side < 0 ? -reach : 1),
      y - Math.floor(hash(x, leaf) * 3),
      reach,
      2,
    );
  }
  pen(TEAL[2], x, 118, 1, 24);
  pen(BRICK, x - 5, 142, 10, FLOOR_Y - 142);
  pen(LIT, x - 5, 142, 10);
  pen(SHADE, x + 2, 143, 3, FLOOR_Y - 143);
}

const DOOR_Y = 96;

/** The elevator at the left end: two steel doors with a seam in a frame, and above them a lamp for each way. */
export function elevator(pen: Pen) {
  const x = LIFT_X - 13;
  pen(STEEL, x, DOOR_Y, 26, FLOOR_Y - DOOR_Y);
  pen("#6b717a", x + 2, DOOR_Y + 2, 22, FLOOR_Y - DOOR_Y - 2);
  pen(NIGHT, LIFT_X, DOOR_Y + 2, 1, FLOOR_Y - DOOR_Y - 2);
  for (let streak = 0; streak < 6; streak++)
    pen(LIT, x + 4 + Math.floor(hash(x, streak) * 18), DOOR_Y + 6 + streak * 7, 1, 5);
  pen(SHADE, x + 2, DOOR_Y + 2, 22, 2);
  pen(NIGHT, x + 7, DOOR_Y - 9, 12, 7);
  pen(AMBER, x + 9, DOOR_Y - 6, 3);
  pen(AMBER, x + 10, DOOR_Y - 7, 1);
  pen(AMBER, x + 14, DOOR_Y - 6, 3);
  pen(AMBER, x + 15, DOOR_Y - 5, 1);
}

/** The shelves behind the counter: two rows of bottles, no two neighbours alike. */
function shelves(pen: Pen) {
  const x = SPLIT_X + 68;
  const w = 104;
  pen(WOOD[2], x - 2, 46, w + 4, 60);
  pen(NIGHT, x, 48, w, 56);
  for (const y of [74, 102]) {
    for (let i = 0; i * 8 < w - 6; i++) {
      const left = x + 3 + i * 8;
      const tall = 10 + Math.floor(hash(i, y) * 9);
      const colour = pick(BOTTLES, hash(y, i));
      pen(colour, left, y - tall, 5, tall);
      pen(colour, left + 1, y - tall - 4, 3, 4);
      pen(LIT, left, y - tall, 1, tall);
      if (hash(i, y + 1) < 0.5) pen(WHITE, left + 1, y - tall + 4, 4, 3);
    }
    pen(WOOD[0], x, y, w, 2);
  }
}

/** The counter: a teal front in panels under a wooden top, a brass rail, two glasses and a tap. */
function counter(pen: Pen) {
  const x = SPLIT_X + 60;
  const w = 120;
  pen(TEAL[1], x, 118, w, FLOOR_Y - 118);
  for (let panel = x + 3; panel < x + w; panel += 20) {
    pen(TEAL[2], panel, 123, 14, 18);
    pen(SHADE, panel, 123, 14);
    pen(LIT, panel, 140, 14);
  }
  pen(AMBER, x, 143, w);
  pen(NIGHT, x, 147, w, FLOOR_Y - 147);
  pen(AMBER, x + 88, 102, 3, 12);
  pen(AMBER, x + 84, 102, 8, 2);
  pen(NIGHT, x + 84, 104, 2, 3);
  for (const glass of [x + 18, x + 26]) {
    pen(TEAL[0], glass, 108, 4, 6);
    pen(AMBER, glass + 1, 110, 2, 3);
  }
  pen(WOOD[0], x - 4, 114, w + 8, 4);
  pen(LIT, x - 4, 114, w + 8);
  pen(SHADE, x, 118, w, 2);
}

/** A bar stool, its middle at `x`. */
export function stool(pen: Pen, x: number) {
  pen(STEEL, x - 1, 131, 2, FLOOR_Y - 131);
  pen(STEEL, x - 5, 143, 10);
  pen(STEEL, x - 6, FLOOR_Y - 1, 12);
  pen(BRICK, x - 6, 128, 12, 3);
  pen(LIT, x - 6, 128, 12);
}

/** Floor 1, left: desks under a whiteboard, the colleague's desk, a pink ping pong table and a plant, lit by two lamps. */
export const OPEN_SPACE: Room = {
  wall: brickWall(RED_BRICK, [56, 216, 356]),
  furnish(pen) {
    whiteboard(pen, 108);
    desk(pen, 104);
    desk(pen, COLLEAGUE_X + 20);
    plant(pen, 56);
    pingPong(pen, 192);
  },
  lamps: [
    { x: 136, power: 0.45 },
    { x: 288, power: 0.45 },
  ],
  bright: 0.92,
};

/** Floor 3, right: the counter before its shelves, two stools and a plant, under three warm lamps. */
export const BAR: Room = {
  wall: brickWall(BLUE_BRICK),
  furnish(pen) {
    plant(pen, SPLIT_X + 222);
    shelves(pen);
    counter(pen);
    stool(pen, SPLIT_X + 100);
    stool(pen, SPLIT_X + 144);
  },
  lamps: [
    { x: SPLIT_X + 40, power: 0.8 },
    { x: SPLIT_X + 120, power: 0.9 },
    { x: SPLIT_X + 200, power: 0.8 },
  ],
  bright: 0.74,
};

/** The pendant lamps: a cord from the ceiling, an amber shade that widens downwards and a bulb. */
export function hangLamps(pen: Pen, lamps: Lamp[]) {
  for (const { x } of lamps) {
    pen(NIGHT, x, 8, 1, LAMP_Y - 16);
    for (let row = 0; row < 7; row++)
      pen(row < 2 ? "#b8730a" : AMBER, x - 3 - row, LAMP_Y - 8 + row, 7 + row * 2);
    pen("#fde9a8", x - 3, LAMP_Y - 1, 7, 2);
  }
}
