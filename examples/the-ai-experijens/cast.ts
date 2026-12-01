import Phaser from "phaser";
import { AMBER, floorTop, FLOOR_Y, HEIGHT, NIGHT, SAND, TEAL, WIDTH } from "./place";
import { crisp } from "./text";

type Sprite = Phaser.GameObjects.Sprite;

const LETTERS_PER_MOUTH = 8;
/**
 * Each character: how long a still frame holds between breaths, their own pace so they never breathe in step, and
 * the colour of their lines, picked per person to read on the dark: his cap, the CEO's tie.
 */
const CAST = {
  hero: { breath: 1300, voice: "#f4b6c8" },
  birte: { breath: 1100, voice: TEAL[0] },
  okan: { breath: 1350, voice: "#e88a50" },
  frauke: { breath: 1200, voice: "#86b86a" },
  vp: { breath: 1500, voice: "#8fb8e8" },
  lasse: { breath: 1050, voice: "#dcb44a" },
  priya: { breath: 1400, voice: "#f07080" },
  torben: { breath: 1150, voice: "#9ccc6a" },
  cpto: { breath: 1250, voice: "#c9a0e8" },
  henrike: { breath: 1450, voice: "#f08a76" },
  jannik: { breath: 1000, voice: "#6fc3e0" },
  sven: { breath: 1600, voice: "#e8c878" },
  ceo: { breath: 1700, voice: AMBER },
};
type Character = keyof typeof CAST;
/** Everyone but him: who duels him. */
export type Opponent = Exclude<Character, "hero">;

/** Ends whatever the character was doing: still, a breath out, still, a breath out, a blink, and over again. */
export const idle = (sprite: Sprite) => sprite.chain().play(`${sprite.texture.key}-idle`);

/**
 * Puts a character on floor `floor` at `x`, idle, with a talk animation that flaps the mouth and ends still. The frames
 * are those of `poses` in bake.ts: 1 talks, 2 breathes out, 3 blinks.
 */
export function addCharacter(scene: Phaser.Scene, key: Character, x: number, floor = 0) {
  const hold = CAST[key].breath;
  scene.anims.create({
    key: `${key}-talk`,
    frames: [
      { key, frame: 1 },
      { key, frame: 0 },
    ],
    frameRate: 8,
  });
  scene.anims.create({
    key: `${key}-idle`,
    frames: [
      { key, frame: 0, duration: hold },
      { key, frame: 2, duration: hold * 0.8 },
      { key, frame: 0, duration: hold },
      { key, frame: 2, duration: hold * 0.8 },
      { key, frame: 3, duration: 150 },
    ],
    repeat: -1,
  });
  return idle(scene.add.sprite(x, floorTop(floor) + FLOOR_Y + 4, key).setOrigin(0.5, 1));
}

/**
 * The one spoken line: above its speaker's head in their colour while their mouth moves, or mid-screen from the
 * narrator. A reply waits behind it with `after` and goes when a new line comes or the line is hushed.
 */
export class Speech {
  readonly line: Phaser.GameObjects.Text;
  private speaker: Sprite | null = null;
  private reply: Phaser.Time.TimerEvent | null = null;
  private readonly scene: Phaser.Scene;

  constructor(scene: Phaser.Scene, style: Phaser.Types.GameObjects.Text.TextStyle) {
    this.scene = scene;
    this.line = scene.add
      .text(0, 0, "", { ...style, align: "center", wordWrap: { width: WIDTH - 16 } })
      .setOrigin(0.5, 1)
      .setStroke(NIGHT, 4)
      .setVisible(false);
    crisp(this.line);
  }

  say(speaker: Sprite | null, text: string) {
    this.hush();
    this.speaker = speaker;
    // The narrator's line stays fixed to the screen while he walks on.
    this.line
      .setText(text)
      .setVisible(true)
      .setScrollFactor(speaker ? 1 : 0);
    if (!speaker) {
      this.line.setColor(SAND).setPosition(WIDTH / 2, HEIGHT / 2);
      return;
    }
    const { scrollX } = this.scene.cameras.main;
    const half = this.line.width / 2 + 4;
    const x = Phaser.Math.Clamp(speaker.x, scrollX + half, scrollX + WIDTH - half);
    this.line
      .setColor(CAST[speaker.texture.key as Character].voice)
      .setPosition(Math.round(x), speaker.y - speaker.height - 4);
    speaker
      .chain()
      .play({ key: `${speaker.texture.key}-talk`, repeat: Math.ceil(text.length / LETTERS_PER_MOUTH) })
      .chain(`${speaker.texture.key}-idle`);
  }

  /** Runs `then` after `delay` ms, unless a new line or `hush` comes first. */
  after(delay: number, then: () => void) {
    this.reply = this.scene.time.delayedCall(delay, then);
  }

  /** Runs the waiting reply on the next frame instead of after its delay. */
  hurry() {
    this.reply?.remove(true);
  }

  /** Ends the line, and a reply still waiting behind it. */
  hush() {
    this.reply?.remove();
    this.reply = null;
    if (this.speaker) idle(this.speaker);
    this.speaker = null;
    this.line.setVisible(false);
  }
}
