/**
 * The top 15 rows of a 32x48 character, facing left: hair `h`/`H` (lit), skin `s`/`S` (shaded), eye white `o`, pupil
 * `e`, the mouth `mmm`. Every head keeps the face at columns 9 to 22, so a body fits under any of them.
 */
const SHORT = [
  "................................",
  "...........hhhhhhhhhh...........",
  "..........hhHHHhhhhhhh..........",
  ".........hhHHhhhhhhhhhh.........",
  ".........hsssssssssshhh.........",
  ".........sssssssssssshh.........",
  ".........sssssssssssshh.........",
  ".........sseosssoessSss.........",
  ".........ssssssssssSSss.........",
  "........sssssssssssSSss.........",
  ".........sssmmmsssssSss.........",
  ".........ssssssssssSSs..........",
  "..........ssssssssSS............",
  ".............SSssss.............",
  ".............SSssss.............",
];

const LONG = [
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
];

const BUN = ["..............hHhh..............", ...SHORT.slice(1)];

const PONYTAIL = [
  ...SHORT.slice(0, 3),
  ".........hhHHhhhhhhhhhhh........",
  ".........hsssssssssshhhhh.......",
  ".........sssssssssssshhhh.......",
  ".........sssssssssssshh.hh......",
  ".........sseosssoessSss..hh.....",
  ".........ssssssssssSSss..hh.....",
  "........sssssssssssSSss...h.....",
  ...SHORT.slice(10),
];

const CURLY = [
  "..........hhhhhhhhhhhh..........",
  "........hhhhHHhhhhhhhhhh........",
  ".......hhhHHHhhhhhhhhhhhh.......",
  ".......hhHHhhhhhhhhhhhhhh.......",
  ".......hhhsssssssssshhhhh.......",
  ".......hhsssssssssssshhhh.......",
  ".......hhsssssssssssshhhh.......",
  ".......hhsseosssoessSsshh.......",
  ".......hhssssssssssSSsshh.......",
  "........sssssssssssSSsshh.......",
  ".......hhsssmmmsssssSsshh.......",
  "........hssssssssssSSshh........",
  ".........hhssssssssSShh.........",
  ...SHORT.slice(13),
];

/** Bald, with a beard round the mouth: the talking mouth opens into the beard. */
const BEARD = [
  "................................",
  "................................",
  "............ssssssss............",
  "..........sssssssssSss..........",
  ".........ssssssssssSSss.........",
  ".........ssssssssssSSss.........",
  ".........ssssssssssSSss.........",
  ...SHORT.slice(7, 10),
  ".........hhhmmmhhhhhSss.........",
  ".........hhhhhhhhhhhhs..........",
  "..........hhhhhhhhhh............",
  ...SHORT.slice(13),
];

export const HEADS = { short: SHORT, long: LONG, bun: BUN, ponytail: PONYTAIL, curly: CURLY, beard: BEARD };
export type Head = keyof typeof HEADS;

/** The eye row framed by glasses `k`, for a head whose face starts at column 9 in row 7. */
export const glasses = (rows: string[]) =>
  rows.map((row, y) => (y === 7 ? `${row.slice(0, 9)}skeokkkoeks${row.slice(20)}` : row));
