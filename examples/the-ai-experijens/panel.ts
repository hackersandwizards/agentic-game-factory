import Phaser from "phaser";
import { AMBER, HEIGHT, NIGHT, SAND, WIDTH } from "./place";
import { crisp } from "./text";

const PANEL_Y = 136;
const LINE_HEIGHT = 10;

/** The panel over the bottom of the screen: four choices, one highlighted, and the score line at the top. */
export class Panel {
  highlight = 0;
  private readonly lines: Phaser.GameObjects.Text[];
  private readonly scoreLine: Phaser.GameObjects.Text;
  private readonly box: Phaser.GameObjects.Container;
  private count = 0;

  constructor(scene: Phaser.Scene, style: Phaser.Types.GameObjects.Text.TextStyle) {
    this.scoreLine = crisp(
      scene.add
        .text(WIDTH / 2, 4, "", style)
        .setOrigin(0.5, 0)
        .setStroke(NIGHT, 4),
    );
    // From x 0, a letter left of the 38: the first one marks a learned comeback.
    this.lines = [0, 1, 2, 3].map((line) =>
      crisp(scene.add.text(0, PANEL_Y + 4 + line * LINE_HEIGHT, "", style)),
    );
    this.box = scene.add
      .container(0, 0, [
        this.scoreLine,
        scene.add.rectangle(0, PANEL_Y, WIDTH, HEIGHT - PANEL_Y, 0x0b1118).setOrigin(0),
        ...this.lines,
      ])
      .setScrollFactor(0)
      .setVisible(false);
  }

  /** Shows the panel with `lines`, each starting with its margin letter, and highlights the first. */
  show(lines: string[]) {
    this.count = lines.length;
    this.lines.forEach((text, line) => text.setText(lines[line] ?? "").setColor(SAND));
    this.box.setVisible(true);
    this.highlight = 0;
    this.lines[0].setColor(AMBER);
  }

  hide() {
    this.box.setVisible(false);
  }

  /** Moves the highlight to line `to`, kept among the lines that hold a choice. */
  move(to: number) {
    this.lines[this.highlight].setColor(SAND);
    this.highlight = Phaser.Math.Clamp(to, 0, this.count - 1);
    this.lines[this.highlight].setColor(AMBER);
  }

  colour(line: number, colour: string) {
    this.lines[line].setColor(colour);
  }

  score(text: string) {
    this.scoreLine.setText(text);
  }
}
