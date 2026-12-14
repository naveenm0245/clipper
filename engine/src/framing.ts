import { existsSync } from "node:fs";
import { join } from "node:path";
import { ENGINE_ROOT, OUT } from "./config.ts";
import { log, run } from "./exec.ts";
import type { MediaInfo } from "./media.ts";

/** Centre of the vertical crop, as a fraction of the source frame (0-1). */
export type Framing = { x: number; y: number; auto: boolean };

const FACES_BIN = process.env.REEL_FACES ?? join(ENGINE_ROOT, "bin", "faces");

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length ? s[Math.floor(s.length / 2)] : 0.5;
};

/**
 * Where to put the 9:16 crop: centred on the main face (the biggest one in each sample, the
 * median over the clip). Sources already 9:16 need no crop and return the centre.
 */
export async function autoFraming(path: string, info: MediaInfo): Promise<Framing> {
  const centre = { x: 0.5, y: 0.5, auto: true };
  const aspect = info.width / info.height;
  if (Math.abs(aspect - OUT.w / OUT.h) < 0.02) return centre;
  if (process.platform !== "darwin" || !existsSync(FACES_BIN)) return centre;
  try {
    const { stdout } = await run(FACES_BIN, [path, "2"]);
    const xs: number[] = [];
    const ys: number[] = [];
    for (const line of stdout.toString().split("\n")) {
      if (!line.trim()) continue;
      const { faces } = JSON.parse(line) as { faces: [number, number, number, number][] };
      if (!faces.length) continue;
      const [x, y, w, h] = faces.reduce((a, b) => (b[2] * b[3] > a[2] * a[3] ? b : a));
      xs.push(x + w / 2);
      ys.push(y + h / 2);
    }
    if (!xs.length) return centre;
    const f = { x: +median(xs).toFixed(3), y: +median(ys).toFixed(3), auto: true };
    log(`framing on face at x=${f.x} y=${f.y} (${xs.length} samples)`);
    return f;
  } catch (e) {
    log("face detection failed, centring", e);
    return centre;
  }
}

/** ffmpeg crop that keeps the framing point as close to the centre as the frame allows. */
export function cropFilter(f: Framing): string {
  const x = `'min(max(${f.x}*iw-${OUT.w / 2}\\,0)\\,iw-${OUT.w})'`;
  const y = `'min(max(${f.y}*ih-${OUT.h / 2}\\,0)\\,ih-${OUT.h})'`;
  return `crop=${OUT.w}:${OUT.h}:${x}:${y}`;
}
