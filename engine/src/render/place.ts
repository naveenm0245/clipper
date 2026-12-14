import { bin, OUT } from "../config.ts";
import { run } from "../exec.ts";

/**
 * Auto placement: big text behind the speaker goes at the height where the head and body cover
 * it least, staying near the requested position. Reads the cut-out mask (540x960, grey).
 */
const MW = 540;
const MH = 960;
const SX = MW / OUT.w;

async function maskAt(mask: string, t: number): Promise<Uint8Array | null> {
  try {
    const { stdout } = await run(bin.ffmpeg, [
      "-v", "error", "-ss", Math.max(0, t).toFixed(3), "-i", mask,
      "-frames:v", "1", "-vf", `scale=${MW}:${MH}`, "-f", "rawvideo", "-pix_fmt", "gray", "-",
    ]);
    return stdout.length >= MW * MH ? new Uint8Array(stdout.buffer, stdout.byteOffset, MW * MH) : null;
  } catch {
    return null;
  }
}

/** Share of the box (output pixels) covered by the speaker, 0..1. */
function coverage(m: Uint8Array, x0: number, y0: number, x1: number, y1: number) {
  const a = Math.max(0, Math.floor(x0 * SX));
  const b = Math.min(MW - 1, Math.ceil(x1 * SX));
  const c = Math.max(0, Math.floor(y0 * SX));
  const d = Math.min(MH - 1, Math.ceil(y1 * SX));
  if (b <= a || d <= c) return 0;
  let sum = 0;
  let n = 0;
  for (let y = c; y <= d; y += 2)
    for (let x = a; x <= b; x += 2) {
      sum += m[y * MW + x];
      n++;
    }
  return n ? sum / n / 255 : 0;
}

export type PlaceBox = {
  /** Moments to sample the speaker at (output seconds). */
  times: number[];
  width: number;
  above: number;
  below: number;
  desired: number;
  minCy: number;
  /** Share of the box the speaker may cover before it counts against a position. */
  tolerance?: number;
};

/** Best centre line for each box, or null where the mask can't be read. */
export async function placeBoxes(mask: string, boxes: PlaceBox[]): Promise<(number | null)[]> {
  const cache = new Map<number, Promise<Uint8Array | null>>();
  const get = (t: number) => {
    const k = Math.round(t * 10) / 10;
    if (!cache.has(k)) cache.set(k, maskAt(mask, k));
    return cache.get(k)!;
  };
  return Promise.all(
    boxes.map(async (b) => {
      const ms = (await Promise.all(b.times.map(get))).filter((m): m is Uint8Array => !!m);
      if (!ms.length) return null;
      const lo = b.minCy;
      const hi = Math.max(lo, Math.min(OUT.h * 0.5, b.desired + OUT.h * 0.2));
      const x0 = OUT.w / 2 - b.width / 2;
      const x1 = OUT.w / 2 + b.width / 2;
      let best = Math.max(lo, Math.min(hi, b.desired));
      let bestScore = Infinity;
      for (let cy = lo; cy <= hi; cy += 16) {
        // Worst moment counts: the speaker moves while the word is up.
        const cov = Math.max(...ms.map((m) => coverage(m, x0, cy - b.above, x1, cy + b.below)));
        // Some overlap is the look; moving far from where it was asked for costs too.
        const score = Math.max(0, cov - (b.tolerance ?? 0.12)) + 0.9 * (Math.abs(cy - b.desired) / OUT.h);
        if (score < bestScore) {
          bestScore = score;
          best = cy;
        }
      }
      return best;
    }),
  );
}
