// Compares our edit with a reference edit of the same raw clip.
// Usage: bun scripts/compare.ts <before.mp4> <ours.mp4> <theirs.mp4> <out.jpg>
// Prints: SSIM of ours vs theirs and of the raw clip vs theirs (the baseline), how much of the
// gap we close, and a colour/tone match. Writes a strip: raw, ours, theirs at the same moments.
import { spawnSync } from "node:child_process";

const [before, ours, theirs, out] = process.argv.slice(2);
if (!out) throw new Error("bun scripts/compare.ts <before> <ours> <theirs> <out.jpg>");

const ff = (args: string[]) => spawnSync("ffmpeg", ["-v", "info", "-y", ...args], { encoding: "utf8" });
const dur = (f: string) =>
  Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" }).stdout);

// Both scaled to the same small frame and frame rate, aligned from the start.
const norm = "scale=360:640:force_original_aspect_ratio=increase,crop=360:640,fps=10,format=yuv420p";
function ssim(a: string, b: string) {
  const r = ff(["-i", a, "-i", b, "-lavfi", `[0]${norm}[x];[1]${norm}[y];[x][y]ssim`, "-f", "null", "-"]);
  return Number(/All:([\d.]+)/.exec(r.stderr)?.[1] ?? NaN);
}

/** Mean luma and saturation-ish spread per frame, compared as a tone/colour profile. */
function profile(f: string) {
  const r = spawnSync(
    "ffmpeg",
    ["-v", "error", "-i", f, "-vf", `${norm},scale=36:64,format=rgb24`, "-f", "rawvideo", "-"],
    { maxBuffer: 1 << 28 },
  );
  const buf = r.stdout as Buffer;
  const px = 36 * 64;
  const frames: number[][] = [];
  for (let o = 0; o + px * 3 <= buf.length; o += px * 3) {
    let R = 0, G = 0, B = 0, L = 0, L2 = 0;
    for (let i = 0; i < px; i++) {
      const r_ = buf[o + i * 3], g = buf[o + i * 3 + 1], b = buf[o + i * 3 + 2];
      const l = 0.2126 * r_ + 0.7152 * g + 0.0722 * b;
      R += r_; G += g; B += b; L += l; L2 += l * l;
    }
    const mean = L / px;
    frames.push([R / px, G / px, B / px, mean, Math.sqrt(Math.max(0, L2 / px - mean * mean))]);
  }
  return frames;
}
function toneMatch(a: string, b: string) {
  const pa = profile(a);
  const pb = profile(b);
  const n = Math.min(pa.length, pb.length);
  let err = 0;
  for (let k = 0; k < n; k++) for (let j = 0; j < 5; j++) err += Math.abs(pa[k][j] - pb[k][j]) / 255;
  return 1 - err / (n * 5);
}

const sOurs = ssim(ours, theirs);
const sBase = ssim(before, theirs);
const closed = (sOurs - sBase) / Math.max(1e-6, 1 - sBase);
const tOurs = toneMatch(ours, theirs);
const tBase = toneMatch(before, theirs);
console.log(`SSIM ours vs theirs   ${(sOurs * 100).toFixed(1)}%`);
console.log(`SSIM raw  vs theirs   ${(sBase * 100).toFixed(1)}%  (baseline)`);
console.log(`gap closed            ${(closed * 100).toFixed(1)}%`);
console.log(`tone ours vs theirs   ${(tOurs * 100).toFixed(1)}%   (raw ${(tBase * 100).toFixed(1)}%)`);

// Strip: 10 moments, rows raw / ours / theirs.
const d = Math.min(dur(ours), dur(theirs), dur(before));
const tile = (f: string, o: string) =>
  ff(["-i", f, "-vf", `fps=10/${d.toFixed(2)},${norm.replace("fps=10,", "")},scale=180:320,tile=10x1`, "-frames:v", "1", o]);
tile(before, out + ".a.jpg");
tile(ours, out + ".b.jpg");
tile(theirs, out + ".c.jpg");
ff(["-i", out + ".a.jpg", "-i", out + ".b.jpg", "-i", out + ".c.jpg", "-filter_complex", "vstack=3", out]);
spawnSync("rm", ["-f", out + ".a.jpg", out + ".b.jpg", out + ".c.jpg"]);
console.log(`strip ${out} (rows: raw, ours, theirs)`);
