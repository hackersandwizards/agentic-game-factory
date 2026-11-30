import type { Floor } from "./duel";

// TODO(Jens): drafts. Floor 1, the open space and the kitchen: everyday myths, and the VP who repeats them.
export const FLOOR_1: Floor = {
  colleagues: [
    {
      name: "Birte",
      myths: [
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
        {
          myth: "AI is only for nerds. Normal people can't use it.",
          comebacks: [
            "Right. Keep it away from Marketing.",
            "You need a hoodie and three monitors.",
            "If you can ask, you can prompt.",
            "Normal people? Name one in this room.",
          ],
          right: 2,
        },
      ],
    },
    {
      name: "Okan",
      myths: [
        {
          myth: "I asked the chatbot about our clients. It knows them all.",
          comebacks: [
            "It knows the web, not our CRM.",
            "Great, then it can make your quota.",
            "Clients love being guessed at.",
            "It reads minds since the update.",
          ],
          right: 0,
        },
        {
          myth: "The AI remembers everything I ever told it.",
          comebacks: [
            "Only on the elephant plan.",
            "Yes, and it tells your manager.",
            "Each chat starts blank unless saved.",
            "Only the embarrassing parts.",
          ],
          right: 2,
        },
        {
          myth: "If I say please, the AI works harder.",
          comebacks: [
            "It does. It joined a union.",
            "Try threats. Works on the printer.",
            "Only in German, oddly.",
            "Manners help. Clear asks help more.",
          ],
          right: 3,
        },
        {
          myth: "One perfect prompt and the AI does the rest.",
          comebacks: [
            "Sure, and one email closes a deal.",
            "Prompts are drafts. Iterate.",
            "I sell that prompt. Ten euros.",
            "Type it in capitals for best results.",
          ],
          right: 1,
        },
      ],
    },
    {
      name: "Frauke",
      myths: [
        {
          myth: "Everything I type goes straight into the training data.",
          comebacks: [
            "Check the data settings first.",
            "Yes. Your lunch orders shaped it.",
            "Only your typos. They love those.",
            "It goes by fax to California.",
          ],
          right: 0,
        },
        {
          myth: "AI is a black box. Nobody can check what it does.",
          comebacks: [
            "So is the coffee machine. We cope.",
            "Then test it, like any black box.",
            "Open it. There's a tiny intern.",
            "Boxes can't be checked. Physics.",
          ],
          right: 1,
        },
        {
          myth: "AI understands feelings. It told me it cares.",
          comebacks: [
            "It does. It cried at your slides.",
            "Only for premium users.",
            "It writes caring. It feels nothing.",
            "Feelings are just big numbers.",
          ],
          right: 2,
        },
        {
          myth: "Using AI is cheating. Real work is done by hand.",
          comebacks: [
            "Then copy the spreadsheet by hand.",
            "Excel was cheating once, too.",
            "Only if you get caught.",
            "Real work is done by interns.",
          ],
          right: 1,
        },
      ],
    },
  ],
  boss: {
    name: "Ronja",
    myths: [
      {
        myth: "Our new AI is never wrong. I asked it myself.",
        comebacks: [
          "It never lies. It read the internet.",
          "Guessing well is called a skill.",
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
          "Excel was cheating once, too.",
          "Yours first, if you keep saying that.",
        ],
        right: 0,
      },
      {
        myth: "Paste the whole client list in. It's private.",
        comebacks: [
          "It knows the web, not our CRM.",
          "It goes by fax to California.",
          "Prompts are drafts. Iterate.",
          "Check the data settings first.",
        ],
        right: 3,
      },
      {
        myth: "I wrote the perfect prompt. We're done here.",
        comebacks: [
          "Manners help. Clear asks help more.",
          "Prompts are drafts. Iterate.",
          "If you can ask, you can prompt.",
          "I sell that prompt. Ten euros.",
        ],
        right: 1,
      },
    ],
  },
};
