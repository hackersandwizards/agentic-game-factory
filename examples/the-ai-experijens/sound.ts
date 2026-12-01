// Sound as code on one AudioContext, no audio files: the pattern of examples/present/systems/sound.ts.
const MUTE_KEY = "the-ai-experijens-muted";

/** What the tests read: the last effect played, and whether M muted everything. */
export const jukebox = {
  last: "",
  muted: (() => {
    try {
      return localStorage.getItem(MUTE_KEY) === "1";
    } catch {
      return false;
    }
  })(),
};

const audio = new AudioContext();
const master = audio.createGain();
master.gain.value = jukebox.muted ? 0 : 1;
master.connect(audio.destination);

// Phaser reads keys in its game loop, which autoplay rules may not count as a gesture, so real input events resume
// the context, until it runs.
const GESTURES = ["pointerdown", "keydown"];
const unlock = () => void audio.resume();
const listen = () => {
  for (const gesture of GESTURES)
    if (audio.state === "running") removeEventListener(gesture, unlock);
    else addEventListener(gesture, unlock);
};
audio.onstatechange = listen;
listen();

type Voice = { type: OscillatorType; volume: number; out?: AudioNode };

function tone(frequency: number, start: number, seconds: number, slide: number, voice: Voice) {
  const at = audio.currentTime + start;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = voice.type;
  osc.frequency.setValueAtTime(frequency, at);
  osc.frequency.exponentialRampToValueAtTime(frequency * slide, at + seconds);
  gain.gain.setValueAtTime(voice.volume, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
  osc.connect(gain).connect(voice.out ?? master);
  osc.start(at);
  osc.stop(at + seconds);
}

/** A note's frequency, counted in semitones from A4 at 440 Hz. */
const hz = (semitones: number) => 440 * 2 ** (semitones / 12);
const melody = (notes: number[], step: number, voice: Voice) =>
  notes.forEach((note, i) => tone(hz(note), i * step, step * 0.9, 1, voice));

const TICK: Voice = { type: "square", volume: 0.012 };
const CLICK: Voice = { type: "square", volume: 0.02 };
const BELL: Voice = { type: "triangle", volume: 0.06 };
const BUZZ: Voice = { type: "sawtooth", volume: 0.04 };

const effect = (name: string, play: () => void) => () => {
  jukebox.last = name;
  play();
};
export const sfx = {
  step: effect("step", () => tone(160, 0, 0.03, 0.5, TICK)),
  click: effect("click", () => tone(880, 0, 0.03, 1, CLICK)),
  right: effect("right", () => melody([7, 10, 15], 0.07, BELL)),
  wrong: effect("wrong", () => {
    tone(110, 0, 0.35, 0.8, BUZZ);
    tone(116, 0, 0.35, 0.8, BUZZ);
  }),
  jingle: effect("jingle", () => melody([3, 7, 10, 15, 10, 15, 19], 0.09, BELL)),
};

/**
 * A loop: `lead` pairs a note (semitones from A4) with its length in units, `bass` plays one note per `beat` units.
 * Both tunes are written for this game.
 */
interface Tune {
  unit: number;
  beat: number;
  lead: number[];
  bass: number[];
  leadVoice: Voice;
  bassVoice: Voice;
}

/** The office: a light C major figure in even eighths. */
const OFFICE: Tune = {
  unit: 0.2,
  beat: 2,
  // prettier-ignore
  lead: [7, 1, 10, 1, 12, 2, 10, 1, 7, 1, 8, 2, 5, 2, 7, 1, 3, 1, 5, 4,
         7, 1, 10, 1, 12, 2, 15, 1, 12, 1, 10, 2, 8, 1, 7, 1, 5, 2, 3, 4],
  bass: [-21, -14, -21, -14, -14, -19, -14, -19, -21, -14, -21, -14, -16, -9, -21, -21],
  leadVoice: { type: "triangle", volume: 0.018 },
  bassVoice: { type: "triangle", volume: 0.03 },
};

/** The bar: an A minor blues with a blue note, swung in triplet units, over a walking bass. */
const BAR: Tune = {
  unit: 0.14,
  beat: 3,
  // prettier-ignore
  lead: [7, 3, 5, 2, 3, 1, 0, 6, 3, 2, 5, 1, 6, 2, 7, 1, 10, 3, 7, 3,
         12, 3, 10, 2, 7, 1, 5, 3, 3, 3, 5, 2, 3, 1, 0, 9],
  bass: [-24, -21, -19, -17, -19, -21, -24, -29, -24, -21, -19, -17, -19, -18, -17, -29],
  leadVoice: { type: "square", volume: 0.012 },
  bassVoice: { type: "triangle", volume: 0.04 },
};

let tune: Tune | undefined;
let bus: GainNode | undefined; // a phrase is scheduled whole, so switching tunes cuts this bus off
let next = 0;

function phrase(at: number, { unit, beat, lead, bass, leadVoice, bassVoice }: Tune, out: GainNode) {
  let t = at - audio.currentTime;
  for (let i = 0; i < lead.length; i += 2) {
    tone(hz(lead[i]), t, lead[i + 1] * unit * 0.9, 1, { ...leadVoice, out });
    t += lead[i + 1] * unit;
  }
  bass.forEach((note, i) =>
    tone(hz(note), at - audio.currentTime + i * beat * unit, beat * unit * 0.6, 1, { ...bassVoice, out }),
  );
  return bass.length * beat * unit;
}

// One timer queues the playing tune a second ahead; a throttled background tab skips, never piles up.
setInterval(() => {
  if (!tune || !bus) return;
  next = Math.max(next, audio.currentTime + 0.05);
  while (next < audio.currentTime + 1) next += phrase(next, tune, bus);
}, 250);

/** Plays the bar's tune or the office's, switching only when the room changes. */
export function music(atBar: boolean) {
  const wanted = atBar ? BAR : OFFICE;
  if (wanted === tune) return;
  bus?.disconnect();
  bus = audio.createGain();
  bus.connect(master);
  tune = wanted;
  next = 0;
}

/** M mutes and unmutes music and effects; the choice survives a reload. */
export function toggleMute() {
  jukebox.muted = !jukebox.muted;
  master.gain.value = jukebox.muted ? 0 : 1;
  try {
    localStorage.setItem(MUTE_KEY, jukebox.muted ? "1" : "0");
  } catch {
    // storage blocked: the mute lasts until the page reloads
  }
}
