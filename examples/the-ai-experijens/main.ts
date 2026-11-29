import Phaser from "phaser";
import { bakeHero } from "./hero";

const WIDTH = 320;
const HEIGHT = 180;
const FLOOR_Y = 152;
const SPEED = 60;
const WORLD_WIDTH = 640;
const BAR_X = 400;
const HALF_HERO = 16;

class Office extends Phaser.Scene {
  hero!: Phaser.GameObjects.Image;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor() {
    super("office");
  }

  create() {
    bakeHero(this);
    this.add.rectangle(0, 0, BAR_X, FLOOR_Y, 0x8b3a2e).setOrigin(0);
    this.add.rectangle(64, 40, 48, 64, 0x1f2a44).setOrigin(0);
    this.add.rectangle(BAR_X + 114, 24, 12, 8, 0xf59e0b).setOrigin(0);
    this.add.rectangle(BAR_X + 60, 116, 120, FLOOR_Y - 116, 0x2fa39a).setOrigin(0);
    this.add.rectangle(0, FLOOR_Y, WORLD_WIDTH, HEIGHT - FLOOR_Y, 0xd9b382).setOrigin(0);
    this.hero = this.add.image(WIDTH / 2, FLOOR_Y + 4, "hero").setOrigin(0.5, 1);
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, HEIGHT).startFollow(this.hero, true);
    this.cursors = this.input.keyboard!.createCursorKeys();
  }

  update(_time: number, delta: number) {
    const direction = Number(this.cursors.right.isDown) - Number(this.cursors.left.isDown);
    if (direction === 0) return;
    const x = this.hero.x + (direction * SPEED * delta) / 1000;
    this.hero.x = Phaser.Math.Clamp(x, HALF_HERO, WORLD_WIDTH - HALF_HERO);
    this.hero.setFlipX(direction < 0);
  }
}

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
