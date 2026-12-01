import Phaser from "phaser";
import { passed, percent, type Score } from "./duel";
import { AMBER, HEIGHT, NIGHT, RED, SAND, TEAL, WIDTH } from "./place";
import { crisp } from "./text";

const LINE_HEIGHT = 14;
// TODO(Jens): the certificate's wording, at most 38 letters a line.
const CERTIFICATE = ["CERTIFICATE", "The go-to guy leaves the building as", "AI CONSULTANT"];

/** His score over the whole game: live in the top-right corner from his first pick, and on the certificate at the end. */
export class Scorecard {
  readonly rate: Phaser.GameObjects.Text;
  /** The certificate's last line, PASSED or NOT PASSED; `null` until the game is won. */
  verdict: Phaser.GameObjects.Text | null = null;
  private readonly scene: Phaser.Scene;
  private readonly style: Phaser.Types.GameObjects.Text.TextStyle;

  constructor(scene: Phaser.Scene, style: Phaser.Types.GameObjects.Text.TextStyle) {
    this.scene = scene;
    this.style = style;
    this.rate = crisp(
      scene.add
        .text(WIDTH - 4, 4, "", style)
        .setOrigin(1, 0)
        .setStroke(NIGHT, 4)
        .setScrollFactor(0)
        .setVisible(false),
    );
  }

  /** After a pick: the corner shows the share of right picks so far. */
  count(score: Score) {
    this.rate.setText(`Score ${percent(score)}%`).setVisible(true);
  }

  /** The end of the game: the dimmed screen with the certificate, passed above the mark. */
  certify(score: Score) {
    this.rate.setVisible(false);
    const { scene } = this;
    scene.add.rectangle(0, 0, WIDTH, HEIGHT, 0x0b1118, 0.85).setOrigin(0).setScrollFactor(0);
    scene.add
      .rectangle(WIDTH / 2, HEIGHT / 2, WIDTH - 16, 6 * LINE_HEIGHT + 16, 0x1f2a44)
      .setStrokeStyle(2, Phaser.Display.Color.HexStringToColor(AMBER).color)
      .setScrollFactor(0);
    const ok = passed(score);
    const lines: [string, string][] = [
      [CERTIFICATE[0], AMBER],
      [CERTIFICATE[1], SAND],
      [CERTIFICATE[2], AMBER],
      [`Score ${percent(score) ?? 0}%`, SAND],
      ["More than 80% passes.", SAND],
      [ok ? "PASSED" : "NOT PASSED", ok ? TEAL[0] : RED],
    ];
    const top = HEIGHT / 2 - (lines.length * LINE_HEIGHT) / 2 + 3;
    const texts = lines.map(([text, color], line) =>
      crisp(
        scene.add
          .text(WIDTH / 2, top + line * LINE_HEIGHT, text, { ...this.style, color })
          .setOrigin(0.5, 0)
          .setScrollFactor(0),
      ),
    );
    this.verdict = texts.at(-1)!;
  }
}
