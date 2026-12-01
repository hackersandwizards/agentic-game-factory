import Phaser from "phaser";
import { bestLine, keptBest } from "./best";
import { onKey } from "./keys";
import { AMBER, SAND, TEAL, WIDTH } from "./place";
import { toggleMute } from "./sound";
import { crisp, TEXT } from "./text";

// TODO(Jens): the line under the name and the controls, at most 38 letters each.
const TAGLINE = "His last day. Their last AI myths.";
const CONTROLS = [
  "Left/Right  walk",
  "Space       talk, next line",
  "Up/Down     choose, ride the lift",
  "Return      lock in a comeback",
  "M           sound on or off",
];
const LINE_HEIGHT = 12;

/** The first screen: the name, the controls and this browser's best; Space starts the office. */
export class Title extends Phaser.Scene {
  /** The lines tests read: the name, and the best, hidden while none is kept. */
  name!: Phaser.GameObjects.Text;
  best!: Phaser.GameObjects.Text;

  constructor() {
    super("title");
  }

  create() {
    const line = (y: number, text: string, color = SAND) =>
      crisp(this.add.text(WIDTH / 2, y, text, { ...TEXT, color }).setOrigin(0.5, 0));
    this.name = line(20, "THE AI EXPERIJENS", AMBER);
    line(36, TAGLINE);
    // The font is monospaced: padding every line to the longest keeps the columns lined up.
    const width = Math.max(...CONTROLS.map((each) => each.length));
    CONTROLS.forEach((each, row) => line(62 + row * LINE_HEIGHT, each.padEnd(width)));
    const best = keptBest();
    this.best = line(134, bestLine(best), TEAL[0]).setVisible(best > 0);
    const go = line(156, "Press Space", AMBER);
    this.tweens.add({ targets: go, alpha: 0, duration: 600, yoyo: true, repeat: -1, hold: 400 });
    onKey(this, "keydown-SPACE", () => this.scene.start("office"));
    onKey(this, "keydown-M", toggleMute);
  }
}
