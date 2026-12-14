import type { SKRSContext2D } from "@napi-rs/canvas";
import { OUT } from "../config.ts";
import { fontAlias } from "../fonts.ts";
import type { Captions, OutWord } from "../project.ts";

/**
 * Designed caption styles: mixed type (a clean sans line with one accent word), soft shadows
 * instead of outlines, and words that appear as they are said.
 *  serif: sans line, the keyword in a large gold italic serif.
 *  pill:  small condensed uppercase in a dark rounded pill, the keyword in gold.
 *  build: sentence case, words fade and sharpen in one by one, no plate.
 *  block: white words that pop in, the keyword in serif italic on an accent block that wipes in.
 *  stack: a small tracked uppercase line, the key phrase below it in a big gold italic serif.
 */
export type ProChunk = { words: OutWord[]; start: number; end: number; key?: number };

type Spec = { base: number; baseFont: string; key: number; keyFont: string; upper: boolean; line: number; maxWidth: number };

const SPECS: Record<"serif" | "pill" | "build" | "stack" | "block" | "tag", Spec> = {
  serif: { base: 48, baseFont: "InterBold", key: 84, keyFont: "InstrumentSerifItalic", upper: false, line: 1.25, maxWidth: 880 },
  pill: { base: 74, baseFont: "BarlowCondensedSemiBold", key: 74, keyFont: "BarlowCondensedBold", upper: true, line: 1.5, maxWidth: 860 },
  build: { base: 60, baseFont: "PoppinsSemiBold", key: 60, keyFont: "PoppinsSemiBold", upper: false, line: 1.3, maxWidth: 880 },
  block: { base: 76, baseFont: "InterBold", key: 88, keyFont: "InstrumentSerifItalic", upper: false, line: 1.4, maxWidth: 900 },
  stack: { base: 38, baseFont: "InterBold", key: 124, keyFont: "InstrumentSerifItalic", upper: true, line: 1.2, maxWidth: 900 },
  tag: { base: 32, baseFont: "InterMedium", key: 76, keyFont: "InstrumentSerifItalic", upper: false, line: 1.2, maxWidth: 900 },
};

export const isPro = (s: string): s is "serif" | "pill" | "build" | "stack" | "block" | "tag" => s in SPECS;

/** Default colour of the word being said in the designed styles. */
export const HIGHLIGHT = "#FFD60A";

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

type Placed = { w: OutWord; text: string; font: string; size: number; width: number; key: boolean; x: number; line: number };

function layout(ctx: SKRSContext2D, chunk: ProChunk, sp: Spec) {
  ctx.font = `${sp.base}px ${sp.baseFont}`;
  const space = ctx.measureText(" ").width;
  const words = chunk.words.map((w) => {
    const key = w.i === chunk.key;
    let text = w.text;
    if (key) text = text.replace(/[.,;:!?]+$/, "");
    if (sp.upper) text = text.toUpperCase();
    const font = key ? sp.keyFont : sp.baseFont;
    const size = key ? sp.key : sp.base;
    ctx.font = `${size}px ${font}`;
    return { w, text, font, size, key, width: ctx.measureText(text).width };
  });
  const total = words.reduce((a, m) => a + m.width, 0) + space * (words.length - 1);
  const nLines = Math.max(1, Math.ceil(total / sp.maxWidth));
  const target = total / nLines + space;
  const lines: { items: typeof words; width: number }[] = [{ items: [], width: 0 }];
  for (const m of words) {
    let line = lines[lines.length - 1];
    const add = (line.items.length ? space : 0) + m.width;
    if (line.items.length && line.width + add > (lines.length < nLines ? target : sp.maxWidth)) {
      line = { items: [], width: 0 };
      lines.push(line);
    }
    line.width += (line.items.length ? space : 0) + m.width;
    line.items.push(m);
  }
  const placed: Placed[] = [];
  const widths: number[] = [];
  lines.forEach((line, li) => {
    let x = -line.width / 2;
    widths.push(line.width);
    for (const m of line.items) {
      placed.push({ ...m, x, line: li });
      x += m.width + space;
    }
  });
  return { placed, widths, lineH: sp.base * sp.line + (words.some((w) => w.key) ? (sp.key - sp.base) * 0.6 : 0) };
}

/** Mix a #RRGGBB colour toward white (amt > 0) or black (amt < 0). */
function mix(hex: string, amt: number) {
  const n = parseInt(hex.replace("#", "").slice(0, 6), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) =>
    Math.round(amt > 0 ? v + (255 - v) * amt : v * (1 + amt)),
  );
  return `rgb(${ch.join(",")})`;
}

/** Metallic vertical gradient built from the accent: light top, accent middle, deep bottom. */
function goldGradient(ctx: SKRSContext2D, y: number, size: number, accent: string) {
  const g = ctx.createLinearGradient(0, y - size * 0.8, 0, y + size * 0.1);
  g.addColorStop(0, mix(accent, 0.75));
  g.addColorStop(0.55, accent);
  g.addColorStop(1, mix(accent, -0.3));
  return g;
}

/** Id of the word being said right now (it holds until the next word starts), or -1. */
function activeWord(chunk: ProChunk, t: number) {
  const ws = chunk.words;
  for (let k = ws.length - 1; k >= 0; k--) {
    if (t < ws[k].os - 0.02) continue;
    const until = k + 1 < ws.length ? ws[k + 1].os - 0.02 : ws[k].oe + 0.25;
    return t < until ? ws[k].i : -1;
  }
  return -1;
}

export function drawPro(ctx: SKRSContext2D, chunk: ProChunk, t: number, c: Captions) {
  if (!isPro(c.style)) return;
  const sp = {
    ...SPECS[c.style],
    baseFont: fontAlias(c.font) ?? SPECS[c.style].baseFont,
    keyFont: fontAlias(c.accentFont) ?? SPECS[c.style].keyFont,
  };
  const { placed, widths, lineH } = layout(ctx, chunk, sp);
  const fadeOut = clamp((chunk.end - t) / 0.14);
  const age = t - chunk.start;
  const hl = c.highlight === undefined ? (c.style === "block" ? null : HIGHLIGHT) : c.highlight;
  const now = hl ? activeWord(chunk, t) : -1;
  const n = widths.length;
  const baseY = (li: number) => (li - (n - 1) / 2) * lineH;
  ctx.save();
  ctx.translate(OUT.w / 2, OUT.h * c.position);
  ctx.textBaseline = "alphabetic";

  if (c.style === "tag") {
    drawTag(ctx, chunk, t, c, sp, fadeOut);
    ctx.restore();
    return;
  }
  if (c.style === "stack") {
    drawStack(ctx, chunk, t, c, sp, fadeOut, now, hl);
    ctx.restore();
    return;
  }

  if (c.style === "pill") {
    // Pill pops in with the chunk and holds the whole line, so it never changes width.
    const s = 0.94 + 0.06 * easeOut(clamp(age / 0.14));
    ctx.scale(s, s);
    ctx.globalAlpha = clamp(age / 0.08) * fadeOut;
    widths.forEach((w, li) => {
      const h = sp.base * 1.42;
      const y = baseY(li) - sp.base * 0.36;
      ctx.fillStyle = "rgba(14,14,16,0.76)";
      ctx.beginPath();
      ctx.roundRect(-w / 2 - 30, y - h / 2, w + 60, h, h / 2);
      ctx.fill();
    });
    for (const p of placed) {
      const spoken = t >= p.w.os - 0.02;
      ctx.font = `${p.size}px ${p.font}`;
      ctx.fillStyle = p.w.i === now ? hl! : spoken ? (p.key ? c.accent : "#fff") : "rgba(255,255,255,0.42)";
      ctx.fillText(p.text, p.x, baseY(p.line));
    }
    ctx.restore();
    return;
  }

  const isBlock = c.style === "block";
  if (isBlock) {
    // A dark rounded plate behind the words said so far, growing as each one pops in.
    for (let li = 0; li < n; li++) {
      const shown = placed.filter((p) => p.line === li && t >= p.w.os - 0.06);
      if (!shown.length) continue;
      const x0 = shown[0].x;
      const last = shown[shown.length - 1];
      const x1 = last.x + last.width;
      const h = sp.base * 1.34;
      const y = baseY(li) - sp.base * 0.36;
      ctx.globalAlpha = fadeOut;
      ctx.fillStyle = "rgba(12,12,16,0.8)";
      ctx.beginPath();
      ctx.roundRect(x0 - 24, y - h / 2, x1 - x0 + 48, h, 18);
      ctx.fill();
    }
  }
  // serif, build and block: each word appears as it is said.
  for (const p of placed) {
    const r = easeOut(clamp((t - p.w.os + 0.04) / (isBlock ? 0.1 : 0.18)));
    if (r <= 0.01) continue;
    const y = baseY(p.line) + (isBlock ? 0 : (1 - r) * 16);
    ctx.globalAlpha = r * fadeOut;
    ctx.font = `${p.size}px ${p.font}`;
    const blur = isBlock ? 0 : (1 - r) * 7;
    ctx.filter = blur > 0.4 ? `blur(${blur.toFixed(1)}px)` : "none";
    if (p.key && c.style === "block") {
      // Accent block wipes in left to right, glowing; the word sits on it in white.
      const wipe = easeOut(clamp((t - p.w.os + 0.06) / 0.2));
      const padX = 16;
      const top = y - p.size * 0.82;
      const h = p.size * 1.08;
      ctx.filter = "none";
      ctx.globalAlpha = fadeOut;
      ctx.save();
      ctx.beginPath();
      ctx.rect(p.x - padX, top - 10, (p.width + padX * 2) * wipe, h + 20);
      ctx.clip();
      ctx.shadowColor = c.accent;
      ctx.shadowBlur = 30;
      ctx.fillStyle = c.accent;
      ctx.beginPath();
      ctx.roundRect(p.x - padX, top, p.width + padX * 2, h, 12);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#fff";
      ctx.fillText(p.text, p.x, baseY(p.line));
      ctx.restore();
      continue;
    } else if (p.key && c.style === "serif") {
      // A dark pass keeps it readable on bright footage, then the coloured glow.
      ctx.shadowColor = "rgba(0,0,0,0.7)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 3;
      ctx.fillStyle = goldGradient(ctx, y, p.size, c.accent);
      ctx.fillText(p.text, p.x, y);
      ctx.shadowOffsetY = 0;
      ctx.shadowColor = mix(c.accent, 0.2).replace("rgb", "rgba").replace(")", ",0.35)");
      ctx.shadowBlur = 22;
    } else {
      ctx.shadowColor = "rgba(0,0,0,0.75)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 3;
      ctx.fillStyle =
        p.w.i === now ? hl! : p.key && c.accent.toUpperCase() !== "#FFFFFF" ? c.accent : "#fff";
    }
    ctx.fillText(p.text, p.x, y);
    ctx.shadowOffsetY = 0;
  }
  ctx.filter = "none";
  ctx.restore();
}

/** Top line: the words before the key word, small, tracked, uppercase. Below: the key word and
 *  what follows it, in a big gold italic serif. Without a key word, the whole chunk is the top line. */
/** tag: the run-up words in a small dark pill, the key phrase under it: sans words, the key word in big serif. */
function drawTag(ctx: SKRSContext2D, chunk: ProChunk, t: number, c: Captions, sp: Spec, fadeOut: number) {
  // Without a chosen key word the last word takes it, so every line has a pill and a key phrase.
  const strong = (w: { text: string }) => w.text.replace(/[^A-Za-z0-9']/g, "").length >= 4;
  let k = chunk.key === undefined ? -1 : chunk.words.findIndex((w) => w.i === chunk.key);
  if (k < 0) {
    k = chunk.words.length - 1;
    while (k > 0 && !strong(chunk.words[k])) k--;
  }
  const keyI = chunk.words[k].i;
  // The key phrase is the word before the key word, the key word, and anything after it.
  const cut = Math.max(0, k - (k >= 2 ? 1 : 0));
  const top = chunk.words.slice(0, cut);
  const low = chunk.words.slice(cut);
  const strip = (s: string) => s.replace(/[.,;:!?]+$/, "");
  const age = t - chunk.start;
  const sans = Math.round(sp.key * 0.8);
  const lowY = top.length ? sp.key * 0.62 : 0;

  // Pill.
  if (top.length) {
    const txt = top.map((w) => strip(w.text)).join(" ");
    ctx.font = `${sp.base}px ${sp.baseFont}`;
    const tw = ctx.measureText(txt).width;
    const pw = tw + 44;
    const ph = sp.base * 1.7;
    const s = 0.92 + 0.08 * easeOut(clamp(age / 0.16));
    ctx.save();
    ctx.globalAlpha = clamp(age / 0.1) * fadeOut;
    ctx.scale(s, s);
    ctx.fillStyle = "rgba(38,38,40,0.9)";
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-pw / 2, -ph / 2 - sp.key * 0.25, pw, ph, ph / 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.textBaseline = "middle";
    ctx.fillText(txt, -tw / 2, -sp.key * 0.25 + 1);
    ctx.textBaseline = "alphabetic";
    ctx.restore();
  }
  if (!low.length) return;
  // Key phrase: each word fades and rises in as it is said.
  const parts = low.map((w) => {
    const isKey = w.i === keyI;
    const font = isKey ? `${sp.key}px ${sp.keyFont}` : `${sans}px InterMedium`;
    ctx.font = font;
    const s = strip(w.text);
    return { w, s, font, width: ctx.measureText(s).width, isKey };
  });
  const space = sans * 0.26;
  let total = parts.reduce((a, p) => a + p.width, 0) + space * (parts.length - 1);
  const scale = total > sp.maxWidth ? sp.maxWidth / total : 1;
  total *= scale;
  let x = -total / 2;
  ctx.save();
  ctx.translate(0, lowY + sp.key * 0.4);
  ctx.scale(scale, scale);
  x /= scale;
  ctx.shadowColor = "rgba(0,0,0,0.75)";
  ctx.shadowBlur = 22;
  for (const p of parts) {
    const r = easeOut(clamp((t - p.w.os + 0.04) / 0.22));
    if (r > 0.01) {
      ctx.globalAlpha = r * fadeOut;
      ctx.font = p.font;
      ctx.fillStyle = p.isKey && c.accent.toUpperCase() !== "#FFFFFF" ? c.accent : "#fff";
      ctx.fillText(p.s, x, (1 - r) * 16);
    }
    x += p.width + space;
  }
  ctx.restore();
}

function drawStack(
  ctx: SKRSContext2D,
  chunk: ProChunk,
  t: number,
  c: Captions,
  sp: Spec,
  fadeOut: number,
  now: number,
  hl: string | null,
) {
  const k = chunk.key === undefined ? -1 : chunk.words.findIndex((w) => w.i === chunk.key);
  const top = k < 0 ? chunk.words : chunk.words.slice(0, k);
  const low = k < 0 ? [] : chunk.words.slice(k);
  const strip = (s: string) => s.replace(/[.,;:!?]+$/, "");

  // Shrink the key phrase until it fits.
  let keySize = sp.key;
  const lowText = low.map((w) => strip(w.text)).join(" ");
  ctx.font = `${keySize}px ${sp.keyFont}`;
  const lw = ctx.measureText(lowText).width;
  if (lw > sp.maxWidth) keySize = Math.floor((keySize * sp.maxWidth) / lw);

  const topY = low.length ? -keySize * 0.78 : 0;
  // Top line, word by word.
  ctx.font = `${sp.base}px ${sp.baseFont}`;
  (ctx as unknown as { letterSpacing: string }).letterSpacing = `${(sp.base * 0.08).toFixed(1)}px`;
  const topWords = top.map((w) => ({ w, s: strip(w.text).toUpperCase() }));
  const space = sp.base * 0.42;
  const widths = topWords.map((m) => ctx.measureText(m.s).width);
  let x = -(widths.reduce((a, b) => a + b, 0) + space * Math.max(0, widths.length - 1)) / 2;
  ctx.shadowColor = "rgba(0,0,0,0.8)";
  ctx.shadowBlur = 16;
  topWords.forEach((m, i) => {
    const r = easeOut(clamp((t - m.w.os + 0.04) / 0.16));
    if (r > 0.01) {
      ctx.globalAlpha = r * fadeOut;
      ctx.fillStyle = m.w.i === now && hl ? hl : "#fff";
      ctx.fillText(m.s, x, topY + (1 - r) * 10);
    }
    x += widths[i] + space;
  });
  (ctx as unknown as { letterSpacing: string }).letterSpacing = "0px";
  if (!low.length) return;

  // Key phrase rises in and sharpens as its first word is said.
  const r = easeOut(clamp((t - low[0].os + 0.04) / 0.26));
  if (r <= 0.01) return;
  ctx.font = `${keySize}px ${sp.keyFont}`;
  const y = keySize * 0.16 + (1 - r) * 26;
  const w = ctx.measureText(lowText).width;
  ctx.globalAlpha = r * fadeOut;
  ctx.filter = r < 0.95 ? `blur(${((1 - r) * 10).toFixed(1)}px)` : "none";
  ctx.fillStyle = goldGradient(ctx, y, keySize, c.accent);
  ctx.shadowColor = "rgba(0,0,0,0.7)";
  ctx.shadowBlur = 20;
  ctx.fillText(lowText, -w / 2, y);
  ctx.shadowColor = mix(c.accent, 0.2).replace("rgb", "rgba").replace(")", ",0.4)");
  ctx.shadowBlur = 30;
  ctx.fillText(lowText, -w / 2, y);
  ctx.filter = "none";
}
