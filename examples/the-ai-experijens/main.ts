import "@fontsource/press-start-2p/latin-400.css";
import Phaser from "phaser";
import { bakeBuilding } from "./building";
import { addCharacter, idle, Speech } from "./cast";
import { CHATS, type Chat } from "./chat";
import { bakeCeo } from "./ceo";
import { bakeColleague } from "./colleague";
import { judge, outcome, type Myth, type Score } from "./duel";
import { bakeHero, HERO_WALK } from "./hero";
import { onKey } from "./keys";
import { FLOORS } from "./myths";
import { AMBER, CEO_X, COLLEAGUE_X, DUSK, HEIGHT, NIGHT, SAND, WIDTH, WORLD_WIDTH } from "./place";
import { crisp } from "./text";

const SPEED = 60;
const HALF_HERO = 16;
const TALK_RANGE = 40;
const PANEL_Y = 136;
const COLLEAGUE_MYTHS = FLOORS[0].colleagues[0].myths;
const CEO_MYTHS = FLOORS[FLOORS.length - 1].boss.myths;
const LINE_HEIGHT = 10;
const RED = "#e2694f";
const VERDICT = { won: "Fine, you win this one.", lost: "Ha! Come back when you know more." };
/** How long his comeback shows before the opponent answers: the next myth, or the final line. */
const REPLY_DELAY = 1200;
/** How long the final line stays after the duel closes. */
const LAST_WORD = 2000;
const TEXT: Phaser.Types.GameObjects.Text.TextStyle = {
  fontFamily: '"Press Start 2P"',
  fontSize: "8px",
  color: SAND,
};

class Office extends Phaser.Scene {
  hero!: Phaser.GameObjects.Sprite;
  colleague!: Phaser.GameObjects.Sprite;
  ceo!: Phaser.GameObjects.Sprite;
  speech!: Speech;
  duel: Myth | null = null;
  highlight = 0;
  answered = false;
  readonly score: Score = { you: 0, them: 0, learned: [] };
  /** The CEO's brush-off shows: the colleague is not beaten yet. */
  locked = false;
  won = false;
  /** The talk before an opponent's first duel, `null` outside it. */
  chat: Chat | null = null;
  /** The choice he picked in the open chat, -1 until he picks. */
  branch = -1;
  private replied = false;
  private readonly chatted = new Set<Chat>();
  private beaten = false;
  private boss = false;
  private round = 0;
  private scoreText!: Phaser.GameObjects.Text;
  private panel!: Phaser.GameObjects.Container;
  private comebackTexts!: Phaser.GameObjects.Text[];
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor() {
    super("office");
  }

  create() {
    bakeHero(this);
    bakeColleague(this);
    bakeCeo(this);
    bakeBuilding(this);
    this.add.image(0, 0, "building").setOrigin(0);
    this.colleague = addCharacter(this, "colleague", COLLEAGUE_X);
    this.ceo = addCharacter(this, "ceo", CEO_X);
    this.hero = addCharacter(this, "hero", WIDTH / 2);
    this.anims.create({
      key: "walk",
      frames: HERO_WALK.map((frame) => ({ key: "hero", frame })),
      frameRate: 8,
      repeat: -1,
    });
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, HEIGHT).startFollow(this.hero, true);
    this.cursors = this.input.keyboard!.createCursorKeys();

    this.speech = new Speech(this, TEXT);
    this.scoreText = crisp(
      this.add
        .text(WIDTH / 2, 4, "", TEXT)
        .setOrigin(0.5, 0)
        .setStroke(NIGHT, 4),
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
      if (!this.choosing) return;
      if (this.duel) this.answer(this.duel);
      else if (this.chat) this.choose(this.chat);
    });
    onKey(this, "keydown-DOWN", () => this.moveHighlight(this.highlight + 1));
    onKey(this, "keydown-UP", () => this.moveHighlight(this.highlight - 1));
  }

  get outcome() {
    return outcome(this.score);
  }

  private ask() {
    const myths = this.boss ? CEO_MYTHS : COLLEAGUE_MYTHS;
    const myth = myths[this.round % myths.length];
    this.duel = myth;
    this.answered = false;
    this.speech.say(this.opponent, myth.myth);
    this.showOptions(
      myth.comebacks.map((comeback) => (this.score.learned.includes(comeback) ? "*" : " ") + comeback),
    );
    this.showScore();
  }

  /** Fills the panel with `lines`, each starting with its margin letter, and highlights the first. */
  private showOptions(lines: string[]) {
    this.comebackTexts.forEach((text, line) => text.setText(lines[line] ?? "").setColor(SAND));
    this.moveHighlight(0);
  }

  /** How many panel lines hold a choice. */
  private get options() {
    return (this.chat?.choices ?? this.duel?.comebacks ?? []).length;
  }

  private get choosing() {
    return (this.duel !== null && !this.answered) || (this.chat !== null && this.branch < 0);
  }

  private answer(myth: Myth) {
    judge(myth, this.highlight, this.score);
    this.answered = true;
    this.comebackTexts[this.highlight].setColor(RED);
    this.comebackTexts[myth.right].setColor(AMBER);
    this.showScore();
    this.speech.say(this.hero, myth.comebacks[this.highlight]);
    this.speech.after(REPLY_DELAY, () => this.respond());
  }

  /** The opponent answers his comeback: with the next myth, or by ending the duel. Space after a comeback hurries it. */
  private respond() {
    if (this.outcome) return this.end(this.outcome);
    this.round++;
    this.ask();
  }

  private get opponent() {
    return this.boss ? this.ceo : this.colleague;
  }

  private showScore() {
    this.scoreText.setText(`You ${this.score.you} : ${this.score.them} Them`);
  }

  private moveHighlight(to: number) {
    if (!this.choosing) return;
    this.comebackTexts[this.highlight].setColor(SAND);
    this.highlight = Phaser.Math.Clamp(to, 0, this.options - 1);
    this.comebackTexts[this.highlight].setColor(AMBER);
  }

  private talk() {
    if (this.won) return;
    if (this.locked) {
      this.locked = false;
      this.speech.hush();
    } else if (this.chat) this.chatOn(this.chat);
    else if (!this.duel) this.approach();
    else if (this.answered) this.speech.hurry();
  }

  /** Space outside a duel: whoever stands in range duels, the CEO only once the colleague is beaten. */
  private approach() {
    const boss = Math.abs(this.hero.x - CEO_X) <= TALK_RANGE;
    if (!boss && Math.abs(this.hero.x - COLLEAGUE_X) > TALK_RANGE) return;
    // update() stops at a duel or the brush-off, so he would keep stepping on the spot.
    idle(this.hero);
    if (boss && !this.beaten) {
      this.locked = true;
      // TODO(Jens): the CEO's brush-off, at most 38 letters.
      this.speech.say(this.ceo, "Beat my people first.");
      return;
    }
    this.boss = boss;
    const chat = CHATS[this.opponent.texture.key as keyof typeof CHATS];
    if (this.chatted.has(chat)) this.startDuel();
    else this.openChat(chat);
  }

  /** The opponent opens the chat, and his choices fill the panel. */
  private openChat(chat: Chat) {
    this.chatted.add(chat);
    this.chat = chat;
    this.branch = -1;
    this.replied = false;
    this.scoreText.setText("");
    this.panel.setVisible(true);
    this.speech.say(this.opponent, chat.opener);
    this.showOptions(chat.choices.map((choice) => ` ${choice.say}`));
  }

  private choose(chat: Chat) {
    this.branch = this.highlight;
    this.panel.setVisible(false);
    this.speech.say(this.hero, chat.choices[this.branch].say);
  }

  /** Space in a chat: after his choice the opponent replies, and after the reply the duel starts. */
  private chatOn(chat: Chat) {
    if (this.branch < 0) return;
    if (!this.replied) {
      this.replied = true;
      this.speech.say(this.opponent, chat.choices[this.branch].reply);
      return;
    }
    this.chat = null;
    this.startDuel();
  }

  private startDuel() {
    this.score.you = 0;
    this.score.them = 0;
    this.round = 0;
    this.panel.setVisible(true);
    this.ask();
  }

  /** The duel closes: the opponent's final line stays above them for a moment, or beating the CEO wins the game. */
  private end(outcome: keyof typeof VERDICT) {
    this.duel = null;
    this.panel.setVisible(false);
    if (outcome === "won" && !this.boss) this.beaten = true;
    if (outcome === "lost" || !this.boss) {
      this.speech.say(this.opponent, VERDICT[outcome]);
      this.speech.after(LAST_WORD, () => this.speech.hush());
      return;
    }
    this.won = true;
    this.add.rectangle(0, 0, WIDTH, HEIGHT, 0x0b1118, 0.85).setOrigin(0).setScrollFactor(0);
    // TODO(Jens): the win line, at most 38 letters to a line.
    this.speech.say(null, "You leave as a consultant.");
    this.children.bringToTop(this.speech.line);
  }

  update(_time: number, delta: number) {
    if (this.duel || this.chat || this.locked || this.won) return;
    const direction = Number(this.cursors.right.isDown) - Number(this.cursors.left.isDown);
    this.hero.play(direction ? "walk" : "hero-idle", true);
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
  backgroundColor: DUSK,
  scale: { mode: Phaser.Scale.NONE, zoom: Phaser.Scale.MAX_ZOOM, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: Office,
});
addEventListener("resize", () => game.scale.setMaxZoom());
// On window so the tests can read game state.
Object.assign(window, { game });
