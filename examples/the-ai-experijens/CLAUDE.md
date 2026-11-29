# The AI ExperiJENS

Decisions the next session needs, one line each.

- The scene's key is `office`; tests read `window.game.scene.getScene("office").hero.x`.
- The hero is the texture `hero`, 32x48, drawn facing right in `hero.ts` and flipped to face left.
- The canvas is 320x180; the floor's top edge is `FLOOR_Y` 152 and his feet stand 4 px into it.
- He walks at 60 px per second, without physics: `update()` sets `x` and clamps it to the screen.
- His T-shirt shows a generic skull and crossed bones, never a club's crest.
- Playwright plays the built game: run `bun run build` before a single spec, or the test sees the old `dist/`.
