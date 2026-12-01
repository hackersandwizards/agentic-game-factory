export const WIDTH = 320;
export const HEIGHT = 180;
export const WORLD_WIDTH = 640;
export const FLOOR_Y = 152;
/** The building's floors, stacked in the world from the bottom up, each a band `HEIGHT` high. */
export const FLOOR_COUNT = 3;
export const floorTop = (floor: number) => (FLOOR_COUNT - 1 - floor) * HEIGHT;
/** Where the two rooms of every floor meet, at a stone pillar. */
export const SPLIT_X = 400;
export const COLLEAGUE_X = 280;
/** Where each floor's boss waits, in the right-hand room. */
export const BOSS_X = SPLIT_X + 40;
/** The middle of the elevator door at the left end of every floor. */
export const LIFT_X = 17;

export const LAMP_Y = 30;

export const NIGHT = "#0b1118";
export const SAND = "#d9b382";
export const AMBER = "#f59e0b";
export const RED = "#e2694f";
export const BRICK = "#8b3a2e";
export const DUSK = "#1f2a44";
export const TEAL = ["#5cc4bb", "#2fa39a", "#237a73"];
export const WOOD = ["#a06a3c", "#855330", "#623c24"];
export const STEEL = "#9aa0a8";
export const WHITE = "#f1ead9";
/** See-through ink: a lit edge and a shadow on whatever lies under it. */
export const LIT = "rgba(255, 236, 200, 0.22)";
export const SHADE = "rgba(11, 17, 24, 0.3)";

/** A pendant lamp: where it hangs and how strong its pool of light is, 1 the brightest. */
export interface Lamp {
  x: number;
  power: number;
}

/** One room of a floor, left or right of `SPLIT_X`, painted into its floor's texture at boot. */
export interface Room {
  /** The back wall from `from` to `to`, windows included, painted before the ceiling and the floor. */
  wall(pen: Pen, from: number, to: number): void;
  /** What stands in the room, painted after the floor. */
  furnish(pen: Pen): void;
  lamps: Lamp[];
  /** How bright the room's middle is without its lamps, 1 as drawn. */
  bright: number;
  /** Painted after the light, so it glows as the lamps do. */
  shine?(pen: Pen): void;
}

/** Fills whole pixels from `x`, `y`: `w` wide and one high, unless `h` says otherwise. */
export type Pen = (colour: string, x: number, y: number, w: number, h?: number) => void;

/** From 0 up to 1, the same for the same two numbers on every load: the wall wears in the same spots each time. */
export function hash(x: number, y: number) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export const pick = (shades: string[], n: number) => shades[Math.floor(n * shades.length)];
