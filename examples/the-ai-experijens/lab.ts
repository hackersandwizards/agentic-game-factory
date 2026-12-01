import { desk } from "./furniture";
import {
  AMBER,
  FLOOR_Y,
  LIT,
  NIGHT,
  SAND,
  SHADE,
  SPLIT_X,
  STEEL,
  TEAL,
  WHITE,
  hash,
  pick,
  type Pen,
  type Room,
} from "./place";
import { BLUE_BRICK, brickWall } from "./walls";

const RACKS = [SPLIT_X + 150, SPLIT_X + 176, SPLIT_X + 202];
const RACK_Y = 56;
const UNIT = 6;
const NOTES = [AMBER, TEAL[0], SAND, "#f0a0b8"];
const LEDS = [TEAL[0], TEAL[0], AMBER, "#ff5a3c", NIGHT];

/** A board of sticky notes in three columns: to do, doing, done. */
function kanban(pen: Pen) {
  const x = SPLIT_X + 54;
  pen(STEEL, x, 44, 70, 46);
  pen(WHITE, x + 2, 46, 66, 42);
  for (let column = 0; column < 3; column++) {
    const left = x + 4 + column * 22;
    pen(NIGHT, left, 48, 16);
    if (column) pen(STEEL, left - 3, 47, 1, 40);
    const notes = 2 + Math.floor(hash(column, 9) * 3);
    for (let note = 0; note < notes; note++) {
      const top = 52 + note * 8;
      pen(pick(NOTES, hash(column, note)), left + Math.floor(hash(note, column) * 6), top, 9, 6);
      pen(SHADE, left, top + 5, 16);
    }
  }
  pen(SHADE, x, 90, 70, 2);
}

/** The server racks: black cabinets of units with vents, a cable tray above them. */
function racks(pen: Pen) {
  pen(STEEL, RACKS[0] - 4, 40, 84, 2);
  for (const x of RACKS) {
    for (let cable = 0; cable < 3; cable++) pen(NIGHT, x + 5 + cable * 5, 42, 1, RACK_Y - 42);
    pen("#2b3346", x, RACK_Y, 22, FLOOR_Y - RACK_Y);
    for (let y = RACK_Y + 2; y < FLOOR_Y - 4; y += UNIT) {
      pen("#141a26", x + 2, y, 18, UNIT - 1);
      for (let vent = x + 4; vent < x + 12; vent += 2) pen(SHADE, vent, y + 1, 1, 3);
    }
    pen(LIT, x, RACK_Y, 22);
    pen(SHADE, x + 20, RACK_Y, 2, FLOOR_Y - RACK_Y);
  }
}

/** The lights on each unit, after the lamps: the lab is dim, its servers are not. */
function leds(pen: Pen) {
  for (const x of RACKS)
    for (let y = RACK_Y + 4; y < FLOOR_Y - 4; y += UNIT) {
      pen(pick(LEDS, hash(x, y)), x + 14, y, 1);
      pen(pick(LEDS, hash(y, x)), x + 17, y, 1);
    }
}

/** Floor 2, right: the dev lab, dim blue brick, a desk under the kanban board and three humming racks. */
export const DEV_LAB: Room = {
  wall: brickWall(BLUE_BRICK),
  furnish(pen) {
    kanban(pen);
    desk(pen, SPLIT_X + 64);
    racks(pen);
  },
  lamps: [
    { x: SPLIT_X + 88, power: 0.55 },
    { x: SPLIT_X + 176, power: 0.3 },
  ],
  bright: 0.66,
  shine: leds,
};
