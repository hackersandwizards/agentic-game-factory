import type Phaser from "phaser";

/** Draws a grid of characters into the texture `key`, once per game: one letter is one pixel, "." is empty. */
export function bake(scene: Phaser.Scene, key: string, rows: string[], legend: Record<string, string>) {
  if (scene.textures.exists(key)) return;
  const texture = scene.textures.createCanvas(key, rows[0].length, rows.length)!;
  const ctx = texture.getContext();
  rows.forEach((row, y) =>
    Array.from(row).forEach((char, x) => {
      if (!legend[char]) return;
      ctx.fillStyle = legend[char];
      ctx.fillRect(x, y, 1, 1);
    }),
  );
  texture.refresh();
}
