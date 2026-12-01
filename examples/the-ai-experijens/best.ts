import { rank } from "./duel";

const KEY = "the-ai-experijens-best";

/** A kept best percent, or 0 where nothing whole from 0 to 100 is kept. */
export function readBest(kept: string | null) {
  const best = Number(kept);
  return Number.isInteger(best) && best >= 0 && best <= 100 ? best : 0;
}

/** This browser's best percent, 0 where none is kept or storage is blocked. */
export function keptBest() {
  try {
    return readBest(localStorage.getItem(KEY));
  } catch {
    return 0;
  }
}

/** Keeps `percent` where it beats this browser's best, and returns the best after this game. */
export function keepBest(percent: number) {
  const best = keptBest();
  if (percent <= best) return best;
  try {
    localStorage.setItem(KEY, String(percent));
  } catch {
    // Storage can be missing or blocked (private mode): this game alone counts.
  }
  return percent;
}

/** How the title and the certificate name a best. */
export const bestLine = (best: number) => `Best ${best}%, ${rank(best)}`;
