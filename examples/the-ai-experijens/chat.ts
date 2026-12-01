import type { Opponent } from "./cast";

/** A short talk before an opponent's first duel: they open, he picks a choice, they reply to it, and the duel starts. */
export interface Chat {
  /** At most two lines of 38 letters. */
  opener: string;
  /** Each `say` is one panel line of at most 37 letters; each `reply` at most two lines of 38. */
  choices: { say: string; reply: string }[];
}

/** Each opponent's chat, by their texture key. */
// TODO(Jens): placeholders until you write the chats.
export const CHATS: Record<Opponent, Chat> = {
  birte: {
    opener: "Leaving already? Who fixes my prompts now?",
    choices: [
      { say: "You will. I taught you well.", reply: "Did you? Prove it. One last duel." },
      { say: "The intern, probably. Ask nicely.", reply: "Ha. Then show me you still know more." },
    ],
  },
  okan: {
    opener: "Psst. I told the chatbot everything about our clients. Cool?",
    choices: [
      { say: "Please tell me you're joking.", reply: "Mostly. Let's see if you can scare me straight." },
      { say: "Cool. Very cool. Call legal.", reply: "Legal is busy. You'll have to duel me instead." },
    ],
  },
  frauke: {
    opener: "I don't type anything into AI. They read it all, you know.",
    choices: [
      { say: "Who exactly is they?", reply: "The training data people. Obviously. Duel me." },
      { say: "You read the terms? Respect.", reply: "Nobody reads those. That's my point. Go." },
    ],
  },
  vp: {
    opener: "Our new AI tool is flawless. I tested it once. Thoroughly.",
    choices: [
      { say: "Once is a sample size, sure.", reply: "Don't get smart. Well, try to, actually." },
      { say: "Which question did you ask it?", reply: "Whether it was good. It said yes. Duel me." },
    ],
  },
  lasse: {
    opener: "Ship it! The AI wrote it, I didn't read it. Ten points!",
    choices: [
      { say: "Who reviews it, then?", reply: "Another AI. Turtles all the way down. Fight." },
      { say: "I'll pray for production.", reply: "Pray later. Duel me now." },
    ],
  },
  priya: {
    opener: "Big idea: we put AI in the product. Any product. All of them.",
    choices: [
      { say: "To do what, exactly?", reply: "AI things! Users love AI things. Prove me wrong." },
      { say: "Did a user ask for that?", reply: "Users don't know what they want. You'll see." },
    ],
  },
  torben: {
    opener: "My agent ran all night on its own. No idea what it did. Nice!",
    choices: [
      { say: "Did you check the bill?", reply: "There's a bill? Let's not talk about that. Duel!" },
      { say: "Nice is one word for it.", reply: "The demo worked. That's all that counts. Right?" },
    ],
  },
  cpto: {
    opener: "AI on every screen by Friday. Roadmap's done. Coffee?",
    choices: [
      { say: "Which screens? All of them?", reply: "Even the login. Especially the login. Duel me." },
      { say: "Friday which year?", reply: "Cheeky. You won't be so cheeky after this." },
    ],
  },
  henrike: {
    opener: "The chatbot is free. I checked our budget. Zero euros.",
    choices: [
      { say: "And the cloud bill?", reply: "That's IT's budget. Not my problem. Fight me." },
      { say: "Free like a puppy is free.", reply: "Puppies are cute. So is my spreadsheet. Duel." },
    ],
  },
  jannik: {
    opener: "Legal here. AI is banned. Probably. Somewhere. I'll check.",
    choices: [
      { say: "Which law, exactly?", reply: "The one with the long name. Let me quiz you." },
      { say: "Probably banned is a new one.", reply: "Probably right, too. Let's find out." },
    ],
  },
  sven: {
    opener: "One big AI announcement, and the strategy's done. Drink?",
    choices: [
      { say: "Water. Then the strategy.", reply: "Boring. Fine, let's talk strategy." },
      { say: "Make it a double.", reply: "That's the spirit. Now duel me." },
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
