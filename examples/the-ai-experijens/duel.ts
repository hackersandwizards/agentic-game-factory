export interface Myth {
  myth: string;
  /** Four of them, each at most 38 letters: one line of the panel. */
  comebacks: string[];
  /** The index of the comeback that wins the exchange. */
  right: number;
}

export interface Score {
  you: number;
  them: number;
  /** The right comebacks a wrong pick showed, each once. */
  learned: string[];
}

const WIN_POINTS = 3;

// TODO(Jens): placeholders until you write the myths and their four comebacks.
export const MYTHS: Myth[] = [
  {
    myth: "AI just guesses the next word. It can't really do anything.",
    comebacks: [
      "So do you, and you still got hired.",
      "True. Let's go back to fax machines.",
      "It's magic. Nobody knows how.",
      "Guessing well is called a skill.",
    ],
    right: 3,
  },
  {
    myth: "AI will take all our jobs by next year.",
    comebacks: [
      "Good. I wanted Fridays off anyway.",
      "It takes tasks, not whole jobs.",
      "Yours first, if you keep saying that.",
      "No, robots are far too lazy.",
    ],
    right: 1,
  },
  {
    myth: "You can't trust AI. It makes everything up.",
    comebacks: [
      "Then check it, like any colleague.",
      "It never lies. It read the internet.",
      "Same goes for the canteen menu.",
      "Only on Mondays, to be fair.",
    ],
    right: 0,
  },
];

// TODO(Jens): placeholders. The CEO's hype: each right comeback is one the colleague's myths teach.
export const CEO_MYTHS: Myth[] = [
  {
    myth: "Our new AI is never wrong. I asked it myself.",
    comebacks: [
      "It never lies. It read the internet.",
      "Only on Mondays, to be fair.",
      "Then check it, like any colleague.",
      "Same goes for the canteen menu.",
    ],
    right: 2,
  },
  {
    myth: "The AI does everyone's job now. Fire them all.",
    comebacks: [
      "It takes tasks, not whole jobs.",
      "No, robots are far too lazy.",
      "Good. I wanted Fridays off anyway.",
      "Yours first, if you keep saying that.",
    ],
    right: 0,
  },
  {
    myth: "It's only autocomplete, so the budget is zero.",
    comebacks: [
      "It's magic. Nobody knows how.",
      "True. Let's go back to fax machines.",
      "So do you, and you still got hired.",
      "Guessing well is called a skill.",
    ],
    right: 3,
  },
];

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
