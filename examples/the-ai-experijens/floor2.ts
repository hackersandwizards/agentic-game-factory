import type { Floor } from "./duel";

// TODO(Jens): drafts. Floor 2, the meeting room and the dev lab: product and tech myths, and the CPTO.
export const FLOOR_2: Floor = {
  colleagues: [
    {
      name: "Lasse",
      myths: [
        {
          myth: "The AI writes all my code now. I don't read it anymore.",
          comebacks: [
            "Unread code is tomorrow's outage.",
            "Smart. Reading is for managers.",
            "Me neither. I just merge on Fridays.",
            "Code doesn't need reading. It runs.",
          ],
          right: 0,
        },
        {
          myth: "Bigger model, better answers. Always.",
          comebacks: [
            "And a bigger desk makes you smarter.",
            "Small and tuned often beats big.",
            "Only if you buy it in XXL.",
            "True. Size is all that matters.",
          ],
          right: 1,
        },
        {
          myth: "AI can't do maths. It failed my sum.",
          comebacks: [
            "Neither can you, and you do budgets.",
            "Maths is for calculators. Use one.",
            "Give it a calculator tool.",
            "It was right. Your sum was wrong.",
          ],
          right: 2,
        },
        {
          myth: "Tests? The AI wrote the code, so it works.",
          comebacks: [
            "And interns never make mistakes.",
            "Tests are for people who doubt.",
            "It works on my machine, then.",
            "Then let it write the tests first.",
          ],
          right: 3,
        },
      ],
    },
    {
      name: "Priya",
      myths: [
        {
          myth: "Just add AI to the product. Users love AI.",
          comebacks: [
            "Users love solved problems.",
            "Add a robot icon. Done.",
            "Users love whatever we tell them.",
            "Sparkles. Put sparkles on it.",
          ],
          right: 0,
        },
        {
          myth: "AI can't be creative. It only copies.",
          comebacks: [
            "Like every agency. Fair point.",
            "It remixes. So did every band.",
            "Creativity was invented in 1987.",
            "It copies only the good parts.",
          ],
          right: 1,
        },
        {
          myth: "The AI said our design is great. Let's ship it.",
          comebacks: [
            "Then it's art. Frame it.",
            "It also loves Comic Sans.",
            "It agrees with all. Ask users.",
            "Ship it twice, to be sure.",
          ],
          right: 2,
        },
        {
          myth: "We need our own model, built from scratch.",
          comebacks: [
            "Rent one first. Build if it hurts.",
            "Sure. From scratch, by Tuesday.",
            "Let's knit our own laptops too.",
            "Only if it has our logo on it.",
          ],
          right: 0,
        },
      ],
    },
    {
      name: "Torben",
      myths: [
        {
          myth: "If the demo works, it works in production.",
          comebacks: [
            "And trailers are the whole film.",
            "Production is just a big demo.",
            "A demo is one lucky run. Measure.",
            "Demos never lie. Ask any salesman.",
          ],
          right: 2,
        },
        {
          myth: "It answered right once, so it's always right.",
          comebacks: [
            "A coin came up heads. Always will.",
            "Run it a hundred times, then talk.",
            "Once is a pattern. Twice is science.",
            "Correct. Retire the test team.",
          ],
          right: 1,
        },
        {
          myth: "Hallucinations get fixed in the next version.",
          comebacks: [
            "Next version, next year, next life.",
            "They're features. Bill them.",
            "Only if we ask really nicely.",
            "Design for them. Check the output.",
          ],
          right: 3,
        },
        {
          myth: "Agents can run on their own. Nobody needs to watch.",
          comebacks: [
            "Give them limits and a log.",
            "Like toddlers with matches.",
            "Watching is micromanagement.",
            "They watch each other. Teamwork.",
          ],
          right: 0,
        },
      ],
    },
  ],
  boss: {
    name: "Dagmar",
    myths: [
      {
        myth: "Put AI on every screen by Friday. Users love it.",
        comebacks: [
          "Sparkles. Put sparkles on it.",
          "Small and tuned often beats big.",
          "Users love solved problems.",
          "Rent one first. Build if it hurts.",
        ],
        right: 2,
      },
      {
        myth: "The demo was flawless. Release it today.",
        comebacks: [
          "A demo is one lucky run. Measure.",
          "Give it a calculator tool.",
          "Demos never lie. Ask any salesman.",
          "It agrees with all. Ask users.",
        ],
        right: 0,
      },
      {
        myth: "Let the agents push straight to production.",
        comebacks: [
          "Unread code is tomorrow's outage.",
          "Give them limits and a log.",
          "Watching is micromanagement.",
          "Then let it write the tests first.",
        ],
        right: 1,
      },
      {
        myth: "We train our own giant model. Budget: yes.",
        comebacks: [
          "Run it a hundred times, then talk.",
          "It remixes. So did every band.",
          "Only if it has our logo on it.",
          "Rent one first. Build if it hurts.",
        ],
        right: 3,
      },
    ],
  },
};
