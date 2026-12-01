const KEY = "the-ai-experijens-best";

/** A kept best percent, or 0 where nothing whole from 0 to 100 is kept. */
export function readBest(kept: string | null) {
  const best = Number(kept);
  return Number.isInteger(best) && best >= 0 && best <= 100 ? best : 0;
}

/** Keeps `percent` where it beats this browser's best, and returns the best after this game. */
export function keepBest(percent: number) {
  try {
    const best = readBest(localStorage.getItem(KEY));
    if (percent <= best) return best;
    localStorage.setItem(KEY, String(percent));
  } catch {
    // Storage can be missing or blocked (private mode): this game alone counts.
  }
  return percent;
}
