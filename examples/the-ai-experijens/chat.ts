/** A short talk before an opponent's first duel: they open, he picks a choice, they reply to it, and the duel starts. */
export interface Chat {
  /** At most two lines of 38 letters. */
  opener: string;
  /** Each `say` is one panel line of at most 37 letters; each `reply` at most two lines of 38. */
  choices: { say: string; reply: string }[];
}

/** Each opponent's chat, by their texture key. */
// TODO(Jens): placeholders until you write the chats.
export const CHATS: Record<"colleague" | "ceo", Chat> = {
  colleague: {
    opener: "Leaving already? Who fixes my prompts now?",
    choices: [
      { say: "You will. I taught you well.", reply: "Did you? Prove it. One last duel." },
      { say: "The intern, probably. Ask nicely.", reply: "Ha. Then show me you still know more." },
    ],
  },
  ceo: {
    opener: "Ah, our AI guy. I hear you're off to consult.",
    choices: [
      { say: "Somebody has to explain your slides.", reply: "Cheeky. Let's see if you've earned it." },
      { say: "Only if you stop saying synergy.", reply: "Never. Synergy is a strategy. Duel me." },
    ],
  },
};
