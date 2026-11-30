# The AI ExperiJENS

Decisions the next session needs, one line each.

- The scene's key is `office`; tests read `window.game.scene.getScene("office").hero.x`.
- The hero is the texture `hero`, 32x48, drawn facing right in `hero.ts` and flipped to face left.
- The canvas is 320x180; the floor's top edge is `FLOOR_Y` 152 and his feet stand 4 px into it.
- He walks at 60 px per second, without physics: `update()` sets `x` and clamps it to the world.
- The world is `WORLD_WIDTH` 640 wide: the open space from 0, the bar from `BAR_X` 400. The main camera follows him inside those bounds; tests read `cameras.main.scrollX`, 0 at the left end and 320 at the right.
- The building is one texture, `building`, 640x180, painted once at boot by `bakeBuilding` in `building.ts` (walls, windows, floor, light) with `furniture.ts` (desks, whiteboard, plants, bar, lamps); `place.ts` holds the measures, colours, the `Pen` and `hash` both use. To add a thing, write a function that takes the `Pen` and call it in `furnish`.
- The light is painted into that texture, never computed per frame: `shadeAt` darkens each room towards its corners, `glowAt` adds amber under each of `LAMPS`, in 12 dithered steps. Lamps are drawn after the light, so they stay bright.
- Nothing in the building is random per load: `hash(x, y)` gives the same wear, grain and bottles every time, so two screenshots compare.
- `perf.spec.ts` walks him through the building and limits Phaser's work per frame to 16.7 ms. Measured on an M1 Max GPU, 2026-11-30: p95 0.20 ms with the flat rectangles and 0.20 ms with the baked building.
- A `.` in a sprite grid is see-through: inside a body every pixel has a letter, and a new sprite is screenshot against the brick wall, where a hole shows.
- His T-shirt shows a generic skull and crossed bones, never a club's crest.
- Playwright plays the built game: run `bun run build` before a single spec, or the test sees the old `dist/`.
- The colleague is the texture `colleague`, 32x48, facing left, at `COLLEAGUE_X` 280 beside a desk; Space within `TALK_RANGE` 40 px opens the chat, or the duel once the chat was had.
- A chat runs once per opponent before their first duel: `CHATS` in `chat.ts`, keyed by texture key. Opener above them, choices in the duel panel (up/down, Return), then Space hears the reply and Space starts the duel; no timer moves a chat on. Tests read `office.chat` (or `null`) and `office.branch` (-1 until picked). Add one with the game's `add-chat` skill.
- Tests read the open myth as `office.duel` (`{ myth, comebacks, right }`, or `null`), the chosen line as `office.highlight`, the count as `office.score` (`{ you, them, learned }`), `office.answered` and `office.outcome` (`"won"`, `"lost"` or `null`); the hero stands still while a duel is open.
- A duel: Return locks in a pick and shows it counted (the right comeback amber, a wrong pick red), Space does nothing until then; `REPLY_DELAY` 1.2 s later the next myth comes by itself, or, once `WIN_POINTS` 3 end it, the duel closes by itself and the opponent's final line stays `LAST_WORD` 2 s; Space after a comeback hurries that reply. Talking again starts at 0:0 with the learned list kept.
- The CEO is the texture `ceo`, 32x48, facing left, at `CEO_X` 440 by the bar. Space in his range before the colleague is beaten shows his brush-off (`office.locked` true, hero still) and Space again closes it; after, he duels with the CEO's lines, `FLOORS[2].boss`.
- Winning the CEO's duel and closing it sets `office.won`: a dimmed screen with one line, no key does anything, a reload starts over.
- One line speaks at a time, `office.speech.line`, through `Speech.say()` in `cast.ts`: above its speaker's head in their colour (hero cap pink, colleague teal, CEO amber), pushed inside the screen, while their talk animation runs a cycle per 8 letters; the win line is the narrator, mid-screen in sand.
- Sprites with frames: `bake` takes a list of grids and names each frame by its index. `poses(grid)` in `bake.ts` gives every character the same four from one drawing: 0 still, 1 talking (the row under the "mmm" mouth opens), 2 breathing out (everything above the belt, row 34, 1 px lower), 3 blinking (`o` and `e` turn to `S`). A new character needs only its grid.
- Every character idles (still, breath out, still, breath out, blink) at their own pace, and speaks in their own colour: both in `CAST` in `cast.ts`, which also holds `addCharacter` and `idle`.
- His walk is `HERO_WALK` [4, 0, 5, 0]: frames 4 and 5 swap his feet for `STEPS` in `walk.ts`, legs straight since his body faces the viewer, one foot lifted 2 px and swung 1 px forward. Legs that spread outward read as a jumping jack.
- The myths live in `FLOORS` (`myths.ts`), one file per floor (`floor1.ts` to `floor3.ts`): three colleagues with four myths each and a boss (VP Ronja, CPTO Dagmar, CEO Konrad) whose four hype lines are answered only by comebacks their floor's colleagues teach; `myths.test.ts` checks counts, uniqueness, the boss rule and line lengths.
- Until the floors exist (quest 13), the one colleague asks floor 1's first colleague's myths (Birte) and the CEO his own, whose answers live on floor 3, so they cannot be learned yet.
- Myths come in a fixed round, each person's in order and then from the start again; comebacks keep their written order.
- The scoring rule is `judge` in `duel.ts`, tested without a browser in `duel.test.ts` (`bun run test`).
- A comeback line starts at x 0 with one letter before the 38: `*` marks a learned comeback.
- The comebacks show in a panel over the bottom 44 px (`PANEL_Y` 136), fixed to the screen and visible only during a duel; the spoken line shows above the heads.
- Text is Press Start 2P at 8 px through `crisp()`, 38 letters to a line: a comeback is one line, a myth two. `chat.test.ts` checks the chats' lengths, `myths.test.ts` the myths' and comebacks'.
- A key that acts once per press (Space, up, down) goes through `onKey`, never `JustDown` in `update()`, which loses a press shorter than a frame.
- The game is public at `https://jensblond.github.io/agentic-game-factory/examples/the-ai-experijens/`: `origin` is the fork `jensblond/agentic-game-factory`, and `git push origin the-ai-experijens:main` publishes through `pages.yml`; a push to the branch alone does not.
- Play the public page with the playtest script as page `/agentic-game-factory/examples/the-ai-experijens/` and `--url=https://jensblond.github.io/`: a path in `--url` is dropped by the page's leading slash.
- Jens does not use CodeRabbit: a quest's code review is the quest skill's checklist over `git diff`.
- `cover.webp` is the tile on the games list: retake it with the playtest script's `--cover` after the look changes.
