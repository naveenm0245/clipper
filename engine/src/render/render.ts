import { ImageData, type SKRSContext2D, createCanvas } from "@napi-rs/canvas";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { copyFile, readdir, rename, rm, stat, writeFile } from "node:fs/promises";
import { once } from "node:events";
import { join } from "node:path";
import type { Readable } from "node:stream";
import { OUT, bin } from "../config.ts";
import { cropFilter } from "../framing.ts";
import { log, run, tail } from "../exec.ts";
import { type Graphic, type Project, fmt, keptWords, projectDir } from "../project.ts";
import { totalLength } from "../timeline.ts";
import { bigWordShots, blurTransitions, camera, drawBigWord, swayCamera, dimRoom, shotGeometry } from "./bigwords.ts";
import { drawLists, listShots } from "./list.ts";
import { chunkCaptions, drawCaptions, registerFonts } from "./captions.ts";
import { accentOf, gradeOf, secondaryOf } from "./theme.ts";
import { drawPage, pageBlocks } from "./page.ts";
import { buildSoundtrack, type SfxCue } from "./sound.ts";
import { graphicCues, drawBackdrop, setGraphicsLook, covers, frameDrop, personGlow, drawBackGraphics, drawFrontGraphics, graphicShots, needsPerson as needsGraphicPerson, numberGeometry } from "./graphics.ts";
import { placeBoxes } from "./place.ts";
import { collageCues, collageStarts, drawCollage, loadCollage } from "./collage.ts";
import { contentBox, ensureMask, personArgs } from "./mask.ts";
import { type Box, letterboxed, pictureBox, setPictureBox } from "./box.ts";

const FRAME_BYTES = OUT.w * OUT.h * 4;

/**
 * Pass 1: the cut. Joins the kept pieces of the source, reframes to 1080x1920 at 30 fps and
 * levels the voice. Cached per edit, so look and export reuse it.
 */
export async function ensureBase(p: Project): Promise<string> {
  const key = createHash("sha1")
    .update(JSON.stringify({ v: 3, src: p.source.path, m: p.source.mtimeMs, s: p.segments, f: p.framing ?? null }))
    .digest("hex")
    .slice(0, 12);
  const dir = projectDir(p.id);
  const path = join(dir, `base-${key}.mp4`);
  if (existsSync(path)) return path;

  const segs = p.segments;
  const audio = p.source.hasAudio;
  const f: string[] = [];
  segs.forEach((s, i) => {
    const len = s.end - s.start;
    f.push(`[0:v]trim=start=${s.start}:end=${s.end},setpts=PTS-STARTPTS[v${i}]`);
    if (audio) {
      const fade = Math.min(0.012, len / 4);
      f.push(
        `[0:a]atrim=start=${s.start}:end=${s.end},asetpts=PTS-STARTPTS,` +
          `afade=t=in:d=${fade},afade=t=out:st=${(len - fade).toFixed(4)}:d=${fade}[a${i}]`,
      );
    }
  });
  const ins = segs.map((_, i) => (audio ? `[v${i}][a${i}]` : `[v${i}]`)).join("");
  f.push(`${ins}concat=n=${segs.length}:v=1:a=${audio ? 1 : 0}${audio ? "[vc][ac]" : "[vc]"}`);
  f.push(
    `[vc]fps=${OUT.fps},scale=${OUT.w}:${OUT.h}:force_original_aspect_ratio=increase:flags=lanczos,` +
      `${cropFilter(p.framing ?? { x: 0.5, y: 0.5, auto: true })},setsar=1,format=yuv420p[v]`,
  );
  if (audio) f.push(`[ac]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]`);
  const script = join(dir, "base-filter.txt");
  await writeFile(script, f.join(";\n"));

  const tmp = path + ".part.mp4";
  await run(bin.ffmpeg, [
    "-v", "error", "-y", "-i", p.source.path, "-/filter_complex", script,
    "-map", "[v]", ...(audio ? ["-map", "[a]", "-c:a", "aac", "-b:a", "256k"] : []),
    "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", tmp,
  ]);
  await rename(tmp, path);

  // Keep the three newest cuts; older ones are just disk space.
  const bases = (await readdir(dir)).filter((n) => /^base-[0-9a-f]{12}\.mp4$/.test(n));
  if (bases.length > 3) {
    const dated = await Promise.all(bases.map(async (n) => ({ n, t: (await stat(join(dir, n))).mtimeMs })));
    for (const { n } of dated.sort((a, b) => b.t - a.t).slice(3)) await rm(join(dir, n), { force: true });
  }
  return path;
}

type Overlay = (ctx: SKRSContext2D, t: number) => void;

/** Camera at time t: zoom, offset in pixels, rotation in radians. */
export type Cam = { z: number; dx?: number; dy?: number; rot?: number };

/** What to draw at time t, in layer order. */
type Scene = {
  needsPerson: boolean;
  camera: ((t: number) => Cam) | null;
  /** Behind the speaker, moves with the camera. */
  back: Overlay[];
  /** On top of everything, fixed to the screen. */
  front: Overlay[];
  /** Full-frame blur in pixels at time t (transitions), applied before the front layers. */
  blur: ((t: number) => number) | null;
  /** Add an RGB ghost to blur transitions. */
  glitch?: boolean;
  /** Sound effect cues: transitions and graphic entrances. */
  cues: SfxCue[];
  /** Rim glow around the cut-out speaker at time t. */
  personGlow?: (t: number) => { color: string; blur: number } | null;
};

/** Whether the scene cuts the speaker out (needs the mask). */
function wantsPerson(p: Project) {
  return !!p.theme?.backdrop || !!p.bigWords?.items.length || needsGraphicPerson(p.graphics ?? []);
}

async function buildScene(p: Project, mask: string | null, box?: Box): Promise<Scene> {
  setPictureBox(box);
  registerFonts();
  const scene: Scene = { needsPerson: false, camera: null, back: [], front: [], blur: null, cues: [] };
  const accent = accentOf(p);
  setGraphicsLook(p.theme?.preset, secondaryOf(p));
  const gshots = p.graphics?.length ? graphicShots(p.graphics, keptWords(p)) : [];
  // A rolling number takes the space behind the speaker while it shows.
  const numberOn = (t: number) => gshots.some((s) => s.g.type === "number" && t >= s.start && t < s.end);
  const bw = p.bigWords;
  if (bw?.items.length) {
    const shots = bigWordShots(p);
    // Auto placement: each word goes where the speaker covers it least, near the asked position.
    // (Not for marquee: the full-width row is meant to run behind the head; repeats keep it readable.)
    if (mask && bw.look !== "marquee" && bw.look !== "retro" && !bw.overlap) {
      const cys = await placeBoxes(
        mask,
        shots.map((sh) => {
          const g = shotGeometry(sh, bw);
          return {
            ...g,
            times: [sh.key + 0.15, (sh.key + sh.end) / 2],
            desired: Math.max(OUT.h * bw.position, g.minCy),
            // The marquee row is meant to run behind the head; only dodge when it would vanish.
            tolerance: bw.look === "marquee" ? 0.8 : 0.12,
          };
        }),
      );
      shots.forEach((sh, k) => (sh.cy = cys[k] ?? undefined));
    }
    // Eclipse: the room falls to near black once the first word lands; the speaker stays lit.
    if (bw.look === "marquee" && shots.length) {
      const t0 = Math.min(shots[0].key - 0.1, 0.45);
      scene.back.unshift((ctx, t) => dimRoom(ctx, 0.62 * Math.max(0, Math.min(1, (t - t0) / 0.25))));
    }
    const glow = bw.look === "glow";
    scene.needsPerson = true;
    if (bw.look === "marquee") scene.camera = swayCamera(shots, totalLength(p.segments));
    else if (bw.look === "retro") {
      // Pull back and lower the shot so the title has the top of the picture.
      const pb = box ?? { x: 0, y: 0, w: OUT.w, h: OUT.h };
      const cam = camera(shots, totalLength(p.segments), 0.04);
      scene.camera = (t) => {
        const z = 0.9 * cam(t);
        return { z, dy: pb.y + pb.h * 0.64 - OUT.h * 0.4 - (pb.y + pb.h * 0.5 - OUT.h * 0.4) * z };
      };
    }
    else {
      const cam = camera(shots, totalLength(p.segments), glow ? 0.03 : 0.055);
      scene.camera = (t) => ({ z: cam(t) });
    }
    scene.back.push((ctx, t) => {
      if (!numberOn(t)) drawBigWord(ctx, shots, t, bw);
    });
    // Sound: each look lands its words its own way; transitions between close sections whoosh.
    shots.forEach((sh, k) => {
      if (bw.look === "retro") {
        if (k > 0) scene.cues.push({ t: sh.start, kind: "swish", gain: 1.8 });
      } else if (bw.look === "glow") scene.cues.push({ t: sh.key, kind: "whoosh", gain: 0.6 });
      else scene.cues.push({ t: sh.key, kind: "impact", gain: bw.look === "marquee" ? 0.9 : 0.6 });
      if (k > 0 && sh.start - shots[k - 1].end < 0.5 && bw.transitions !== false && bw.look !== "retro")
        scene.cues.push({ t: sh.start - 0.06, kind: "whoosh", gain: 0.8 });
    });
    if (bw.look === "marquee" && bw.transitions !== false)
      scene.cues.push({ t: totalLength(p.segments) - 0.35, kind: "whoosh" });
    if ((glow || bw.look === "marquee" || bw.look === "retro") && bw.transitions !== false) {
      const between = blurTransitions(shots);
      if (bw.look === "marquee") {
        // Eclipse also blurs out over the last half second.
        const d = totalLength(p.segments);
        scene.blur = (t) => Math.max(between(t), 22 * Math.max(0, Math.min(1, (t - (d - 0.55)) / 0.5)) ** 2);
        scene.glitch = true;
      } else {
        scene.blur = between;
        if (bw.look === "retro") scene.glitch = true;
      }
    }
  }
  if (gshots.length) {
    if (needsGraphicPerson(p.graphics!)) {
      const nums = gshots.filter((s) => s.g.type === "number");
      if (mask && nums.length) {
        const cys = await placeBoxes(
          mask,
          nums.map((s) => {
            const g = s.g as Extract<Graphic, { type: "number" }>;
            const geo = numberGeometry(g);
            return { ...geo, times: [s.start + 0.3, (s.start + s.end) / 2], desired: Math.max(OUT.h * (g.position ?? 0.2), geo.minCy) };
          }),
        );
        nums.forEach((s, k) => (s.cy = cys[k] ?? undefined));
      }
      scene.needsPerson = true;
      scene.back.push((ctx, t) => drawBackGraphics(ctx, gshots, t, accent));
      scene.personGlow = (t) => personGlow(gshots, t, accent);
      if (gshots.some((s) => s.g.type === "frame")) {
        // Frames lower the shot so heads sit below the pinned title.
        const inner = scene.camera;
        scene.camera = (t) => {
          const c = inner ? inner(t) : { z: 1 };
          return { ...c, dy: (c.dy ?? 0) + frameDrop(gshots, t) };
        };
      }
    }
    scene.front.push((ctx, t) => drawFrontGraphics(ctx, gshots, t, accent));
    scene.cues.push(...graphicCues(gshots));
    // Scenes cut in and out through a blur with an RGB ghost.
    const edges = gshots.filter((s) => s.g.type === "scene").flatMap((s) => [s.start + 0.12, s.end - 0.12]);
    if (edges.length) {
      const prev = scene.blur;
      const sb = (t: number) => Math.max(0, ...edges.map((b) => 30 * Math.max(0, 1 - Math.abs(t - b) / 0.2)));
      scene.blur = prev ? (t) => Math.max(prev(t), sb(t)) : sb;
      scene.glitch = true;
    }
  }
  if (p.theme?.backdrop && mask) {
    // The room is replaced: drawn first, under every other back layer.
    scene.needsPerson = true;
    scene.back.unshift((ctx) => drawBackdrop(ctx, accent));
    // Push in and lower the shot: the speaker fills the lower part, the colour fills the top.
    const inner = scene.camera;
    scene.camera = (t) => {
      const c = inner ? inner(t) : { z: 1 };
      const z = c.z * 1.16;
      return { ...c, z, dy: (c.dy ?? 0) + OUT.h * 0.13 + (z - 1) * OUT.h * 0.1 };
    };
  }
  const lists = p.lists?.length ? listShots(p.lists, keptWords(p)) : [];
  if (lists.length) {
    scene.front.push((ctx, t) => drawLists(ctx, lists, t));
    for (const l of lists) for (const it of l.items) scene.cues.push({ t: it.at - 0.3, kind: "pop" });
  }
  if (p.collage?.scenes.length) {
    // The collage is the whole frame; anything else draws on top.
    const c = p.collage;
    const assets = await loadCollage(c);
    const starts = collageStarts(c);
    scene.front.unshift((ctx, t) => drawCollage(ctx, c, assets, starts, t));
    scene.cues.push(...collageCues(c));
  }
  if (p.captions?.style === "page") {
    // The page goes under every graphic: it replaces the frame.
    const c = p.captions;
    const blocks = pageBlocks(keptWords(p));
    blocks.forEach((b, k) => k > 0 && scene.cues.push({ t: b.start + 0.05, kind: "swish", gain: 0.6 }));
    scene.front.unshift((ctx, t) => drawPage(ctx, blocks, t, c));
  } else if (p.captions) {
    const c = p.captions;
    const chunks = chunkCaptions(keptWords(p), c);
    // Captions step aside while a checklist is on screen.
    const busy = (t: number) => lists.some((l) => t >= l.start && t < l.end) || covers(gshots, t);
    scene.front.push((ctx, t) => {
      if (!busy(t)) drawCaptions(ctx, chunks, t, c);
    });
  }
  // Zooms: punch-ins and slow pushes on the speaker, on top of any camera the style already moves.
  const kept = new Map(keptWords(p).map((w) => [w.i, w]));
  const zooms = (p.zooms ?? []).flatMap((z) => {
    const a = kept.get(z.from);
    const b = kept.get(z.to);
    return a && b && b.oe > a.os ? [{ t0: a.os - 0.03, t1: b.oe + 0.05, scale: z.scale, move: z.move }] : [];
  });
  if (zooms.length) {
    const inner = scene.camera;
    scene.camera = (t) => {
      const c = inner ? inner(t) : { z: 1 };
      return { ...c, z: c.z * zoomAt(zooms, t) };
    };
  }
  for (const e of p.sound?.effects ?? []) {
    const w = kept.get(e.at);
    if (w) scene.cues.push({ t: Math.max(0, w.os), kind: e.kind });
  }
  return scene;
}

type ZoomShot = { t0: number; t1: number; scale: number; move: "punch" | "push" };

/** Zoom factor at time t. A punch snaps in over two frames; a push eases in across its words and lets go over 0.25 s. */
function zoomAt(zooms: ZoomShot[], t: number): number {
  for (const z of zooms) {
    if (z.move === "punch") {
      if (t >= z.t0 && t < z.t1) return 1 + (z.scale - 1) * Math.min(1, (t - z.t0) / 0.066);
    } else {
      if (t >= z.t0 && t < z.t1) {
        const x = (t - z.t0) / Math.max(0.1, z.t1 - z.t0);
        return 1 + (z.scale - 1) * (x * x * (3 - 2 * x));
      }
      if (t >= z.t1 && t < z.t1 + 0.25) return 1 + (z.scale - 1) * (1 - (t - z.t1) / 0.25) ** 2;
    }
  }
  return 1;
}

/** Yields fixed-size frames from a raw video stream. The buffer is reused between frames. */
async function* frames(stream: Readable, size: number): AsyncGenerator<Buffer> {
  const buf = Buffer.allocUnsafe(size);
  let filled = 0;
  for await (const chunk of stream as AsyncIterable<Buffer>) {
    let off = 0;
    while (off < chunk.length) {
      const n = Math.min(size - filled, chunk.length - off);
      chunk.copy(buf, filled, off, off + n);
      filled += n;
      off += n;
      if (filled === size) {
        yield buf;
        filled = 0;
      }
    }
  }
}

function toImageData(buf: Buffer) {
  return new ImageData(new Uint8ClampedArray(buf.buffer, buf.byteOffset, FRAME_BYTES), OUT.w, OUT.h);
}

/** Reusable canvases for compositing one frame. */
function painter(scene: Scene) {
  const main = createCanvas(OUT.w, OUT.h);
  const ctx = main.getContext("2d");
  const src = createCanvas(OUT.w, OUT.h);
  const sctx = src.getContext("2d");
  const person = createCanvas(OUT.w, OUT.h);
  const pctx = person.getContext("2d");
  // Zoom around a point a bit above centre, where faces usually are.
  const fx = OUT.w / 2;
  const fy = OUT.h * 0.4;
  return {
    canvas: main,
    ctx,
    draw(base: Buffer, personBuf: Buffer | null, t: number) {
      if (!scene.camera && !scene.back.length && !personBuf) {
        ctx.putImageData(toImageData(base), 0, 0);
      } else {
        sctx.putImageData(toImageData(base), 0, 0);
        const cam = scene.camera ? scene.camera(t) : { z: 1 };
        const z = cam.z;
        const move = () => {
          ctx.translate(fx + (cam.dx ?? 0), fy + (cam.dy ?? 0));
          if (cam.rot) ctx.rotate(cam.rot);
          ctx.scale(z, z);
          ctx.translate(-fx, -fy);
        };
        // Black under the shot, for any edge the camera move uncovers.
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, OUT.w, OUT.h);
        // A letterboxed source keeps its bars: the shot, backdrops and speaker stay inside the picture.
        ctx.save();
        if (letterboxed()) {
          const pb = pictureBox();
          ctx.beginPath();
          ctx.rect(pb.x, pb.y, pb.w, pb.h);
          ctx.clip();
        }
        ctx.save();
        move();
        ctx.drawImage(src, 0, 0);
        // Back layers sit between the background and the speaker, fixed to the screen
        // (the camera moves the video, not the text).
        if (scene.back.length) {
          ctx.restore();
          for (const l of scene.back) l(ctx, t);
          ctx.save();
          move();
        }
        if (personBuf) {
          pctx.putImageData(toImageData(personBuf), 0, 0);
          const glow = scene.personGlow?.(t);
          if (glow) {
            ctx.shadowColor = glow.color;
            ctx.shadowBlur = glow.blur;
          }
          ctx.drawImage(person, 0, 0);
          ctx.shadowBlur = 0;
        }
        ctx.restore();
        ctx.restore();
      }
      const b = scene.blur ? scene.blur(t) : 0;
      if (b > 0.4) {
        // Blur the composed frame (video, big word and speaker) for the section transition.
        sctx.filter = `blur(${b.toFixed(1)}px)`;
        sctx.drawImage(main, 0, 0);
        sctx.filter = "none";
        ctx.drawImage(src, 0, 0);
        if (scene.glitch && b > 3) {
          // RGB ghost: the blurred frame again, shifted and tinted, added on top.
          const off = b * 1.3;
          ctx.save();
          ctx.globalCompositeOperation = "screen";
          ctx.globalAlpha = Math.min(0.5, b / 30);
          ctx.drawImage(src, -off, 0);
          ctx.fillStyle = "rgba(255,0,60,0.18)";
          ctx.fillRect(0, 0, OUT.w, OUT.h);
          ctx.drawImage(src, off, 0);
          ctx.restore();
        }
      }
      for (const l of scene.front) l(ctx, t);
    },
  };
}

function decoder(args: string[]) {
  const p = spawn(bin.ffmpeg, args, { stdio: ["ignore", "pipe", "pipe"] });
  let err = "";
  p.stderr.on("data", (d) => (err += d));
  const done = once(p, "close").then(([code]) => {
    if (code !== 0) throw new Error(`Decoding failed: ${tail(err)}`);
  });
  return { proc: p, frames: frames(p.stdout, FRAME_BYTES), done };
}

/** Decodes the cut, composites every frame, encodes the final MP4. */
export async function renderVideo(p: Project, outPath: string): Promise<{ frames: number; seconds: number }> {
  const t0 = Date.now();
  const base = await ensureBase(p);
  const mask = wantsPerson(p) ? await ensureMask(base) : null;
  const scene = await buildScene(p, mask, await contentBox(base));
  const audio = p.source.hasAudio;
  // Music and effects: mixed with the voice into one track before the video is encoded.
  const mix = p.sound
    ? await buildSoundtrack({ sound: p.sound, cues: scene.cues, voice: audio ? base : null, duration: totalLength(p.segments), dir: projectDir(p.id) })
    : null;

  const grade = gradeOf(p);
  const dec = decoder(["-v", "error", "-i", base, ...(grade ? ["-vf", grade] : []), "-f", "rawvideo", "-pix_fmt", "rgba", "-"]);
  const per = mask ? decoder([...personArgs(base, mask, undefined, grade), "-"]) : null;
  // Render inside the project folder; the output folder only ever sees the finished file.
  const tmp = join(projectDir(p.id), `export-${Date.now()}.part.mp4`);
  const enc = spawn(
    bin.ffmpeg,
    [
      "-v", "error", "-y",
      "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${OUT.w}x${OUT.h}`, "-r", String(OUT.fps), "-i", "-",
      ...(mix
        ? ["-i", mix, "-map", "0:v", "-map", "1:a", "-c:a", "aac", "-b:a", "192k"]
        : audio
          ? ["-i", base, "-map", "0:v", "-map", "1:a", "-c:a", "copy"]
          : []),
      "-c:v", "libx264", "-preset", "fast", "-crf", "19", "-maxrate", "8M", "-bufsize", "16M", "-pix_fmt", "yuv420p",
      "-movflags", "+faststart", "-shortest", tmp,
    ],
    { stdio: ["pipe", "ignore", "pipe"] },
  );
  let encErr = "";
  enc.stderr.on("data", (d) => (encErr += d));
  const encDone = once(enc, "close");

  const paint = painter(scene);
  let n = 0;
  for await (const buf of dec.frames) {
    let personBuf: Buffer | null = null;
    if (per) {
      const r = await per.frames.next();
      personBuf = r.done ? null : r.value;
    }
    paint.draw(buf, personBuf, n / OUT.fps);
    const px = paint.ctx.getImageData(0, 0, OUT.w, OUT.h).data;
    if (!enc.stdin.write(Buffer.from(px.buffer, px.byteOffset, px.byteLength))) await once(enc.stdin, "drain");
    n++;
  }
  enc.stdin.end();
  if (per) {
    per.proc.stdout.resume();
    await per.done;
  }
  await dec.done;
  const [encCode] = await encDone;
  if (mix) await rm(mix, { force: true });
  if (encCode !== 0) {
    await rm(tmp, { force: true });
    throw new Error(`Encoding failed: ${tail(encErr)}`);
  }
  await moveFile(tmp, outPath);
  const seconds = (Date.now() - t0) / 1000;
  log(`rendered ${n} frames in ${seconds.toFixed(1)}s`);
  return { frames: n, seconds };
}

/** rename, or copy then delete when the output folder is on another drive. */
async function moveFile(from: string, to: string) {
  try {
    await rename(from, to);
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== "EXDEV") throw e;
    await copyFile(from, to + ".copying");
    await rename(to + ".copying", to);
    await rm(from, { force: true });
  }
}

async function grab(args: string[]): Promise<Buffer | null> {
  const { stdout } = await run(bin.ffmpeg, [...args, "-frames:v", "1", "-"]);
  return stdout.length >= FRAME_BYTES ? stdout.subarray(0, FRAME_BYTES) : null;
}

async function grabFrame(base: string, mask: string | null, t: number, grade: string | null): Promise<[Buffer, Buffer | null]> {
  for (const at of [t, t - 0.1, t - 0.5, 0]) {
    const s = Math.max(0, at);
    const vf = grade ? ["-vf", grade] : [];
    const b = await grab(["-v", "error", "-ss", s.toFixed(3), "-i", base, ...vf, "-f", "rawvideo", "-pix_fmt", "rgba"]);
    if (!b) continue;
    const pb = mask ? await grab(personArgs(base, mask, s, grade)) : null;
    return [b, pb];
  }
  throw new Error(`Could not read a frame at ${fmt(t)}.`);
}

/** Stills of the finished edit at the given output times, tiled into one labelled JPEG. */
export async function contactSheet(p: Project, times: number[]): Promise<Buffer> {
  const base = await ensureBase(p);
  const mask = wantsPerson(p) ? await ensureMask(base) : null;
  const scene = await buildScene(p, mask, await contentBox(base));
  const paint = painter(scene);
  const tw = times.length === 1 ? 540 : 360;
  const th = Math.round((tw * OUT.h) / OUT.w);
  const cols = times.length <= 4 ? times.length : times.length <= 6 ? 3 : 4;
  const rows = Math.ceil(times.length / cols);
  const gap = 8;
  const sheet = createCanvas(cols * tw + (cols + 1) * gap, rows * th + (rows + 1) * gap);
  const sctx = sheet.getContext("2d");
  sctx.fillStyle = "#111";
  sctx.fillRect(0, 0, sheet.width, sheet.height);
  for (const [k, t] of times.entries()) {
    const [b, pb] = await grabFrame(base, mask, t, gradeOf(p));
    paint.draw(b, pb, t);
    const x = gap + (k % cols) * (tw + gap);
    const y = gap + Math.floor(k / cols) * (th + gap);
    sctx.drawImage(paint.canvas, x, y, tw, th);
    const label = fmt(t);
    sctx.font = "22px PoppinsBold";
    const lw = sctx.measureText(label).width + 20;
    sctx.fillStyle = "rgba(0,0,0,0.7)";
    sctx.fillRect(x + 8, y + 8, lw, 34);
    sctx.fillStyle = "#fff";
    sctx.textBaseline = "middle";
    sctx.fillText(label, x + 18, y + 26);
  }
  return sheet.encode("jpeg", 82);
}

export function defaultLookTimes(p: Project, count: number): number[] {
  const d = totalLength(p.segments);
  return Array.from({ length: count }, (_, k) => +(((k + 0.5) / count) * d).toFixed(2));
}
