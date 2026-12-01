import type Phaser from "phaser";
import { SAND } from "./place";

/** Every line in the game: Press Start 2P at 8 px, 38 letters to the 320 px canvas. */
export const TEXT: Phaser.Types.GameObjects.Text.TextStyle = {
  fontFamily: '"Press Start 2P"',
  fontSize: "8px",
  color: SAND,
};

/**
 * Keeps a text 1-bit: the browser antialiases even a pixel font, which reads soft once the canvas is scaled up.
 * Each time the text redraws its canvas (Phaser restores the context just before the upload), every pixel turns
 * fully on or off.
 */
export function crisp(text: Phaser.GameObjects.Text) {
  const { canvas, context } = text;
  const restore = context.restore.bind(context);
  context.restore = () => {
    restore();
    if (!canvas.width || !canvas.height) return;
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
    for (let i = 3; i < pixels.data.length; i += 4) pixels.data[i] = pixels.data[i] < 128 ? 0 : 255;
    context.putImageData(pixels, 0, 0);
  };
  return text.updateText();
}
