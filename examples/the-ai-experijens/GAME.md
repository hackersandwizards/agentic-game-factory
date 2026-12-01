# The AI ExperiJENS

You play the office's AI go-to guy on his last day: colleagues ambush you with AI myths, you pick the right comeback to win each duel, and you beat the CEO at the bar to leave as a consultant.

Built by Jens for his former colleagues on 5 evenings. Input: keyboard. Works with a coding agent: every day.

## Reference games

- [The Secret of Monkey Island, insult sword fighting](https://www.adventuregamestudio.co.uk/wiki/Insult_Swordfighting): steal the duel rule. A lost exchange teaches the right comeback, the first to three points wins, and the boss needs known comebacks against new lines.
- [Why Adventure Games Suck, Ron Gilbert](https://grumpygamer.com/why_adventure_games_suck/): steal the rules. A clear goal from the first screen, no death, steady visible progress, answers that make sense.
- [Indiana Jones and the Fate of Atlantis, game flow](https://stum.de/2013/01/21/game-flow-part-one-dissecting-indiana-jones-and-the-fate-of-atlantis-part-2/): steal the pacing. One new element at a time, and a place that changes when you come back to it.
- [Zak McKracken and the Alien Mindbenders](https://sf-encyclopedia.com/entry/zak_mckracken_and_the_alien_mindbenders): steal the voice. The hero comments on events in tabloid headlines.
- [Detectivania, postmortem](https://pixelpoppers.itch.io/detectivania/devlog/84591/postmortem-detectivania): steal the warning. What you learn must change a later conversation, not only unlock it.

## Core loop

1. Walk through the brick building, from the open space to the bar.
2. Talk to a colleague: they state an AI myth.
3. Pick one of four comebacks. A wrong pick shows the right one, and it joins your learned list.
4. Win the duel at three points, or lose it and try again with what you learned.
5. Beat every colleague, then beat the CEO at the bar with the comebacks you learned.

## Controls

- Left and right arrow: walk.
- Space: talk to the person you stand next to, advance a line.
- Up and down arrow: choose a comeback.
- Return: lock in the comeback.

## Art direction

A side view, as in the adventure games of the early nineties: you walk left and right through one wide scene that scrolls, with the comebacks listed in a panel across the bottom and each speaker's line above their head in their own colour.

- Place: an old brick building. On the left an open-plan office with arched windows, desks and whiteboards; on the right a bar with a counter, shelves and warm lamps.
- Palette: brick red `#8b3a2e`, mortar sand `#d9b382`, dusk blue `#1f2a44`, lamp amber `#f59e0b`, bar teal `#2fa39a`, night `#0b1118`.
- Canvas: the 320x180 of `main.ts`, the scene 640 wide. Sprites are grids of characters drawn in code, the hero 32x48.
- Mood: dusk, funny, a little swagger. Sound is code, as in the example (quest 17).
- Language: English. Every character is invented;
- All art is drawn in code or own work. Nothing is taken from the reference games: no character, name, background or font.

## Not in v1

- An inventory, and items to combine.
- Save games.
- Touch controls.
- An online leaderboard, or anything that needs a server or an account.
- Real names of colleagues.
- Settings.

## Quests

- [x] 1. The go-to guy stands on the office floor and walks left and right, replacing the square. Done when: a screenshot shows him on the floor, and a test holds the right arrow and reads a larger `x`. Habit: Plan mode. A test against the built game proves nothing until `dist/` is rebuilt: the first red run failed on a stale build, not on the rule.
- [x] 2. The brick building is 640 wide and scrolls with him: the open space on the left, the bar on the right. Done when: a screenshot at the far right shows the bar counter, and one at the far left does not. Habit: The agent checks its own work. The dark background had hidden empty pixels in his shirt since quest 1; the brick wall showed them, and the agent opened that screenshot without seeing it: say what each part of the picture shows, not only what the step changed.
- [x] 3. A colleague stands at a desk. Space next to them opens a myth with four comebacks in the bottom panel; up and down move the highlight. Done when: a test reads the open duel and the highlighted comeback from `window.game`. Habit: Test first. The game already worked in the playtest while the test stayed red: a tap shorter than one frame was lost, which a hand on the keyboard rarely shows and a test always does.
- [x] 4. The duel counts. The right comeback gives you a point; a wrong one gives the colleague a point, shows the right one and adds it to your learned list; three points end it, and a lost duel starts again. Done when: one test wins with right picks, one loses with wrong picks and reads the longer learned list. Habit: Grill me. "Three points end it" hid a question the line never asked: with fewer myths than exchanges, which myth comes next; asking before the plan settled it in one answer instead of one rebuild.
- [x] 5. The CEO waits at the bar and duels only once the colleague is beaten. Beating the CEO shows the win screen. Done when: a test reads "locked" before, plays both duels and reads the win state. Habit: Autopilot. The first autopilot passed while three rules could break unseen (a lost duel unlocking the CEO, walking under the win screen, Space after the win): a fresh reviewer named them, and breaking each rule once turned the script red.
- [x] 6. Share it: the game runs from `dist/` on GitHub Pages or itch.io. Done when: the public URL opens the game and the first duel can be won there. Habit: Ship it. The gate went red once before the publish, on a page that loaded too slowly in the first test, not on a rule: running that one spec alone told the two apart before anything went public.
- [x] 9. The building looks like the art direction: brick walls, arched windows, desks, the bar with its shelves and lamps, baked into textures at boot. No surface stays one flat colour: bricks with mortar lines and worn spots, wood grain, shading towards the corners and pools of lamp light, as rich as the painted backgrounds of early-nineties adventures and with none of their art. Done when: screenshots of the open space and the bar show them in the palette, and the frame budget test stays under 16.7 ms. Habit: Measure first. The number first planned, frame time under 16.7 ms, could not pass even on an empty scene, since the screen asks for a frame every 16.7 ms: the baseline run showed it before any art existed, and the limit moved to Phaser's own work per frame, 0.20 ms before and after.
- [x] 10. The cast comes alive: he walks in steps, speakers move while they talk, and each line shows above its speaker in their colour. Done when: two screenshots a moment apart differ in the walk, and one shows a line above the colleague. Habit: Subagents. The walk a subagent drew passed its own check of rows and widths and still read as a jumping jack: the brief named a side-view stride for a body that faces the viewer, and only the frames enlarged side by side showed it, not the full screenshots.
- [x] 7. Dialogue with choices (S): a short chat before each duel that branches and merges. Rules: short lines, since every branch is content only some players see ([Forgotton Anne](https://www.throughlinegames.com/single-post/2017/09/01/Taming-the-Dialogue-of-Forgotton-Anne)); advance on a key press ([Game accessibility guidelines](https://gameaccessibilityguidelines.com/basic/)). Done when: a test takes both branches and reads the same duel start after each. Habit: A skill of your own. The first draft of the skill had a step telling the agent to wire each chat into `approach()`, a step that existed only because the code picked the chat with a special case; once the chats became a record keyed by opponent the step disappeared. A skill step that explains how to wire things in points at code to simplify.
- [x] 8. The full cast's myths: nine colleagues, three per floor, with four myths each and no myth asked twice; one boss per floor, the VP (floor 1), the CPTO (floor 2) and the CEO (floor 3), each with four hype lines answered only by comebacks their floor's colleagues teach. The agent drafts every line, Jens edits. Names are invented. Done when: a test over the data finds 36 different colleague myths, exactly one right comeback per myth, every boss answer among their floor's comebacks, and no comeback longer than the 38 letters of a panel line. Habit: Hooks. A check that runs at the edit catches the slip before the next line builds on it: the first draft's 39-letter comeback came back red at once, and one planted wrong boss answer proved the boss rule's test can fail.
- [x] 13. Three floors and an elevator: the building is three floors, the elevator at one end of each; it takes him up once the floor's boss is beaten, and down at any time. Done when: a test reads the elevator closed before the VP's duel, rides up after it, and reads floor 2. Habit: Git save points. The save point after the stacked floors stayed open for an hour: a red gate under a busy machine and a locked signing key each held it, and a control run of the last commit beside the new tree told the load apart from the change before any commit went in.
- [x] 14. Four new rooms, painted like the open space and the bar: a kitchen beside the open space on floor 1, a meeting room and a dev lab on floor 2, a board room beside the bar, which moves up to floor 3 as the finale. Jens may rename them. Done when: screenshots show all six rooms in the palette, and the frame budget test stays under its limit. Habit: CLAUDE.md as memory. The room table went into the game's `CLAUDE.md` along with the free floor in each room, since quest 15 places the cast there; the same note keeps both readings of the frame budget, 0.20 ms before and 0.40 ms after, because one run under today's load does not explain the difference.
- [x] 15. The cast moves in: eight new colleagues, the VP and the CPTO, each drawn as a 32x48 grid with their own voice colour, placed in their floor's rooms, each with a chat (`add-chat`). Done when: a test visits every character and opens their chat, and one screenshot per floor shows them. Habit: Context hygiene. The fresh session placed ten people from the free-floor line quest 14 left in `CLAUDE.md` without measuring a room again; what the note lacked, his start at x 160 within reach of a first spot at 140, came from a test, and it now sits in the note.
- [x] 11. The narrator: every duel ends with a tabloid headline, one for a win and one for a loss. Done when: a test reads a different headline after a won and a lost duel. Habit: Small diffs. The quest needed 17 changed lines of game code; the one line beyond the plain timer, the narrator fixed to the screen, came from asking what happens when he walks on while the headline shows, and a screenshot mid-walk showed it before any test did.
- [x] 12. Score and rank (S): the win screen adds up the run and shows a title, from "Prompt Intern" to "AI Consultant", and keeps the best one. Rules: the best score is kept in `localStorage`, read in `try`/`catch` with a fresh start as the fallback ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)). Done when: a test wins without a wrong pick and reads the top title, and one with wrong picks reads a lower one. Habit: Grill me. The quest line was written before quest 16 built the score and certificate, so half of it was already done: the first question asked what was left before any plan, and the second fixed the ladder, where "AI Consultant" now needs a game without a mistake.
- [x] 16. Live score and certificate: the share of right picks shows in the corner from the first pick on, rounded down so only a game without a mistake shows 100%, and the end screen is a certificate with that score, passed above 80%. Done when: a test with no mistakes reads 100% and passed, and one with exactly 80% reads not passed. Habit: Test first. "More than 80%" hid its edge in one word: a test that lands on exactly 80% (9 wrong, 36 right) stayed green until the pass rule was turned to "80 or more", and went red then, so the edge is now held by a test rather than by the wording.
- [x] 17. Sound and music, made in code on one AudioContext as `examples/present/systems/sound.ts` does, no audio files: a tick per step, a click when the highlight moves, a rising chime for a right pick, a low buzz for a wrong one, a jingle for a won duel, and a quiet loop that changes from the office to the bar. M mutes, and the mute survives a reload. Done when: a test reads the last sound after a right and after a wrong pick, and reads muted after M and a reload. Habit: The agent checks its own work. The agent cannot hear, so an analyser on the speakers stood in for an ear: it showed music, a louder pick and near silence under M, and its reading of the last sound caught a tick on his talking mouth that the green test missed, since that test read the sound right after the pick.
- [x] 18. Random myth order: each run shuffles every person's myths and the order of the four comebacks, so a second game is not a memory test; the learned list and the boss rule stay as they are. Done when: a test over `duel.ts` finds the same myths in another order for two different seeds, and the autopilot still wins with a fixed seed. Habit: Autopilot. Breaking the shuffle so `right` pointed at the wrong comeback left the autopilot green, since it reads the answer from the same data the game judges by: only the unit test, which compares comebacks by text, went red, so an autopilot guards that the game can be won, never that its answers are right.
- [ ] 19. Title screen: before the office, the game's name, the controls and the best rank from `localStorage`; Space starts the game, and winning returns to the title. Done when: a test reads the title, presses Space, reads the hero on floor 1, and reads the best rank on the title after a reload.
