import "@fontsource/press-start-2p/latin-400.css";
import Phaser from "phaser";
import { bakeColleague } from "./colleague";
import { FIRST_MYTH, type Myth } from "./duel";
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
const TALK_RANGE = 40;
const PANEL_Y = 136;
const LINE_HEIGHT = 10;
const SAND = "#d9b382";
const AMBER = "#f59e0b";
const TEXT: Phaser.Types.GameObjects.Text.TextStyle = {
  fontFamily: '"Press Start 2P"',
  fontSize: "8px",
  color: SAND,
};

class Office extends Phaser.Scene {
  hero!: Phaser.GameObjects.Image;
  duel: Myth | null = null;
  highlight = 0;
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
    this.add.rectangle(0, 0, BAR_X, FLOOR_Y, 0x8b3a2e).setOrigin(0);
    this.add.rectangle(64, 40, 48, 64, 0x1f2a44).setOrigin(0);
    this.add.rectangle(BAR_X + 114, 24, 12, 8, 0xf59e0b).setOrigin(0);
    this.add.rectangle(BAR_X + 60, 116, 120, FLOOR_Y - 116, 0x2fa39a).setOrigin(0);
    this.add.rectangle(0, FLOOR_Y, WORLD_WIDTH, HEIGHT - FLOOR_Y, 0xd9b382).setOrigin(0);
    this.add.rectangle(COLLEAGUE_X + 20, 128, 48, FLOOR_Y - 128, 0x1f2a44).setOrigin(0);
    this.add.image(COLLEAGUE_X, FLOOR_Y + 4, "colleague").setOrigin(0.5, 1);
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
      .setStroke("#0b1118", 4);
    crisp(this.mythText);
    this.comebackTexts = [0, 1, 2, 3].map((line) =>
      crisp(this.add.text(8, PANEL_Y + 4 + line * LINE_HEIGHT, "", TEXT)),
    );
    this.panel = this.add
      .container(0, 0, [
        this.mythText,
        this.add.rectangle(0, PANEL_Y, WIDTH, HEIGHT - PANEL_Y, 0x0b1118).setOrigin(0),
        ...this.comebackTexts,
      ])
      .setScrollFactor(0)
      .setVisible(false);
    onKey(this, "keydown-SPACE", () => this.talk());
    onKey(this, "keydown-DOWN", () => this.moveHighlight(this.highlight + 1));
    onKey(this, "keydown-UP", () => this.moveHighlight(this.highlight - 1));
  }

  private openDuel(myth: Myth) {
    this.duel = myth;
    this.mythText.setText(myth.myth);
    this.comebackTexts.forEach((text, line) => text.setText(myth.comebacks[line]));
    this.moveHighlight(0);
    this.panel.setVisible(true);
  }

  private moveHighlight(to: number) {
    if (!this.duel) return;
    this.comebackTexts[this.highlight].setColor(SAND);
    this.highlight = Phaser.Math.Clamp(to, 0, this.comebackTexts.length - 1);
    this.comebackTexts[this.highlight].setColor(AMBER);
  }

  private talk() {
    if (this.duel) {
      // Until quest 4 counts the pick, confirming a comeback only closes the duel.
      this.duel = null;
      this.panel.setVisible(false);
    } else if (Math.abs(this.hero.x - COLLEAGUE_X) <= TALK_RANGE) this.openDuel(FIRST_MYTH);
  }

  update(_time: number, delta: number) {
    if (this.duel) return;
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
