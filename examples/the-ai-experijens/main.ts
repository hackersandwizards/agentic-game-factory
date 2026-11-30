import "@fontsource/press-start-2p/latin-400.css";
import Phaser from "phaser";
import { bakeCeo } from "./ceo";
import { bakeColleague } from "./colleague";
import { judge, MYTHS, outcome, type Myth, type Score } from "./duel";
import { bakeHero } from "./hero";
import { onKey } from "./keys";
import { crisp } from "./text";

const WIDTH = 320;
const HEIGHT = 180;
const FLOOR_Y = 152;
const SPEED = 60;
const WORLD_WIDTH = 640;
const BAR_X = 400;
const HALF_HERO = 16;
const COLLEAGUE_X = 280;
const CEO_X = 440;
const TALK_RANGE = 40;
const PANEL_Y = 136;
const LINE_HEIGHT = 10;
const SAND = "#d9b382";
const AMBER = "#f59e0b";
const RED = "#e2694f";
const TEXT: Phaser.Types.GameObjects.Text.TextStyle = {
  fontFamily: '"Press Start 2P"',
  fontSize: "8px",
  color: SAND,
};

class Office extends Phaser.Scene {
  hero!: Phaser.GameObjects.Image;
  duel: Myth | null = null;
  highlight = 0;
  answered = false;
  readonly score: Score = { you: 0, them: 0, learned: [] };
  /** The CEO's brush-off shows: the colleague is not beaten yet. */
  locked = false;
  won = false;
  private beaten = false;
  private boss = false;
  private round = 0;
  private scoreText!: Phaser.GameObjects.Text;
  private panel!: Phaser.GameObjects.Container;
  private mythText!: Phaser.GameObjects.Text;
  private comebackTexts!: Phaser.GameObjects.Text[];
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor() {
    super("office");
  }

  create() {
    bakeHero(this);
    bakeColleague(this);
    bakeCeo(this);
    this.add.rectangle(0, 0, BAR_X, FLOOR_Y, 0x8b3a2e).setOrigin(0);
    this.add.rectangle(64, 40, 48, 64, 0x1f2a44).setOrigin(0);
    this.add.rectangle(BAR_X + 114, 24, 12, 8, 0xf59e0b).setOrigin(0);
    this.add.rectangle(BAR_X + 60, 116, 120, FLOOR_Y - 116, 0x2fa39a).setOrigin(0);
    this.add.rectangle(0, FLOOR_Y, WORLD_WIDTH, HEIGHT - FLOOR_Y, 0xd9b382).setOrigin(0);
    this.add.rectangle(COLLEAGUE_X + 20, 128, 48, FLOOR_Y - 128, 0x1f2a44).setOrigin(0);
    this.add.image(COLLEAGUE_X, FLOOR_Y + 4, "colleague").setOrigin(0.5, 1);
    this.add.image(CEO_X, FLOOR_Y + 4, "ceo").setOrigin(0.5, 1);
    this.hero = this.add.image(WIDTH / 2, FLOOR_Y + 4, "hero").setOrigin(0.5, 1);
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, HEIGHT).startFollow(this.hero, true);
    this.cursors = this.input.keyboard!.createCursorKeys();

    this.mythText = this.add
      .text(WIDTH / 2, 104, "", {
        ...TEXT,
        color: "#5cc4bb",
        align: "center",
        wordWrap: { width: WIDTH - 16 },
      })
      .setOrigin(0.5, 1)
      .setStroke("#0b1118", 4)
      .setScrollFactor(0)
      .setVisible(false);
    crisp(this.mythText);
    this.scoreText = crisp(
      this.add
        .text(WIDTH / 2, 4, "", TEXT)
        .setOrigin(0.5, 0)
        .setStroke("#0b1118", 4),
    );
    // From x 0, a letter left of the 38: the first one marks a learned comeback.
    this.comebackTexts = [0, 1, 2, 3].map((line) =>
      crisp(this.add.text(0, PANEL_Y + 4 + line * LINE_HEIGHT, "", TEXT)),
    );
    this.panel = this.add
      .container(0, 0, [
        this.scoreText,
        this.add.rectangle(0, PANEL_Y, WIDTH, HEIGHT - PANEL_Y, 0x0b1118).setOrigin(0),
        ...this.comebackTexts,
      ])
      .setScrollFactor(0)
      .setVisible(false);
    onKey(this, "keydown-SPACE", () => this.talk());
    onKey(this, "keydown-ENTER", () => {
      if (this.duel && !this.answered) this.answer(this.duel);
    });
    onKey(this, "keydown-DOWN", () => this.moveHighlight(this.highlight + 1));
    onKey(this, "keydown-UP", () => this.moveHighlight(this.highlight - 1));
  }

  get outcome() {
    return outcome(this.score);
  }

  private ask() {
    const myth = MYTHS[this.round % MYTHS.length];
    this.duel = myth;
    this.answered = false;
    this.mythText.setText(myth.myth);
    this.comebackTexts.forEach((text, line) => {
      const comeback = myth.comebacks[line];
      text.setText((this.score.learned.includes(comeback) ? "*" : " ") + comeback).setColor(SAND);
    });
    this.moveHighlight(0);
    this.showScore();
  }

  private answer(myth: Myth) {
    judge(myth, this.highlight, this.score);
    this.answered = true;
    this.comebackTexts[this.highlight].setColor(RED);
    this.comebackTexts[myth.right].setColor(AMBER);
    this.showScore();
    if (this.outcome === "won") this.mythText.setText("Fine, you win this one.");
    if (this.outcome === "lost") this.mythText.setText("Ha! Come back when you know more.");
  }

  private showScore() {
    this.scoreText.setText(`You ${this.score.you} : ${this.score.them} Them`);
  }

  private moveHighlight(to: number) {
    if (!this.duel || this.answered) return;
    this.comebackTexts[this.highlight].setColor(SAND);
    this.highlight = Phaser.Math.Clamp(to, 0, this.comebackTexts.length - 1);
    this.comebackTexts[this.highlight].setColor(AMBER);
  }

  private talk() {
    if (this.won) return;
    if (this.locked) {
      this.locked = false;
      this.mythText.setVisible(false);
    } else if (!this.duel) this.approach();
    else if (!this.answered) return;
    else if (this.outcome) this.close(this.outcome === "won");
    else {
      this.round++;
      this.ask();
    }
  }

  /** Space outside a duel: whoever stands in range duels, the CEO only once the colleague is beaten. */
  private approach() {
    const boss = Math.abs(this.hero.x - CEO_X) <= TALK_RANGE;
    if (!boss && Math.abs(this.hero.x - COLLEAGUE_X) > TALK_RANGE) return;
    this.mythText.setVisible(true);
    if (boss && !this.beaten) {
      this.locked = true;
      // TODO(Jens): the CEO's brush-off, at most 38 letters.
      this.mythText.setText("Beat my people first.");
      return;
    }
    this.boss = boss;
    this.score.you = 0;
    this.score.them = 0;
    this.round = 0;
    this.panel.setVisible(true);
    this.ask();
  }

  private close(won: boolean) {
    this.duel = null;
    this.panel.setVisible(false);
    this.mythText.setVisible(false);
    if (!won) return;
    if (!this.boss) {
      this.beaten = true;
      return;
    }
    this.won = true;
    this.add.rectangle(0, 0, WIDTH, HEIGHT, 0x0b1118, 0.85).setOrigin(0).setScrollFactor(0);
    // TODO(Jens): the win line, at most 38 letters to a line.
    this.children.bringToTop(this.mythText.setText("You leave as a consultant.").setVisible(true));
  }

  update(_time: number, delta: number) {
    if (this.duel || this.locked || this.won) return;
    const direction = Number(this.cursors.right.isDown) - Number(this.cursors.left.isDown);
    if (direction === 0) return;
    const x = this.hero.x + (direction * SPEED * delta) / 1000;
    this.hero.x = Phaser.Math.Clamp(x, HALF_HERO, WORLD_WIDTH - HALF_HERO);
    this.hero.setFlipX(direction < 0);
  }
}

await document.fonts.load('8px "Press Start 2P"');
// Pixel art: the small canvas is scaled by the largest whole number that fits the window.
const game = new Phaser.Game({
  type: Phaser.AUTO,
  width: WIDTH,
  height: HEIGHT,
  pixelArt: true,
  backgroundColor: "#1f2a44",
  scale: { mode: Phaser.Scale.NONE, zoom: Phaser.Scale.MAX_ZOOM, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: Office,
});
addEventListener("resize", () => game.scale.setMaxZoom());
// On window so the tests can read game state.
Object.assign(window, { game });
