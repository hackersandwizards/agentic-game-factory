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
}

const WIN_POINTS = 3;

/** Counts one exchange into `score`: `pick` is the index of the comeback the player chose for `myth`. */
export function judge(myth: Myth, pick: number, score: Score): void {
  if (pick === myth.right) {
    score.you++;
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
