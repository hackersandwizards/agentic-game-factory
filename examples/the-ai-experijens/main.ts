import "@fontsource/press-start-2p/latin-400.css";
import Phaser from "phaser";
import { addBuilding } from "./building";
import { idle, Speech } from "./cast";
import { CHATS, type Chat } from "./chat";
import { atLift, ride } from "./elevator";
import { judge, outcome, seeded, type Myth, type Score } from "./duel";
import { addHero, bakeHero } from "./hero";
import { held, onKey } from "./keys";
import { addStaff, type Person } from "./roster";
import { Panel } from "./panel";
import { bakePeople } from "./people";
import { STAFF, type Post } from "./staff";
import { AMBER, DUSK, FLOOR_COUNT, floorTop, HEIGHT, RED, SPLIT_X, WIDTH, WORLD_WIDTH } from "./place";
import { Scorecard } from "./scorecard";
import { TEXT } from "./text";
import { Title } from "./title";
import { jukebox, music, sfx, toggleMute } from "./sound";

const SPEED = 60;
const HALF_HERO = 16;
const TALK_RANGE = 40;
const VERDICT = { won: "Fine, you win this one.", lost: "Ha! Come back when you know more." };
/** How long his comeback shows before the opponent answers: the next myth, or the final line. */
const REPLY_DELAY = 1200;
/** How long the final line stays after the duel closes. */
const LAST_WORD = 2000;
/** The narrator's tabloid headline after the final line, at most 38 letters to a line, two lines. */
const HEADLINE = { won: "GO-TO GUY FLATTENS OFFICE HYPE!", lost: "AI GURU STUMPED! BACK TO THE MANUAL" };
const HEADLINE_TIME = 2500;
// TODO(Jens): his line at the closed elevator, at most 38 letters.
const LIFT_CLOSED = "Closed. My boss here comes first.";

class Office extends Phaser.Scene {
  hero!: Phaser.GameObjects.Sprite;
  colleague!: Phaser.GameObjects.Sprite;
  speech!: Speech;
  duel: Myth | null = null;
  answered = false;
  readonly score: Score = { you: 0, them: 0, learned: [], right: 0, picks: 0 };
  /** The floor he is on, 0 the lowest. */
  floor = 0;
  /** A boss's brush-off shows: a colleague on their floor is not beaten yet. */
  locked = false;
  won = false;
  /** The talk before an opponent's first duel, `null` outside it. */
  chat: Chat | null = null;
  /** The choice he picked in the open chat, -1 until he picks. */
  branch = -1;
  private replied = false;
  private readonly chatted = new Set<Chat>();
  private people: Person[] = [];
  private readonly beaten = new Set<Post>();
  /** Who he talks to: the opponent of the open chat or duel, or the last one. */
  private met: Person | null = null;
  private round = 0;
  private panel!: Panel;
  scorecard!: Scorecard;
  readonly jukebox = jukebox;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor() {
    super("office");
  }

  create() {
    bakeHero(this);
    bakePeople(this);
    addBuilding(this);
    const seed = new URLSearchParams(location.search).get("seed");
    const random = seeded(seed === null ? Math.floor(Math.random() * 2 ** 32) : Number(seed));
    this.people = addStaff(this, random);
    this.colleague = this.people[0].sprite;
    this.hero = addHero(this, WIDTH / 2);
    this.cameras.main.setBounds(0, floorTop(0), WORLD_WIDTH, HEIGHT).startFollow(this.hero, true);
    this.cursors = this.input.keyboard!.createCursorKeys();

    this.speech = new Speech(this, TEXT);
    this.panel = new Panel(this, TEXT);
    this.scorecard = new Scorecard(this, TEXT);
    onKey(this, "keydown-SPACE", () => this.talk());
    onKey(this, "keydown-ENTER", () => {
      if (!this.choosing) return;
      if (this.duel) this.answer(this.duel);
      else if (this.chat) this.choose(this.chat);
    });
    onKey(this, "keydown-DOWN", () =>
      this.choosing ? this.moveHighlight(this.highlight + 1) : this.takeLift(-1),
    );
    onKey(this, "keydown-UP", () =>
      this.choosing ? this.moveHighlight(this.highlight - 1) : this.takeLift(1),
    );
    onKey(this, "keydown-M", toggleMute);
  }

  /** The panel line he has chosen, read by the tests. */
  get highlight() {
    return this.panel.highlight;
  }

  /** The elevator goes up from this floor: its boss is beaten. */
  get liftOpen() {
    return STAFF[this.floor].every((post) => !post.boss || this.beaten.has(post));
  }

  /** Up or down at the door, while he is free to walk: up only once the elevator is open. */
  private takeLift(step: 1 | -1) {
    const to = this.floor + step;
    if (this.busy || !atLift(this.hero) || to < 0 || to >= FLOOR_COUNT) return;
    if (step > 0 && !this.liftOpen) {
      this.speech.say(this.hero, LIFT_CLOSED);
      this.speech.after(LAST_WORD, () => this.speech.hush());
      return;
    }
    this.speech.hush();
    this.floor = to;
    ride(this, this.hero, this.floor);
  }

  /** In a chat, a duel, a brush-off or the win: he cannot walk or ride. */
  private get busy() {
    return this.duel !== null || this.chat !== null || this.locked || this.won;
  }

  get outcome() {
    return outcome(this.score);
  }

  private ask() {
    const { myths } = this.met!;
    const myth = myths[this.round % myths.length];
    this.duel = myth;
    this.answered = false;
    this.speech.say(this.opponent, myth.myth);
    this.panel.show(
      myth.comebacks.map((comeback) => (this.score.learned.includes(comeback) ? "*" : " ") + comeback),
    );
    this.showScore();
  }

  private get choosing() {
    return (this.duel !== null && !this.answered) || (this.chat !== null && this.branch < 0);
  }

  private answer(myth: Myth) {
    judge(myth, this.highlight, this.score);
    (this.highlight === myth.right ? sfx.right : sfx.wrong)();
    this.scorecard.count(this.score);
    this.answered = true;
    this.panel.colour(this.highlight, RED);
    this.panel.colour(myth.right, AMBER);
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
    return this.met!.sprite;
  }

  private showScore() {
    this.panel.score(`You ${this.score.you} : ${this.score.them} Them`);
  }

  private moveHighlight(to: number) {
    if (!this.choosing) return;
    const from = this.highlight;
    this.panel.move(to);
    if (this.highlight !== from) sfx.click();
  }

  private talk() {
    // A reload starts a fresh game on the title, which shows the new best.
    if (this.won) return location.reload();
    if (this.locked) {
      this.locked = false;
      this.speech.hush();
    } else if (this.chat) this.chatOn(this.chat);
    else if (!this.duel) this.approach();
    else if (this.answered) this.speech.hurry();
  }

  /** Space outside a duel: whoever stands in range on his floor duels, a boss only once their floor's colleagues are beaten. */
  private approach() {
    const met = this.people.find(
      ({ sprite, floor }) => floor === this.floor && Math.abs(this.hero.x - sprite.x) <= TALK_RANGE,
    );
    if (!met) return;
    this.met = met;
    // update() stops at a duel or the brush-off, so he would keep stepping on the spot.
    idle(this.hero);
    if (met.post.boss && !STAFF[met.floor].every((post) => post.boss || this.beaten.has(post))) {
      this.locked = true;
      // TODO(Jens): the bosses' brush-off, at most 38 letters.
      this.speech.say(met.sprite, "Beat my people first.");
      return;
    }
    const chat = CHATS[met.post.key];
    if (!this.chatted.has(chat)) this.openChat(chat);
    else this.startDuel();
  }

  /** The opponent opens the chat, and his choices fill the panel. */
  private openChat(chat: Chat) {
    this.chatted.add(chat);
    this.chat = chat;
    this.branch = -1;
    this.replied = false;
    this.panel.score("");
    this.speech.say(this.opponent, chat.opener);
    this.panel.show(chat.choices.map((choice) => ` ${choice.say}`));
  }

  private choose(chat: Chat) {
    this.branch = this.highlight;
    this.panel.hide();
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
    this.ask();
  }

  /** The duel closes: the opponent's final line stays above them for a moment, or beating the CEO wins the game. */
  private end(outcome: keyof typeof VERDICT) {
    this.duel = null;
    this.panel.hide();
    if (outcome === "won") {
      this.beaten.add(this.met!.post);
      sfx.jingle();
    }
    if (outcome === "lost" || this.met!.floor < FLOOR_COUNT - 1 || !this.met!.post.boss) {
      this.speech.say(this.opponent, VERDICT[outcome]);
      this.speech.after(LAST_WORD, () => {
        this.speech.say(null, HEADLINE[outcome]);
        this.speech.after(HEADLINE_TIME, () => this.speech.hush());
      });
      return;
    }
    this.won = true;
    this.speech.hush();
    this.scorecard.certify(this.score);
  }

  update(_time: number, delta: number) {
    music(this.floor === FLOOR_COUNT - 1 && this.hero.x > SPLIT_X);
    if (this.busy) return;
    const right = this.cursors.right.isDown || held.has("RIGHT");
    const direction = Number(right) - Number(this.cursors.left.isDown || held.has("LEFT"));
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
  scene: [Title, Office],
});
addEventListener("resize", () => game.scale.setMaxZoom());
// On window so the tests can read game state.
Object.assign(window, { game });
