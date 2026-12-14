import { createCanvas, type SKRSContext2D } from "@napi-rs/canvas";
import { OUT } from "../config.ts";
import type { Captions, OutWord } from "../project.ts";

/**
 * The explainer page: the frame becomes a cream editorial page. Each sentence is set big in
 * black as it is said; key words get a yellow marker, a coral serif italic, or a hand-drawn
 * circle, in turn. The speaker shrinks to a tilted photo card beside the text.
 */

const W = OUT.w;
const H = OUT.h;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const easeOutBack = (x: number) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;

const PAPER = "#F6F0E5";
const INK = "#141414";
const MARKER = "rgba(246,206,70,0.9)";

export type PageBlock = { words: OutWord[]; start: number; end: number; variant: number };

/** Sentences of up to 14 words; each block holds until the next starts. */
export function pageBlocks(words: OutWord[]): PageBlock[] {
  const groups: OutWord[][] = [];
  let cur: OutWord[] = [];
  for (const w of words) {
    cur.push(w);
    const ends = /[.!?]$/.test(w.text) || (/[,;:]$/.test(w.text) && cur.length >= 8);
    if (ends || cur.length >= 14) {
      groups.push(cur);
      cur = [];
    }
  }
  if (cur.length) groups.push(cur);
  return groups.map((g, k) => ({
    words: g,
    start: g[0].os - 0.15,
    end: k + 1 < groups.length ? groups[k + 1][0].os - 0.15 : g[g.length - 1].oe + 1,
    variant: k % 3,
  }));
}

const snap = createCanvas(W, H);
const sctx = snap.getContext("2d");

const strip = (s: string) => s.replace(/^[-–—]+$/, "");

type Placed = { w: OutWord; s: string; x: number; y: number; width: number; size: number; kind: "plain" | "marker" | "serif" | "circle" | "kicker" };

/** How each key word is marked: short words (AI) get circled, the rest alternate serif and marker;
 *  a key word right after another takes the same mark (so "Tony Stark" reads as one). */
function keyKinds(keys: number[], words: Map<number, string>) {
  const kinds = new Map<number, Placed["kind"]>();
  let n = 0;
  for (const i of keys) {
    const bare = (words.get(i) ?? "").replace(/[^A-Za-z0-9]/g, "");
    const prev = kinds.get(i - 1);
    if (prev) kinds.set(i, prev);
    else if (bare.length <= 3) kinds.set(i, "circle");
    else kinds.set(i, n++ % 3 === 2 ? "marker" : "serif");
  }
  return kinds;
}

function layoutBlock(ctx: SKRSContext2D, b: PageBlock, kinds: Map<number, Placed["kind"]>, left: number, width: number, top: number): Placed[] {
  const n = b.words.length;
  // Long sentences whose key word comes late: the run-up goes in a small grey kicker line.
  const firstKey = b.words.findIndex((w) => kinds.has(w.i));
  const kick = n >= 11 && firstKey - 3 >= 3 ? firstKey - 3 : 0;
  const m = n - kick;
  const size = b.variant === 2 ? (m <= 5 ? 128 : m <= 9 ? 104 : 84) : m <= 4 ? 122 : m <= 7 ? 100 : 82;
  const out: Placed[] = [];
  let x = left;
  let y = top;
  const ksize = Math.round(size * 0.46);
  ctx.font = `${ksize}px InterMedium`;
  const kspace = ksize * 0.28;
  for (let i = 0; i < kick; i++) {
    const w = b.words[i];
    const s = strip(w.text);
    const wd = ctx.measureText(s).width;
    if (x > left && x + wd > left + width) {
      x = left;
      y += ksize * 1.3;
    }
    out.push({ w, s, x, y, width: wd, size: ksize, kind: "kicker" });
    x += wd + kspace;
  }
  if (kick) y += ksize * 0.6 + size * 1.05;
  else y += size * 0.85;
  x = left;
  const space = size * 0.24;
  for (let i = kick; i < n; i++) {
    const w = b.words[i];
    const s = strip(w.text);
    if (!s) continue;
    const kind: Placed["kind"] = kinds.get(w.i) ?? "plain";
    ctx.font = kind === "serif" ? `${Math.round(size * 1.08)}px InstrumentSerifItalic` : `${size}px InterBold`;
    const wd = ctx.measureText(s).width;
    if (x > left && x + wd > left + width) {
      x = left;
      y += size * 1.08;
    }
    out.push({ w, s, x, y, width: wd, size, kind });
    x += wd + space;
  }
  return out;
}

export function drawPage(ctx: SKRSContext2D, blocks: PageBlock[], t: number, c: Captions) {
  const b = blocks.find((x) => t >= x.start && t < x.end) ?? (t < (blocks[0]?.start ?? 0) ? blocks[0] : undefined);
  // Keep the shot for the card, then lay the paper over it.
  sctx.drawImage(ctx.canvas as unknown as Parameters<typeof sctx.drawImage>[0], 0, 0);
  ctx.save();
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  const v = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.3, W / 2, H * 0.45, H * 0.8);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(90,60,20,0.07)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
  if (!b) return ctx.restore();
  const accent = c.accent;
  const keys = [...(c.keywords ?? [])].sort((a, z) => a - z);
  const age = t - b.start;

  // Card: right of the text, left of it, or none.
  const cw = W * 0.38;
  const ch = cw * (4 / 3);
  const textLeft = b.variant === 1 ? W * 0.5 : W * 0.07;
  const textWidth = b.variant === 2 ? W * 0.86 : W * 0.46;
  const top = H * 0.24;
  if (b.variant !== 2) {
    const cx = b.variant === 0 ? W * 0.58 : W * 0.06;
    const cy = top + 20;
    const tilt = b.variant === 0 ? 0.05 : -0.05;
    const r = easeOutBack(clamp(age / 0.35));
    ctx.save();
    ctx.globalAlpha = clamp(age / 0.15);
    ctx.translate(cx + cw / 2, cy + ch / 2);
    ctx.rotate(tilt * r);
    ctx.scale(0.85 + 0.15 * r, 0.85 + 0.15 * r);
    ctx.shadowColor = "rgba(40,30,20,0.35)";
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 14;
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.roundRect(-cw / 2, -ch / 2, cw, ch, 26);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.beginPath();
    ctx.roundRect(-cw / 2, -ch / 2, cw, ch, 26);
    ctx.clip();
    // Source: a 3:4 window around the centre of the shot, where the face usually is.
    const sw = W * 0.66;
    const sh = sw * (4 / 3);
    ctx.drawImage(snap, W / 2 - sw / 2, H * 0.47 - sh / 2, sw, sh, -cw / 2, -ch / 2, cw, ch);
    ctx.restore();
  }

  ctx.textBaseline = "alphabetic";
  const kinds = keyKinds(keys, new Map(blocks.flatMap((x) => x.words.map((w) => [w.i, w.text] as const))));
  for (const p of layoutBlock(ctx, b, kinds, textLeft, textWidth, top)) {
    const r = easeOut(clamp((t - p.w.os + 0.06) / 0.18));
    if (r <= 0.01) continue;
    ctx.globalAlpha = r;
    const y = p.y + (1 - r) * 14;
    if (p.kind === "kicker") {
      ctx.font = `${p.size}px InterMedium`;
      ctx.fillStyle = "rgba(20,20,20,0.55)";
      ctx.fillText(p.s, p.x, y);
      continue;
    }
    if (p.kind === "marker") {
      const m = easeOut(clamp((t - p.w.os - 0.05) / 0.25));
      ctx.fillStyle = MARKER;
      ctx.fillRect(p.x - 6, y - p.size * 0.66, (p.width + 12) * m, p.size * 0.74);
    }
    ctx.font = p.kind === "serif" ? `${Math.round(p.size * 1.08)}px InstrumentSerifItalic` : `${p.size}px InterBold`;
    ctx.fillStyle = p.kind === "serif" ? accent : INK;
    ctx.fillText(p.s, p.x, y);
    if (p.kind === "circle") {
      // A loose hand-drawn ellipse that draws itself round the word.
      const m = easeOut(clamp((t - p.w.os - 0.1) / 0.45));
      if (m > 0) {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 4;
        ctx.lineCap = "round";
        ctx.beginPath();
        const cx = p.x + p.width / 2;
        const cy = y - p.size * 0.32;
        const steps = Math.ceil(60 * m * 1.1);
        for (let k = 0; k <= steps; k++) {
          const a = -2.2 + (k / 60) * Math.PI * 2.15;
          const wob = 1 + 0.04 * Math.sin(k * 0.7);
          const px = cx + Math.cos(a) * (p.width / 2 + 18) * wob;
          const py = cy + Math.sin(a) * p.size * 0.62 * wob;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}
