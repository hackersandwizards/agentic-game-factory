import type Phaser from "phaser";

/**
 * Listens for a key event, taking each event once: Phaser 4.2.1 runs a frame's key events again with each new one.
 * Events rather than `JustDown` in `update()`, which loses a key pressed and released within one frame.
 */
export function onKey(scene: Phaser.Scene, name: string, handler: () => void) {
  const seen = new WeakSet<KeyboardEvent>();
  scene.input.keyboard!.on(name, (event: KeyboardEvent) => {
    if (seen.has(event)) return;
    seen.add(event);
    handler();
  });
}
