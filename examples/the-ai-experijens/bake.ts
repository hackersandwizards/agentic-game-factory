import type Phaser from "phaser";

/**
 * Draws grids of characters side by side into the texture `key`, once per game: one letter is one pixel, "." is
 * empty. Each grid becomes a frame named by its index, so `setFrame(1)` shows the second.
 */
export function bake(scene: Phaser.Scene, key: string, frames: string[][], legend: Record<string, string>) {
  if (scene.textures.exists(key)) return;
  const width = frames[0][0].length;
  const height = frames[0].length;
  const texture = scene.textures.createCanvas(key, width * frames.length, height)!;
  const ctx = texture.getContext();
  frames.forEach((rows, frame) => {
    rows.forEach((row, y) =>
      Array.from(row).forEach((char, x) => {
        if (!legend[char]) return;
        ctx.fillStyle = legend[char];
        ctx.fillRect(frame * width + x, y, 1, 1);
      }),
    );
    texture.add(frame, 0, frame * width, 0, width, height);
  });
  texture.refresh();
}

/** The belt's row in every character's grid: breathing out lowers everything above it. */
const BELT = 34;

const breathe = (rows: string[]) => [
  ".".repeat(rows[0].length),
  ...rows.slice(0, BELT - 1),
  ...rows.slice(BELT),
];

/** The eyes shut: eye white `o` and pupil `e` turn to shaded skin `S`. */
const blink = (rows: string[]) => rows.map((row) => row.replace(/[oe]/g, "S"));

/** The mouth open: the row under the mouth (the first with "mmm") takes the mouth's letters too. */
function talk(rows: string[]) {
  const at = rows.findIndex((row) => row.includes("mmm"));
  const open = Array.from(rows[at + 1], (char, x) => (rows[at][x] === "m" ? "m" : char)).join("");
  return rows.map((row, y) => (y === at + 1 ? open : row));
}

/** A character's frames, in the order every one shares: 0 still, 1 talking, 2 breathing out, 3 blinking. */
export const poses = (rows: string[]) => [rows, talk(rows), breathe(rows), blink(rows)];
