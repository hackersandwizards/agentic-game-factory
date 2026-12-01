import { expect, test, type Page } from "@playwright/test";

// Frame-time probe for this page, after tests/perf.spec.ts, whose header says what it measures and why. The hero
// walks from the open space into the kitchen, so the whole ground floor scrolls past. Phaser's work, from its prestep to its
// postrender event, must fit one 60 fps frame of 16.7 ms. The wall clock between animation frames cannot be under
// that: the screen asks for a frame every 16.7 ms, so there only a dropped frame fails, as in the example's probe.

interface Probed {
  events: { on(name: string, handler: () => void): void; off(name: string, handler: () => void): void };
  scene: { getScene(key: string): unknown };
}

/** Wall-clock frame gaps and Phaser's work per frame over `frames` frames, in ms. */
const probe = (page: Page, frames: number) =>
  page.evaluate(
    (frames) =>
      new Promise<{ renderer: string; gaps: number[]; work: number[] }>((resolve) => {
        const { game } = window as unknown as { game: Probed };
        const gl = document.createElement("canvas").getContext("webgl")!;
        const info = gl.getExtension("WEBGL_debug_renderer_info");
        const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "unknown";
        const work: number[] = [];
        let begin = 0;
        const step = () => (begin = performance.now());
        const render = () => work.push(performance.now() - begin);
        game.events.on("prestep", step);
        game.events.on("postrender", render);
        const gaps: number[] = [];
        let last = performance.now();
        const tick = () => {
          const now = performance.now();
          gaps.push(now - last);
          last = now;
          if (gaps.length < frames + 10) return requestAnimationFrame(tick);
          game.events.off("prestep", step);
          game.events.off("postrender", render);
          resolve({ renderer, gaps: gaps.slice(10), work: work.slice(10) });
        };
        requestAnimationFrame(tick);
      }),
    frames,
  );

const percentile = (values: number[], p: number) =>
  [...values].sort((a, b) => a - b)[Math.floor(values.length * p)];

test.beforeEach(async ({ page }) => {
  await page.goto("/examples/the-ai-experijens/");
  await page.waitForFunction(() => "game" in window);
});

test("the building scrolls past within the frame budget", async ({ page }) => {
  await page.keyboard.down("ArrowRight");
  const { renderer, gaps, work } = await probe(page, 420);
  await page.keyboard.up("ArrowRight");
  const scrollX = await page.evaluate(() => {
    const { game } = window as unknown as { game: Probed };
    return (game.scene.getScene("office") as { cameras: { main: { scrollX: number } } }).cameras.main.scrollX;
  });
  expect(scrollX, "the building scrolled while the probe ran").toBeGreaterThan(200);
  const swiftShader = renderer.includes("SwiftShader");
  console.log(
    `renderer ${renderer}: frame time median ${percentile(gaps, 0.5).toFixed(1)} ms, p95 ${percentile(gaps, 0.95).toFixed(1)} ms; Phaser work median ${percentile(work, 0.5).toFixed(2)} ms, p95 ${percentile(work, 0.95).toFixed(2)} ms`,
  );
  expect(percentile(work, 0.95), "p95 of Phaser's work per frame").toBeLessThan(16.7);
  // SwiftShader renders on the CPU, so there only a stall fails.
  expect(percentile(gaps, 0.95), `p95 frame time on ${renderer}`).toBeLessThan(swiftShader ? 100 : 25);
});

// The probe's control: 22 ms of busy work in every 10th frame must break both limits, or the test above could
// not fail.
test("the frame-time probe sees slow frames", async ({ page }) => {
  await page.evaluate(() => {
    const { game } = window as unknown as { game: Probed };
    let n = 0;
    game.events.on("step", () => {
      const start = performance.now();
      if (++n % 10 === 0) while (performance.now() - start < 22);
    });
  });
  const { gaps, work } = await probe(page, 300);
  expect(percentile(gaps, 0.95)).toBeGreaterThan(25);
  expect(percentile(work, 0.95)).toBeGreaterThan(16.7);
});
