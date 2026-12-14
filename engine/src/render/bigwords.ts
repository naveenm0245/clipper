import { createCanvas, type SKRSContext2D } from "@napi-rs/canvas";
import { fontAlias } from "../fonts.ts";
import { OUT } from "../config.ts";
import { drawRetro } from "./retro.ts";
import { type BigWords, type OutWord, type Project, keptWords, phrases } from "../project.ts";

export type LeadWord = { text: string; at: number };
export type BigWordShot = {
  /** As spoken (glow look) or upper-cased (block look), punctuation removed. */
  text: string;
  /** When the shot starts: the first lead-in word, or the key word itself. */
  start: number;
  /** When the key word itself is said. */
  key: number;
  end: number;
  lead: LeadWord[];
  /** Vertical centre chosen by auto placement (avoids the speaker's head); else from position. */
  cy?: number;
};

const measure = createCanvas(10, 10).getContext("2d");

/** Size and extent of a shot's text around its centre line, per look. Shared by drawing and placement. */
export function shotGeometry(shot: BigWordShot, bw: BigWords) {
  if (bw.look === "glow") {
    measure.font = `100px ${fontAlias(bw.font) ?? "InterExtraBold"}`;
    const w100 = measure.measureText(shot.text).width || 1;
    const size = Math.min(bw.font ? 480 : 250, (OUT.w * (bw.font ? 0.86 : 0.8) * 100) / w100);
    const leadSize = Math.min(64, Math.max(40, size * 0.25));
    return { size, width: (w100 * size) / 100, above: size * 0.86 + leadSize, below: size * 0.3, minCy: size * 0.55 + leadSize + 120 };
  }
  if (bw.look === "marquee") {
    measure.font = `100px ${fontAlias(bw.font ?? MARQUEE_FONT) ?? "InterExtraBold"}`;
    const w100 = measure.measureText(shot.text).width || 1;
    const size = Math.min(180, (OUT.w * 0.94 * 100) / w100);
    return { size, width: OUT.w * 0.9, above: size * 0.42, below: size * 0.42, minCy: size * 0.5 + 70 };
  }
  measure.font = `100px ${fontAlias(bw.font) ?? "Anton"}`;
  const w100 = measure.measureText(shot.text).width || 1;
  const size = Math.min(520, (OUT.w * 0.84 * 100) / w100);
  return { size, width: (w100 * size) / 100, above: size * 0.4, below: size * 0.4, minCy: size * 0.5 + 110 };
}

/** The centre line a shot is drawn at. */
export function shotCy(shot: BigWordShot, bw: BigWords) {
  const g = shotGeometry(shot, bw);
  return shot.cy ?? Math.max(OUT.h * bw.position, g.minCy);
}

export const STOP = new Set(
  "the a an and or but so to of in on at for with from by as is are was were be been it its this that these those i you he she we they me my your our their just like really very then than there here what when how why who which not do does did have has had can could would should will about into over also more most some any all one sometimes probably whatever another actually maybe something everything anything nothing always never because though through going gonna wanna kind sort thing things stuff people being doing make makes made said says think know mean well right okay yeah".split(" "),
);

/** One key word per phrase: the longest word that isn't filler. Used when the model asks for auto. */
export function autoPick(p: Project): { i: number }[] {
  const kept = new Set(keptWords(p).map((w) => w.i));
  const out: { i: number }[] = [];
  for (const ph of phrases(p.words ?? [])) {
    const cands = ph.filter((w) => kept.has(w.i)).filter((w) => {
      const bare = w.text.toLowerCase().replace(/[^a-z0-9']/g, "");
      return bare.length >= 4 && !STOP.has(bare);
    });
    if (!cands.length) continue;
    // Prefer punchy words: 5-8 letters score best, very long words get small on screen.
    const score = (w: { text: string }) => {
      const n = w.text.replace(/\W/g, "").length;
      return n <= 8 ? n : 8 - (n - 8) * 1.5;
    };
    const best = cands.reduce((a, b) => (score(b) > score(a) ? b : a));
    out.push({ i: best.i });
  }
  return out;
}

const clean = (t: string) => t.replace(/[.,!?;:"“”]+/g, "");

/**
 * When each big word is on screen. With lead-in on, the shot starts with the words of the phrase
 * said just before the key word (up to 4), which type in small above it.
 */
export function bigWordShots(p: Project): BigWordShot[] {
  const bw = p.bigWords;
  if (!bw) return [];
  const glow = bw.look === "glow";
  const retro = bw.look === "retro";
  const kept = keptWords(p);
  const byId = new Map<number, OutWord>(kept.map((w) => [w.i, w]));
  const phraseOf = new Map<number, number>();
  phrases(p.words ?? []).forEach((ph, k) => ph.forEach((w) => phraseOf.set(w.i, k)));
  const items = bw.items
    .map((it) => ({ it, w: byId.get(it.i) }))
    .filter((x): x is { it: { i: number; text?: string }; w: OutWord } => !!x.w)
    .sort((a, b) => a.w.os - b.w.os);
  const shots: BigWordShot[] = [];
  items.forEach(({ it, w }, k) => {
    let lead: LeadWord[] = [];
    if ((glow || retro) && bw.leadIn !== false) {
      const prevKey = items[k - 1]?.w.i ?? -1;
      // The words said right before the key word: same phrase, after the last comma or full
      // stop, at most 3 words within 1.6 s. ("personality, style, overall vibe, will enhance"
      // leads with "will", not the whole list.)
      let cands = kept.filter(
        (x) => x.i < w.i && x.i > prevKey && phraseOf.get(x.i) === phraseOf.get(w.i) && w.os - x.os < 1.6,
      );
      const lastBreak = cands.map((x) => /[,.;:!?]$/.test(x.text)).lastIndexOf(true);
      cands = cands.slice(lastBreak + 1);
      lead = cands.slice(-3).map((x) => ({ text: clean(x.text), at: x.os }));
    }
    const start = (lead[0]?.at ?? w.os) - 0.06;
    shots.push({
      text: glow ? clean(it.text ?? w.text) : clean(it.text ?? w.text).toUpperCase(),
      start,
      key: w.os - 0.04,
      end: w.os + (glow ? 2.2 : bw.look === "marquee" ? 9 : retro ? 30 : 3.5),
      lead,
    });
  });
  // Retro: the first pattern is up from the first frame.
  if (retro && shots.length) shots[0].start = Math.min(shots[0].start, 0);
  // A shot ends when the next one starts.
  for (let k = 0; k + 1 < shots.length; k++) shots[k].end = Math.min(shots[k].end, shots[k + 1].start - 0.02);
  return shots.filter((s) => s.end - s.key > 0.25);
}

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

/** Giant word behind the speaker. Drawn in the camera's space, before the speaker layer. */
export function drawBigWord(ctx: SKRSContext2D, shots: BigWordShot[], t: number, bw: BigWords) {
  const shot = shots.find((s) => t >= s.start && t < s.end);
  if (!shot) return;
  if (bw.look === "retro") drawRetro(ctx, shot, shots.indexOf(shot), t, bw);
  else if (bw.look === "glow") drawGlow(ctx, shot, t, bw);
  else if (bw.look === "marquee") drawMarquee(ctx, shot, t, bw);
  else drawBlock(ctx, shot, t, bw);
}

/** Default face of the marquee look: wide and heavy. Downloaded from Google Fonts on first use. */
export const MARQUEE_FONT = "Archivo Black";

/**
 * Marquee look: the word, huge and solid in the accent colour, repeated across the frame. It
 * slams in from larger with a motion blur, then drifts sideways until the next word arrives.
 */
function drawMarquee(ctx: SKRSContext2D, shot: BigWordShot, t: number, bw: BigWords) {
  const age = t - shot.key;
  const fade = clamp((shot.end - t) / 0.12);
  const font = fontAlias(bw.font ?? MARQUEE_FONT) ?? "InterExtraBold";
  const size = shotGeometry(shot, bw).size;
  ctx.save();
  ctx.font = `${size}px ${font}`;
  ctx.textBaseline = "middle";
  const label = shot.text;
  const w = ctx.measureText(label).width;
  const gap = size * 0.5;
  const step = w + gap;
  const cy = shotCy(shot, bw);
  // Slam: from 1.3x and blurred to sharp in 0.16 s. Then a slow drift left that stops before
  // the main copy leaves the frame, so the word always reads whole.
  const inE = easeOut(clamp(age / 0.16));
  const s = 1.3 - 0.3 * inE;
  const room = Math.max(24, (OUT.w * 0.96 - w) / 2);
  const drift = room - Math.min(2 * room, 42 * Math.max(0, age));
  const x0 = OUT.w / 2 - w / 2 + drift;
  ctx.translate(OUT.w / 2, cy);
  ctx.scale(s, s);
  ctx.translate(-OUT.w / 2, -cy);
  const base = clamp(age / 0.06 + 0.2) * fade;
  ctx.filter = inE < 0.98 ? `blur(${((1 - inE) * 14).toFixed(1)}px)` : "none";
  // Glitch on the slam: red and cyan copies split apart and snap back together.
  const split = (1 - inE) * 22;
  if (split > 0.5) {
    ctx.globalCompositeOperation = "screen";
    for (const [dx, col] of [[-split, "rgba(255,40,90,0.75)"], [split, "rgba(40,220,255,0.75)"]] as const) {
      ctx.globalAlpha = base;
      ctx.fillStyle = col;
      ctx.fillText(label, x0 + dx, cy);
    }
    ctx.globalCompositeOperation = "source-over";
  }
  ctx.shadowColor = bw.color;
  ctx.shadowBlur = 36;
  const g = ctx.createLinearGradient(0, cy - size * 0.5, 0, cy + size * 0.5);
  g.addColorStop(0, shade(bw.color, 0.25));
  g.addColorStop(1, bw.color);
  ctx.fillStyle = g;
  // The main copy, then repeats left and right (dimmer) so the row fills the frame.
  let first = x0;
  while (first > -step) first -= step;
  for (let x = first; x < OUT.w + step; x += step) {
    ctx.globalAlpha = base * (Math.abs(x - x0) < 1 ? 1 : 0.45);
    ctx.fillText(label, x, cy);
  }
  ctx.restore();
}

/** Darkens the room behind the speaker (drawn under them), so accent graphics glow. */
export function dimRoom(ctx: SKRSContext2D, amount = 0.62) {
  if (amount <= 0) return;
  ctx.save();
  ctx.fillStyle = `rgba(3,6,18,${amount})`;
  ctx.fillRect(0, 0, OUT.w, OUT.h);
  const v = ctx.createRadialGradient(OUT.w / 2, OUT.h * 0.45, OUT.h * 0.25, OUT.w / 2, OUT.h * 0.45, OUT.h * 0.75);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, OUT.w, OUT.h);
  ctx.restore();
}

/**
 * Eclipse camera: once the first word lands it lowers the shot by a fifth of the frame, so heads
 * sit lower and the words have a dark band above them. Then a slow sway the whole time, and a
 * punch-in with a shake on every slam.
 */
export function swayCamera(shots: BigWordShot[], duration: number) {
  const first = shots[0]?.key ?? Infinity;
  const fy = OUT.h * 0.4;
  return (t: number) => {
    const on = easeOut(clamp((t - first + 0.1) / 0.3));
    const last = [...shots].reverse().find((sh) => t >= sh.key);
    const x = last ? t - last.key : 9;
    const punch = x < 0.18 ? easeOut(x / 0.18) : Math.max(0, 1 - (x - 0.18) / 1.2);
    const shake = x < 0.3 ? (1 - x / 0.3) ** 2 * 16 : 0;
    const z = 1 + on * (0.03 + 0.06 * punch + 0.012 * Math.sin(t * 0.55)) + 0.02 * clamp(t / Math.max(1, duration));
    // Lower the whole shot by a fifth of the frame: heads drop, and the dark band left at the top
    // (the room is dimmed to near black anyway) is where the words run.
    const dy = on * OUT.h * 0.2 - (z - 1) * fy * 0.5;
    return {
      z,
      dx: on * 9 * Math.sin(t * 0.7) + shake * Math.sin(t * 91),
      dy: dy + shake * Math.cos(t * 77),
      rot: on * 0.006 * Math.sin(t * 0.42),
    };
  };
}

function drawBlock(ctx: SKRSContext2D, shot: BigWordShot, t: number, bw: BigWords) {
  const age = t - shot.start;
  const left = shot.end - t;
  const life = shot.end - shot.start;
  const inE = easeOut(clamp(age / 0.22));
  const alpha = Math.min(inE, clamp(left / 0.12));
  // Pops in from slightly smaller and drifts up to full size, so it never exceeds the fitted size.
  const DRIFT = 0.04;
  const scale = (0.9 + 0.1 * inE) * (1 - DRIFT + DRIFT * clamp(age / life));

  // A soft dark wash over the background (the speaker is drawn on top, so stays bright),
  // strongest around the word: keeps light words readable on bright walls and windows.
  ctx.save();
  ctx.globalAlpha = alpha;
  const cy = shotCy(shot, bw);
  const wash = ctx.createLinearGradient(0, 0, 0, OUT.h);
  const at = (y: number) => clamp(y / OUT.h);
  wash.addColorStop(0, "rgba(0,0,0,0.5)");
  wash.addColorStop(at(cy + 260), "rgba(0,0,0,0.48)");
  wash.addColorStop(at(cy + 900), "rgba(0,0,0,0.12)");
  wash.addColorStop(1, "rgba(0,0,0,0.12)");
  ctx.fillStyle = wash;
  ctx.fillRect(-OUT.w, -OUT.h, OUT.w * 3, OUT.h * 3);
  ctx.restore();

  // Fit the word inside the frame with a margin each side, capped so short words don't get
  // absurdly tall. Drawn in screen space (not zoomed by the camera), so this is its real size.
  ctx.save();
  ctx.font = `100px ${fontAlias(bw.font) ?? "Anton"}`;
  const w100 = ctx.measureText(shot.text).width || 1;
  const size = Math.min(520, (OUT.w * 0.84 * 100) / w100);
  ctx.font = `${size}px ${fontAlias(bw.font) ?? "Anton"}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.globalAlpha = alpha;
  // Keep the whole word inside the frame, even when placed near the top.
  ctx.translate(OUT.w / 2, cy);
  ctx.scale(scale, scale);
  const g = ctx.createLinearGradient(0, -size / 2, 0, size / 2);
  g.addColorStop(0, bw.color);
  g.addColorStop(1, shade(bw.color, -0.28));
  ctx.shadowColor = "rgba(0,0,0,0.35)";
  ctx.shadowBlur = 40;
  ctx.fillStyle = g;
  ctx.fillText(shot.text, 0, size * 0.04);
  ctx.restore();
}

/**
 * Glow look: lead-in words type in small and thin, then the key word streaks in from the right
 * with a motion trail and a cool glow that settles.
 */
function drawGlow(ctx: SKRSContext2D, shot: BigWordShot, t: number, bw: BigWords) {
  const fade = clamp((shot.end - t) / 0.16);
  ctx.save();
  ctx.font = `100px ${fontAlias(bw.font) ?? "InterExtraBold"}`;
  const w100 = ctx.measureText(shot.text).width || 1;
  const size = Math.min(bw.font ? 480 : 250, (OUT.w * (bw.font ? 0.86 : 0.8) * 100) / w100);
  const width = (w100 * size) / 100;
  const leadSize = Math.min(64, Math.max(40, size * 0.25));
  const cy = shotCy(shot, bw);
  const x0 = (OUT.w - width) / 2;
  ctx.textBaseline = "alphabetic";
  const base = cy + size * 0.36;

  // Soft wash, lighter than the block look: the glow does most of the separation.
  const wash = ctx.createLinearGradient(0, 0, 0, OUT.h);
  wash.addColorStop(0, `rgba(0,0,0,${0.3 * fade})`);
  wash.addColorStop(clamp((cy + 300) / OUT.h), `rgba(0,0,0,${0.22 * fade})`);
  wash.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, OUT.w, OUT.h);

  // Lead-in words, left-aligned with the key word, each appearing as it is said.
  ctx.font = `${leadSize}px InterLight`;
  const space = ctx.measureText(" ").width;
  let lx = x0 + size * 0.04;
  const ly = base - size * 0.86;
  for (const w of shot.lead) {
    const a = clamp((t - w.at) / 0.12);
    if (a > 0) {
      ctx.globalAlpha = a * fade * 0.95;
      ctx.fillStyle = "#fff";
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = 10;
      ctx.fillText(w.text, lx + (1 - a) * 18, ly);
    }
    lx += ctx.measureText(w.text).width + space;
  }

  // The key word.
  const age = t - shot.key;
  if (age >= 0) {
    const e = easeOut(clamp(age / 0.3));
    const dx = (1 - e) * 160;
    ctx.font = `${size}px ${fontAlias(bw.font) ?? "InterExtraBold"}`;
    const g = ctx.createLinearGradient(0, base - size * 0.75, 0, base);
    g.addColorStop(0, "#FFFFFF");
    g.addColorStop(1, bw.color);
    // Motion trail while it slides in.
    if (e < 1) {
      ctx.shadowColor = "transparent";
      for (let k = 5; k >= 1; k--) {
        ctx.globalAlpha = (1 - e) * 0.22 * (1 - k / 6) * fade;
        ctx.fillStyle = "#EAF2FF";
        ctx.fillText(shot.text, x0 + dx + k * 34 * (1 - e), base);
      }
    }
    ctx.globalAlpha = clamp(e * 1.4) * fade;
    ctx.shadowColor = "rgba(175,210,255,0.85)";
    ctx.shadowBlur = 16 + 44 * (1 - clamp(age / 0.7));
    ctx.fillStyle = g;
    ctx.fillText(shot.text, x0 + dx, base);
  }
  ctx.restore();
}

/** Camera: a slow push through the whole clip and a punch-in each time a big word lands. */
export function camera(shots: BigWordShot[], duration: number, punch = 0.055) {
  return (t: number) => {
    let s = 1 + 0.035 * clamp(t / Math.max(1, duration));
    const last = [...shots].reverse().find((sh) => t >= sh.key);
    if (last) {
      const x = t - last.key;
      const env = x < 0.2 ? easeOut(x / 0.2) : Math.max(0, 1 - (x - 0.2) / 1.4);
      s += punch * env;
    }
    return s;
  };
}

/** Full-frame blur between sections: peaks just before a shot that follows another closely. */
export function blurTransitions(shots: BigWordShot[]) {
  const at: number[] = [];
  for (let k = 1; k < shots.length; k++) if (shots[k].start - shots[k - 1].end < 0.5) at.push(shots[k].start - 0.06);
  return (t: number) => {
    for (const c of at) {
      const x = Math.abs(t - c) / 0.17;
      if (x < 1) return 16 * (1 - x) * (1 - x);
    }
    return 0;
  };
}

function shade(hex: string, amt: number) {
  const n = Number.parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.round(Math.max(0, Math.min(255, c + c * amt)));
  const r = f((n >> 16) & 255);
  const g = f((n >> 8) & 255);
  const b = f(n & 255);
  return `rgb(${r},${g},${b})`;
}
