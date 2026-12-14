import { createCanvas, loadImage } from "@napi-rs/canvas";
import { createHash, randomBytes } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, rename, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { DATA_DIR, ENGINE_ROOT, OUT, bin } from "./config.ts";
import { log, run } from "./exec.ts";

/**
 * Collage helpers that run when scenes are set: subject cut-outs (Apple Vision), photo resizing,
 * the silent paper base video, and public-domain image search on Wikimedia Commons.
 */

const CUTOUT_BIN = process.env.REEL_CUTOUT ?? join(ENGINE_ROOT, "bin", "cutout");
const IMAGES_DIR = join(DATA_DIR, "images");

const keyOf = async (path: string, kind: string) => {
  const st = await stat(path);
  return createHash("sha1").update(`${path}|${st.mtimeMs}|${st.size}|${kind}|v2`).digest("hex").slice(0, 14);
};

/**
 * A cut-out PNG of the main subject (transparent background), or a resized copy of the photo
 * when there is no clear subject. Cached by file and kind.
 */
export async function prepareImage(path: string, kind: "cutout" | "photo", dir: string): Promise<{ path: string; cut: boolean }> {
  if (!existsSync(path)) throw new Error(`No image at ${path}.`);
  await mkdir(dir, { recursive: true });
  const key = await keyOf(path, kind);
  const png = join(dir, `${key}.png`);
  const jpg = join(dir, `${key}.jpg`);
  if (existsSync(png)) return { path: png, cut: true };
  if (existsSync(jpg)) return { path: jpg, cut: false };
  if (kind === "cutout") {
    if (process.platform === "darwin" && existsSync(CUTOUT_BIN)) {
      try {
        await run(CUTOUT_BIN, [path, png + ".part.png"]);
        // Keep cut-outs a sensible size for drawing.
        await run("sips", ["-Z", "1400", png + ".part.png", "--out", png + ".part.png"]);
        await rename(png + ".part.png", png);
        return { path: png, cut: true };
      } catch (e) {
        log(`cutout: Vision found no subject in ${path} (${(e as Error).message.split("\n")[0]}), trying the sky`);
      }
    }
    // Buildings among buildings have no single subject for Vision: key out the sky instead.
    try {
      const keyed = await skyKey(path);
      if (keyed) {
        await writeFile(png + ".part.png", keyed);
        await rename(png + ".part.png", png);
        return { path: png, cut: true };
      }
    } catch (e) {
      log(`cutout: sky key failed for ${path}: ${(e as Error).message}`);
    }
  }
  await run("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "88", "-Z", "1600", path, "--out", jpg + ".part.jpg"]);
  await rename(jpg + ".part.jpg", jpg);
  return { path: jpg, cut: false };
}

/**
 * Cuts a subject out of a photo by removing its sky: flood-fills from the top edge through
 * smooth, sky-coloured pixels. Wide results (a skyline) are cropped around the tallest peak, so a
 * tower stands on its own; where the photo ran off the bottom, that edge is torn. Returns PNG
 * bytes, or null when the photo has no clear sky.
 */
export async function skyKey(path: string): Promise<Buffer | null> {
  const img = await loadImage(path);
  const s = Math.min(1, 1400 / Math.max(img.width, img.height));
  const w = Math.round(img.width * s);
  const h = Math.round(img.height * s);
  const cv = createCanvas(w, h);
  const cx = cv.getContext("2d");
  cx.drawImage(img, 0, 0, w, h);
  const data = cx.getImageData(0, 0, w, h);
  const px = data.data;
  const lum = (i: number) => 0.3 * px[i] + 0.59 * px[i + 1] + 0.11 * px[i + 2];

  // The sky reference: the top rows must be fairly even and light or blue.
  const band = Math.max(2, Math.round(h * 0.02));
  let r0 = 0, g0 = 0, b0 = 0, l2 = 0, n0 = 0;
  for (let y = 0; y < band; y++)
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      r0 += px[i]; g0 += px[i + 1]; b0 += px[i + 2]; l2 += lum(i) ** 2; n0++;
    }
  r0 /= n0; g0 /= n0; b0 /= n0;
  const l0 = 0.3 * r0 + 0.59 * g0 + 0.11 * b0;
  const spread = Math.sqrt(Math.max(0, l2 / n0 - l0 * l0));
  if (spread > 28 || (l0 < 120 && b0 < r0 + 15)) return null;

  // Flood fill, row by row from the top: each step may only change a little, and each pixel must
  // stay close to the sky a little above it, so a slow gradient to the horizon is followed but a
  // smooth wall is not.
  const sky = new Uint8Array(w * h);
  const dist = (i: number, j: number) => Math.abs(px[i] - px[j]) + Math.abs(px[i + 1] - px[j + 1]) + Math.abs(px[i + 2] - px[j + 2]);
  const ref = (j: number) => Math.abs(px[j] - r0) + Math.abs(px[j + 1] - g0) + Math.abs(px[j + 2] - b0);
  const up = Math.max(8, Math.round(h * 0.012));
  const near = (q: number) => {
    const a = q - up * w;
    return a >= 0 && sky[a] ? dist(q * 4, a * 4) < 48 : ref(q * 4) < 90;
  };
  // Buckets by row keep the fill top-down, so the sky above is known before each pixel is tested.
  const rows: number[][] = Array.from({ length: h }, () => []);
  for (let x = 0; x < w; x++) {
    sky[x] = 1;
    rows[0].push(x);
  }
  // Always work on the topmost row with pixels waiting (the fill can climb back up round a wall).
  for (let y = 0; y < h; ) {
    const p = rows[y].pop();
    if (p === undefined) {
      y++;
      continue;
    }
    const x = p - y * w;
    const i = p * 4;
    let back = y;
    for (const q of [x > 0 ? p - 1 : -1, x < w - 1 ? p + 1 : -1, y > 0 ? p - w : -1, y < h - 1 ? p + w : -1]) {
      if (q < 0 || sky[q]) continue;
      if (dist(i, q * 4) < 14 && near(q)) {
        sky[q] = 1;
        const ry = Math.floor(q / w);
        rows[ry].push(q);
        back = Math.min(back, ry);
      }
    }
    y = back;
  }
  let skyCount = 0;
  for (let p = 0; p < w * h; p++) skyCount += sky[p];
  const frac = skyCount / (w * h);
  if (frac < 0.15 || frac > 0.85) return null;

  // Top of the subject in every column, for the crop.
  const top = new Int32Array(w).fill(h);
  for (let x = 0; x < w; x++)
    for (let y = 0; y < h; y++)
      if (!sky[y * w + x]) {
        top[x] = y;
        break;
      }
  let x0 = 0, x1 = w;
  const y0 = Math.max(0, Math.min(...top) - 2);
  const subjH = h - y0;
  // The highest point, a few columns wide so a lone aerial or wire doesn't win.
  let peak = 0, peakTop = h;
  const k = Math.max(3, Math.round(w * 0.01));
  for (let x = 0; x + k <= w; x++) {
    let m = 0;
    for (let d = 0; d < k; d++) m = Math.max(m, top[x + d]);
    if (m < peakTop) {
      peakTop = m;
      peak = Math.round(x + k / 2);
    }
  }
  // A tower standing clear of the roofline: crop to it with some of its neighbours.
  const roof = [...top].sort((a, b) => a - b)[Math.floor(w / 2)];
  const clear = roof - (roof - peakTop) * 0.35;
  let tl = peak, tr = peak;
  while (tl > 0 && top[tl - 1] < clear) tl--;
  while (tr < w - 1 && top[tr + 1] < clear) tr++;
  const tower = tr - tl + 1;
  if (roof - peakTop > subjH * 0.25 && tower < w * 0.45) {
    const cw = Math.min(w, Math.max(Math.round(tower * 2.2), Math.round(subjH * 0.3)));
    x0 = Math.max(0, Math.min(w - cw, Math.round((tl + tr) / 2 - cw / 2)));
    x1 = x0 + cw;
  } else if (w / subjH > 0.9) {
    // A wide skyline without a clear tower: centre on its highest point.
    const cw = Math.min(w, Math.round(subjH * 0.72));
    x0 = Math.max(0, Math.min(w - cw, peak - Math.round(cw / 2)));
    x1 = x0 + cw;
  }

  // Alpha: sky out, one-pixel soft edge.
  for (let p = 0; p < w * h; p++) {
    if (!sky[p]) continue;
    px[p * 4 + 3] = 0;
  }
  for (let y = 1; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      if (sky[p]) continue;
      const n = sky[p - 1] + sky[p + 1] + sky[p - w] + sky[p + w];
      if (n) px[p * 4 + 3] = 255 - n * 50;
    }
  cx.putImageData(data, 0, 0);

  const ow = x1 - x0;
  const oh = h - y0;
  const out = createCanvas(ow, oh);
  const o = out.getContext("2d");
  // A torn bottom edge where the photo was cut off.
  const tear = Math.max(6, Math.round(oh * 0.012));
  o.beginPath();
  o.moveTo(0, 0);
  o.lineTo(ow, 0);
  let seed = 17;
  for (let x = ow; x >= 0; x -= Math.max(6, ow / 80)) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    o.lineTo(x, oh - tear - (seed / 4294967296) * tear * 1.6);
  }
  o.lineTo(0, oh - tear);
  o.closePath();
  o.clip();
  o.drawImage(cv, x0, y0, ow, oh, 0, 0, ow, oh);
  return out.encode("png");
}

/** A silent paper-coloured 1080x1920 video of the given length: the collage's base. */
export async function paperSource(seconds: number): Promise<string> {
  const dir = join(DATA_DIR, "collage-src");
  await mkdir(dir, { recursive: true });
  const out = join(dir, `paper-${seconds.toFixed(2)}-${randomBytes(3).toString("hex")}.mp4`);
  await run(bin.ffmpeg, [
    "-v", "error", "-y", "-f", "lavfi", "-i", `color=c=0xE6DED2:s=${OUT.w}x${OUT.h}:r=${OUT.fps}:d=${seconds.toFixed(3)}`,
    "-c:v", "libx264", "-preset", "ultrafast", "-crf", "30", "-pix_fmt", "yuv420p", out,
  ]);
  return out;
}

export type FoundImage = { path: string; title: string; license: string; credit: string; page: string; width: number; height: number };

const FREE = /^(public domain|pd|cc0|no restrictions)/i;
const UA = "reel-engine/0.1 (local video tool)";

/**
 * Searches Wikimedia Commons and downloads matches into the image cache. free_only keeps public
 * domain and CC0 (no credit needed); otherwise CC BY / BY-SA come back too, with their credit line.
 */
export async function findImages(query: string, count: number, freeOnly: boolean): Promise<FoundImage[]> {
  // Commons search needs every word to match: drop words from the end until enough turn up.
  const words = query.trim().split(/\s+/);
  const out: FoundImage[] = [];
  for (let n = words.length; n >= Math.min(2, words.length) && out.length < count; n--) {
    for (const f of await searchOnce(words.slice(0, n).join(" "), count - out.length, freeOnly, new Set(out.map((o) => o.path))))
      out.push(f);
  }
  return out;
}

async function searchOnce(query: string, count: number, freeOnly: boolean, skip: Set<string>): Promise<FoundImage[]> {
  const q = new URLSearchParams({
    action: "query", format: "json", generator: "search", gsrnamespace: "6", gsrlimit: "30",
    gsrsearch: `${query} filetype:bitmap`, prop: "imageinfo", iiprop: "url|mime|size|extmetadata", iiurlwidth: "1600",
    iiextmetadatafilter: "LicenseShortName|Artist|ImageDescription",
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${q}`, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`Wikimedia Commons search failed (${res.status}).`);
  type Page = {
    index: number; title: string;
    imageinfo?: { thumburl?: string; url: string; descriptionurl: string; mime: string; width: number; height: number;
      extmetadata?: Record<string, { value: string }> }[];
  };
  const j = (await res.json()) as { query?: { pages?: Record<string, Page> } };
  const pages = Object.values(j.query?.pages ?? {}).sort((a, b) => a.index - b.index);
  await mkdir(IMAGES_DIR, { recursive: true });
  const out: FoundImage[] = [];
  for (const p of pages) {
    if (out.length >= count) break;
    const ii = p.imageinfo?.[0];
    if (!ii || !/^image\/(jpeg|png)$/.test(ii.mime) || Math.max(ii.width, ii.height) < 500) continue;
    const license = (ii.extmetadata?.LicenseShortName?.value ?? "unknown").replace(/<[^>]+>/g, "").trim();
    const free = FREE.test(license);
    if (freeOnly ? !free : !(free || /^cc[ -]by/i.test(license))) continue;
    const credit = (ii.extmetadata?.Artist?.value ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().slice(0, 120);
    const url = ii.thumburl ?? ii.url;
    const name = createHash("sha1").update(url).digest("hex").slice(0, 12) + (ii.mime === "image/png" ? ".png" : ".jpg");
    const path = join(IMAGES_DIR, name);
    if (skip.has(path)) continue;
    if (!existsSync(path)) {
      const img = await fetch(url, { headers: { "User-Agent": UA } });
      if (!img.ok) continue;
      await writeFile(path, Buffer.from(await img.arrayBuffer()));
    }
    const scale = Math.min(1, 1600 / ii.width);
    out.push({
      path, title: p.title.replace(/^File:/, "").replace(/\.[a-z]+$/i, ""), license, credit: credit || "unknown",
      page: ii.descriptionurl, width: Math.round(ii.width * scale), height: Math.round(ii.height * scale),
    });
  }
  return out;
}
