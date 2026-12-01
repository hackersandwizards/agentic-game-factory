import Phaser from "phaser";

/** A touch button in index.html, named by the key it stands for (`SPACE`, `LEFT`), or null where none is. */
const button = (key: string) => document.querySelector<HTMLButtonElement>(`#pad [data-key="${key}"]`);

/** The walking keys a finger holds down on their touch button; `update()` reads them beside the arrow keys. */
export const held = new Set<string>();
// A tap that focused its button left a focus ring on it, and a Space from a keyboard would then press that button too.
document.getElementById("pad")!.addEventListener("pointerdown", (event) => event.preventDefault());
for (const key of ["LEFT", "RIGHT"]) {
  const walk = button(key)!;
  walk.addEventListener("pointerdown", () => held.add(key));
  // A touch captures its pointer, so leave fires only once the finger lifts or the browser takes the touch.
  for (const end of ["pointerup", "pointercancel", "pointerleave"])
    walk.addEventListener(end, () => held.delete(key));
}

/**
 * Listens for a key event, taking each event once: Phaser 4.2.1 runs a frame's key events again with each new one.
 * Events rather than `JustDown` in `update()`, which loses a key pressed and released within one frame.
 * A touch button for the same key calls the handler too, until the scene shuts down.
 */
export function onKey(scene: Phaser.Scene, name: string, handler: () => void) {
  const seen = new WeakSet<KeyboardEvent>();
  scene.input.keyboard!.on(name, (event: KeyboardEvent) => {
    if (seen.has(event)) return;
    seen.add(event);
    handler();
  });
  const touch = button(name.replace("keydown-", ""));
  if (!touch) return;
  touch.addEventListener("pointerdown", handler);
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => touch.removeEventListener("pointerdown", handler));
}
