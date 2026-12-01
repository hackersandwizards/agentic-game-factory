export interface Myth {
  myth: string;
  /** Four of them, each at most 38 letters: one line of the panel. */
  comebacks: string[];
  /** The index of the comeback that wins the exchange. */
  right: number;
}

export interface Person {
  /** Invented, never a real colleague's. */
  name: string;
  myths: Myth[];
}

/** One floor of the building: three colleagues who teach comebacks, and the boss who tests them. */
export interface Floor {
  colleagues: Person[];
  boss: Person;
}

export interface Score {
  you: number;
  them: number;
  /** The right comebacks a wrong pick showed, each once. */
  learned: string[];
  /** Over the whole game, never reset: the right picks among all picks locked in. */
  right: number;
  picks: number;
}

const WIN_POINTS = 3;

/** Counts one exchange into `score`: `pick` is the index of the comeback the player chose for `myth`. */
export function judge(myth: Myth, pick: number, score: Score): void {
  score.picks++;
  if (pick === myth.right) {
    score.you++;
    score.right++;
    return;
  }
  score.them++;
  const right = myth.comebacks[myth.right];
  if (!score.learned.includes(right)) score.learned.push(right);
}

export function outcome(score: Score): "won" | "lost" | null {
  if (score.you >= WIN_POINTS) return "won";
  return score.them >= WIN_POINTS ? "lost" : null;
}

/** The share of right picks in percent, rounded down so that only a game without a mistake shows 100; `null` before the first pick. */
export function percent({ right, picks }: Score): number | null {
  return picks ? Math.floor((right * 100) / picks) : null;
}

/** The certificate is passed with more than this percent. */
const PASS_MARK = 80;

export const passed = (score: Score) => (percent(score) ?? 0) > PASS_MARK;

/** His title on the certificate, by the lowest percent that earns it: only a game without a mistake makes him a consultant. */
const RANKS: [number, string][] = [
  [100, "AI Consultant"],
  [81, "AI Lead"],
  [61, "Prompt Engineer"],
  [41, "Chatbot Whisperer"],
  [0, "Prompt Intern"],
];

export const rank = (percent: number) => RANKS.find(([least]) => percent >= least)![1];

/** A random number in [0, 1) that repeats for the same seed (mulberry32), so a test or `?seed=` replays a run. */
export function seeded(seed: number): () => number {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), seed | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates on a copy. */
function mix<T>(list: T[], random: () => number): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** The myths in a new order, each with its comebacks in a new order and `right` still on the same text. */
export const shuffled = (myths: Myth[], random: () => number): Myth[] =>
  mix(myths, random).map(({ myth, comebacks, right }) => {
    const order = mix(comebacks, random);
    return { myth, comebacks: order, right: order.indexOf(comebacks[right]) };
  });
