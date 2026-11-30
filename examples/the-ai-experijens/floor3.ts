import type { Floor } from "./duel";

// TODO(Jens): drafts. Floor 3, the board room and the bar: money, law and strategy myths, and the CEO.
export const FLOOR_3: Floor = {
  colleagues: [
    {
      name: "Henrike",
      myths: [
        {
          myth: "AI is free. The chatbot costs us nothing.",
          comebacks: [
            "Free like the office coffee.",
            "Tokens are billed. Watch the meter.",
            "It runs on goodwill and sunshine.",
            "Yes. Bill it to Marketing.",
          ],
          right: 1,
        },
        {
          myth: "AI will save us millions by the second quarter.",
          comebacks: [
            "Savings come from changed work.",
            "Millions? Make it billions.",
            "Only if we fire the AI too.",
            "Saved in a spreadsheet, at least.",
          ],
          right: 0,
        },
        {
          myth: "We bought licences, so now we're an AI company.",
          comebacks: [
            "And a gym card makes us athletes.",
            "Put it in the annual report.",
            "Unused licences are a donation.",
            "Licences are the new strategy.",
          ],
          right: 2,
        },
        {
          myth: "Its numbers come from a computer, so they're exact.",
          comebacks: [
            "Computers can't count. Known fact.",
            "Exact to three wrong decimals.",
            "Then let it do the audit.",
            "It writes numbers. Check the sums.",
          ],
          right: 3,
        },
      ],
    },
    {
      name: "Jannik",
      myths: [
        {
          myth: "AI is illegal here. The law bans it.",
          comebacks: [
            "Only on Sundays, like mowing.",
            "The law sets rules, not a ban.",
            "Banned since the fax lobby won.",
            "Only if you print the output.",
          ],
          right: 1,
        },
        {
          myth: "When the AI decides, nobody is responsible.",
          comebacks: [
            "Someone signs. Usually you.",
            "Blame the server room.",
            "The AI goes to prison. Fair.",
            "Responsibility is outsourced now.",
          ],
          right: 0,
        },
        {
          myth: "AI is neutral. Computers have no opinions.",
          comebacks: [
            "Mine hates Mondays. Proven.",
            "Neutral as a football fan.",
            "It learned from us. Bias included.",
            "Opinions cost extra tokens.",
          ],
          right: 2,
        },
        {
          myth: "If it's on the internet, the AI may use it. Done.",
          comebacks: [
            "Like your holiday photos. Sure.",
            "The internet is public domain.",
            "Only if it says please.",
            "Online isn't the same as licensed.",
          ],
          right: 3,
        },
      ],
    },
    {
      name: "Sven",
      myths: [
        {
          myth: "An AI strategy is one big announcement.",
          comebacks: [
            "Strategy is many small experiments.",
            "With fireworks, ideally.",
            "And a hashtag. Never forget it.",
            "Announce it twice for impact.",
          ],
          right: 0,
        },
        {
          myth: "Our rivals can never copy our prompts.",
          comebacks: [
            "We wrote them in Latin. Safe.",
            "Prompts copy. Your data doesn't.",
            "Prompts are patented. Probably.",
            "Our rivals can't read. Relax.",
          ],
          right: 1,
        },
        {
          myth: "We wait until AI is finished, then we start.",
          comebacks: [
            "Like waiting for the last bus.",
            "Smart. Let others make mistakes.",
            "It's never finished. Start small.",
            "It finishes in March. I heard.",
          ],
          right: 2,
        },
        {
          myth: "The AI made our slides, so the strategy is done.",
          comebacks: [
            "Slides are strategy. Always were.",
            "Add a slide about the slides.",
            "Print them. Paper is serious.",
            "Pretty slides aren't a decision.",
          ],
          right: 3,
        },
      ],
    },
  ],
  boss: {
    name: "Konrad",
    myths: [
      {
        myth: "The chatbot is free, so AI costs us nothing.",
        comebacks: [
          "Savings come from changed work.",
          "Tokens are billed. Watch the meter.",
          "Free like the office coffee.",
          "It writes numbers. Check the sums.",
        ],
        right: 1,
      },
      {
        myth: "Let the AI decide. Then nobody gets the blame.",
        comebacks: [
          "The law sets rules, not a ban.",
          "Blame the server room.",
          "Someone signs. Usually you.",
          "It learned from us. Bias included.",
        ],
        right: 2,
      },
      {
        myth: "One big launch, one press release, AI done.",
        comebacks: [
          "Strategy is many small experiments.",
          "Pretty slides aren't a decision.",
          "With fireworks, ideally.",
          "Unused licences are a donation.",
        ],
        right: 0,
      },
      {
        myth: "We wait until AI is perfect. Then we lead.",
        comebacks: [
          "Prompts copy. Your data doesn't.",
          "Online isn't the same as licensed.",
          "Smart. Let others make mistakes.",
          "It's never finished. Start small.",
        ],
        right: 3,
      },
    ],
  },
};
