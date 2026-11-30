export interface Myth {
  myth: string;
  /** Four of them, each at most 38 letters: one line of the panel. */
  comebacks: string[];
}

// TODO(Jens): placeholder until you write the first myth and its four comebacks.
export const FIRST_MYTH: Myth = {
  myth: "AI just guesses the next word. It can't really do anything.",
  comebacks: [
    "So do you, and you still got hired.",
    "True. Let's go back to fax machines.",
    "It's magic. Nobody knows how.",
    "Guessing well is called a skill.",
  ],
};
