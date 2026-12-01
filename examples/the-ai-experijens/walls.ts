import { AMBER, BRICK, DUSK, FLOOR_Y, NIGHT, SAND, SHADE, hash, pick, type Pen, type Room } from "./place";

interface Wall {
  bricks: string[];
  worn: string[];
  mortar: string;
}
export const RED_BRICK: Wall = {
  bricks: ["#6f2d24", "#7d3429", BRICK, BRICK, "#9a4534"],
  worn: ["#b0664a", "#c08a63"],
  mortar: "#a8855c",
};
export const BLUE_BRICK: Wall = {
  bricks: ["#182138", DUSK, DUSK, "#26345a"],
  worn: ["#34467a", "#40558a"],
  mortar: "#101827",
};
export const STONE = [SAND, "#c9a372", "#b89163"];
export const FRAME = "#2a1a14";
// The sky in a window, from its top down to the roofs.
const SKY = ["#141c30", DUSK, "#2b3760", "#44447a", "#7a4a6e", "#b85c4a", "#e08a3a"];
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
export function archedWindow(pen: Pen, cx: number) {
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

/** A brick wall with an arched window around each middle in `windows`. */
export const brickWall =
  (wall: Wall, windows: number[] = []): Room["wall"] =>
  (pen, from, to) => {
    bricks(pen, from, to, wall);
    for (const cx of windows) archedWindow(pen, cx);
  };
