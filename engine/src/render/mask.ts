import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { rename } from "node:fs/promises";
import { once } from "node:events";
import { basename, join } from "node:path";
import { ENGINE_ROOT, OUT, bin } from "../config.ts";
import { log, tail } from "../exec.ts";

const MW = OUT.w / 2;
const MH = OUT.h / 2;
const SEGMENT_BIN = process.env.REEL_SEGMENT ?? join(ENGINE_ROOT, "bin", "segment");
const QUALITY = process.env.REEL_MASK_QUALITY ?? "accurate";

/**
 * A grey video the same length as the cut, white where the speaker is. Made once per cut with
 * the person-segmentation model built into macOS, then reused by look and export.
 */
export async function ensureMask(base: string): Promise<string> {
  const path = base.replace(/base-([0-9a-f]+)\.mp4$/, `mask-$1-${QUALITY}.mp4`);
  if (existsSync(path)) return path;
  if (process.platform !== "darwin") throw new Error("Cutting out the speaker is only available on Mac so far.");
  if (!existsSync(SEGMENT_BIN)) throw new Error(`Missing ${SEGMENT_BIN}. Build it with: bun run build:native`);
  const t0 = Date.now();
  const tmp = path + ".part.mp4";
  const seg = spawn(SEGMENT_BIN, [base, String(MW), String(MH), QUALITY], { stdio: ["ignore", "pipe", "pipe"] });
  const enc = spawn(
    bin.ffmpeg,
    ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "gray", "-s", `${MW}x${MH}`, "-r", String(OUT.fps),
      "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "12", tmp],
    { stdio: ["pipe", "ignore", "pipe"] },
  );
  let segErr = "";
  let encErr = "";
  seg.stderr.on("data", (d) => (segErr += d));
  enc.stderr.on("data", (d) => (encErr += d));
  seg.stdout.pipe(enc.stdin);
  const [[segCode], [encCode]] = await Promise.all([once(seg, "close"), once(enc, "close")]);
  if (segCode !== 0) throw new Error(`Cutting out the speaker failed: ${tail(segErr)}`);
  if (encCode !== 0) throw new Error(`Saving the speaker mask failed: ${tail(encErr)}`);
  await rename(tmp, path);
  log(`mask ${basename(path)} in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  return path;
}

/** ffmpeg arguments that output the speaker alone, as RGBA with the mask in alpha. */
export function personArgs(base: string, mask: string, seek?: number, grade?: string | null): string[] {
  const ss = seek != null ? ["-ss", seek.toFixed(3)] : [];
  const g = grade ? `[0:v]${grade}[g];` : "";
  return [
    "-v", "error", ...ss, "-i", base, ...ss, "-i", mask,
    "-filter_complex", `${g}[1:v]format=gray,scale=${OUT.w}:${OUT.h}:flags=bicubic[m];${grade ? "[g]" : "[0:v]"}[m]alphamerge,format=rgba[p]`,
    "-map", "[p]", "-f", "rawvideo", "-pix_fmt", "rgba",
  ];
}

/** The picture area of the base video, without letterbox bars (ffmpeg cropdetect), in output pixels. */
const boxes = new Map<string, { x: number; y: number; w: number; h: number }>();
export async function contentBox(base: string): Promise<{ x: number; y: number; w: number; h: number }> {
  const hit = boxes.get(base);
  if (hit) return hit;
  const out = await new Promise<string>((resolve) => {
    const p = spawn(bin.ffmpeg, ["-v", "info", "-i", base, "-vf", "fps=2,cropdetect=limit=0.1:round=2:reset=1", "-t", "20", "-f", "null", "-"], {
      stdio: ["ignore", "ignore", "pipe"],
    });
    let err = "";
    p.stderr.on("data", (d) => (err += d));
    p.on("close", () => resolve(err));
    p.on("error", () => resolve(""));
  });
  // Per-frame boxes wobble by a few pixels and dark frames read as bars: take the median.
  const all = [...out.matchAll(/crop=(\d+):(\d+):(\d+):(\d+)/g)].sort((a, b) => Number(a[2]) - Number(b[2]));
  const m = all[Math.floor(all.length / 2)];
  let box: { x: number; y: number; w: number; h: number } = { x: 0, y: 0, w: OUT.w, h: OUT.h };
  if (m) {
    const [w, h, x, y] = m.slice(1, 5).map(Number);
    // Only trust clear bars (over 4% each side); otherwise the full frame.
    if (h < OUT.h * 0.92 || w < OUT.w * 0.92) box = { x, y, w, h };
  }
  boxes.set(base, box);
  return box;
}
