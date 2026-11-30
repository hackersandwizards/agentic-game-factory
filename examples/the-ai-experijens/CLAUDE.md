# The AI ExperiJENS

Decisions the next session needs, one line each.

- The scene's key is `office`; tests read `window.game.scene.getScene("office").hero.x`.
- The hero is the texture `hero`, 32x48, drawn facing right in `hero.ts` and flipped to face left.
- The canvas is 320x180; the floor's top edge is `FLOOR_Y` 152 and his feet stand 4 px into it.
- He walks at 60 px per second, without physics: `update()` sets `x` and clamps it to the world.
- The world is `WORLD_WIDTH` 640 wide: the open space from 0, the bar from `BAR_X` 400. The main camera follows him inside those bounds; tests read `cameras.main.scrollX`, 0 at the left end and 320 at the right.
- The building is plain rectangles added in `create()` until quest 9 bakes the real art.
- A `.` in a sprite grid is see-through: inside a body every pixel has a letter, and a new sprite is screenshot against the brick wall, where a hole shows.
- His T-shirt shows a generic skull and crossed bones, never a club's crest.
- Playwright plays the built game: run `bun run build` before a single spec, or the test sees the old `dist/`.
- The colleague is the texture `colleague`, 32x48, facing left, at `COLLEAGUE_X` 280 beside a desk; Space within `TALK_RANGE` 40 px opens the duel.
- Tests read the open duel as `office.duel` (`{ myth, comebacks }`, or `null`) and the chosen line as `office.highlight`; the hero stands still while it is open.
- The comebacks show in a panel over the bottom 44 px (`PANEL_Y` 136), fixed to the screen and visible only during a duel; the myth shows above the heads.
- Text is Press Start 2P at 8 px through `crisp()`, 38 letters to a line: a comeback is one line, a myth two. Nothing checks the length until quest 8's data test.
- A key that acts once per press (Space, up, down) goes through `onKey`, never `JustDown` in `update()`, which loses a press shorter than a frame.
- `FIRST_MYTH` in `duel.ts` is a placeholder until Jens writes the myths.
