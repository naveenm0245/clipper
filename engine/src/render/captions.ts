import { GlobalFonts, type SKRSContext2D } from "@napi-rs/canvas";
import { join } from "node:path";
import { ASSETS_DIR, OUT } from "../config.ts";
import type { CaptionStyle, Captions, OutWord } from "../project.ts";
import { fontAlias } from "../fonts.ts";
import { STOP } from "./bigwords.ts";
import { drawPro, isPro } from "./captions-pro.ts";

let fontsReady = false;
export function registerFonts() {
  if (fontsReady) return;
  const dir = join(ASSETS_DIR, "fonts");
  GlobalFonts.registerFromPath(join(dir, "Anton-Regular.ttf"), "Anton");
  GlobalFonts.registerFromPath(join(dir, "Poppins-SemiBold.ttf"), "PoppinsSemiBold");
  GlobalFonts.registerFromPath(join(dir, "Poppins-Bold.ttf"), "PoppinsBold");
  GlobalFonts.registerFromPath(join(dir, "Poppins-ExtraBold.ttf"), "PoppinsExtraBold");
  GlobalFonts.registerFromPath(join(dir, "Poppins-Black.ttf"), "PoppinsBlack");
  GlobalFonts.registerFromPath(join(dir, "InstrumentSerif-Italic.ttf"), "InstrumentSerifItalic");
  GlobalFonts.registerFromPath(join(dir, "InstrumentSerif-Regular.ttf"), "InstrumentSerif");
  GlobalFonts.registerFromPath(join(dir, "BarlowCondensed-SemiBold.ttf"), "BarlowCondensedSemiBold");
  GlobalFonts.registerFromPath(join(dir, "BarlowCondensed-Bold.ttf"), "BarlowCondensedBold");
  for (const w of ["Light", "Regular", "Medium", "Bold", "ExtraBold"]) {
    GlobalFonts.registerFromPath(join(dir, `Inter-${w}.ttf`), `Inter${w}`);
  }
  fontsReady = true;
}

export const CAPTION_DEFAULTS: Record<CaptionStyle, Omit<Captions, "style">> = {
  bold: { accent: "#FFE14D", position: 0.7, uppercase: true, wordsPerLine: 3 },
  clean: { accent: "#FFD84D", position: 0.74, uppercase: false, wordsPerLine: 5 },
  karaoke: { accent: "#4DE3FF", position: 0.72, uppercase: false, wordsPerLine: 6 },
  minimal: { accent: "#FFFFFF", position: 0.8, uppercase: false, wordsPerLine: 4 },
  serif: { accent: "#E2B04A", position: 0.74, uppercase: false, wordsPerLine: 4 },
  pill: { accent: "#F2C14E", position: 0.84, uppercase: true, wordsPerLine: 3 },
  build: { accent: "#FFFFFF", position: 0.78, uppercase: false, wordsPerLine: 4 },
  block: { accent: "#2F6BFF", position: 0.7, uppercase: false, wordsPerLine: 2 },
  stack: { accent: "#E2B04A", position: 0.74, uppercase: true, wordsPerLine: 5 },
  tag: { accent: "#FFFFFF", position: 0.7, uppercase: false, wordsPerLine: 3 },
  page: { accent: "#E0684B", position: 0.4, uppercase: false, wordsPerLine: 12 },
};

const STYLE = {
  bold: { font: "Anton", size: 112, maxWidth: 900, maxChars: 16, line: 1.02 },
  clean: { font: "PoppinsSemiBold", size: 58, maxWidth: 860, maxChars: 28, line: 1.5 },
  karaoke: { font: "PoppinsExtraBold", size: 66, maxWidth: 900, maxChars: 30, line: 1.25 },
  minimal: { font: "InterMedium", size: 46, maxWidth: 820, maxChars: 26, line: 1.3 },
  serif: { font: "InterBold", size: 48, maxWidth: 880, maxChars: 24, line: 1.3 },
  pill: { font: "BarlowCondensedSemiBold", size: 74, maxWidth: 860, maxChars: 24, line: 1.5 },
  build: { font: "PoppinsSemiBold", size: 60, maxWidth: 880, maxChars: 24, line: 1.3 },
  block: { font: "InterBold", size: 76, maxWidth: 900, maxChars: 16, line: 1.4 },
  stack: { font: "InterBold", size: 38, maxWidth: 900, maxChars: 30, line: 1.2 },
  tag: { font: "InterMedium", size: 32, maxWidth: 900, maxChars: 30, line: 1.2 },
  page: { font: "InterBold", size: 64, maxWidth: 900, maxChars: 60, line: 1.1 },
} as const;

export type Chunk = { words: OutWord[]; start: number; end: number; key?: number };

/** Groups words into what is on screen at once. */
export function chunkCaptions(words: OutWord[], c: Captions): Chunk[] {
  const st = STYLE[c.style];
  const chosen = new Set(c.keywords ?? []);
  const isKey = (w: OutWord) => {
    if (c.keywords) return chosen.has(w.i);
    const bare = w.text.toLowerCase().replace(/[^a-z0-9']/g, "");
    return bare.length >= 5 && !STOP.has(bare);
  };
  const stack = c.style === "stack" || c.style === "tag";
  const groups: OutWord[][] = [];
  let cur: OutWord[] = [];
  let chars = 0;
  for (const w of words) {
    const prev = cur[cur.length - 1];
    const breakHere =
      cur.length > 0 &&
      // stack: a line may end on its key word once it has a short run-up.
      ((stack && cur.length >= 3 && isKey(prev)) ||
        cur.length >= c.wordsPerLine + (stack ? 2 : 0) ||
        chars + w.text.length > st.maxChars ||
        w.os - prev.oe > 0.35 ||
        /[.?!]$/.test(prev.text) ||
        (/,$/.test(prev.text) && cur.length >= 2));
    if (breakHere) {
      groups.push(cur);
      cur = [];
      chars = 0;
    }
    cur.push(w);
    chars += w.text.length + 1;
  }
  if (cur.length) groups.push(cur);
  return groups.map((g, k) => {
    const next = groups[k + 1];
    const last = g[g.length - 1];
    const end = next ? Math.min(next[0].os, last.oe + 0.7) : last.oe + 0.7;
    // One accent word per line: the one the model chose, or the strongest content word.
    let key: number | undefined;
    if (isPro(c.style)) {
      if (c.keywords) key = g.find((w) => chosen.has(w.i))?.i;
      else {
        const cands = g.filter(isKey);
        // stack sets everything from the key word on in gold, so it takes the last strong word.
        if (cands.length)
          key = stack ? cands[cands.length - 1].i : cands.reduce((a, b) => (b.text.length > a.text.length ? b : a)).i;
      }
    }
    return { words: g, start: g[0].os, end, key };
  });
}

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const easeOutBack = (x: number) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

type Placed = { w: OutWord; text: string; x: number; y: number; width: number };

function layout(ctx: SKRSContext2D, chunk: Chunk, c: Captions): { items: Placed[]; height: number } {
  const st = STYLE[c.style];
  ctx.font = `${st.size}px ${fontAlias(c.font) ?? st.font}`;
  const space = ctx.measureText(" ").width;
  const measured = chunk.words.map((w) => {
    // Bold captions drop commas and full stops, like most reels; questions and shouts stay.
    const raw = c.style === "bold" ? w.text.replace(/[.,;:]+$/, "") : w.text;
    const text = c.uppercase ? raw.toUpperCase() : raw;
    return { w, text, width: ctx.measureText(text).width };
  });
  // Balanced lines: aim for equal widths instead of filling the first line and orphaning a word.
  const total = measured.reduce((a, m) => a + m.width, 0) + space * (measured.length - 1);
  const nLines = Math.max(1, Math.ceil(total / st.maxWidth));
  const target = Math.min(st.maxWidth, total / nLines + space);
  const lines: { items: Omit<Placed, "x" | "y">[]; width: number }[] = [{ items: [], width: 0 }];
  for (const { w, text, width } of measured) {
    let line = lines[lines.length - 1];
    const add = (line.items.length ? space : 0) + width;
    if (line.items.length && line.width + add > (lines.length < nLines ? target : st.maxWidth)) {
      line = { items: [], width: 0 };
      lines.push(line);
    }
    line.width += (line.items.length ? space : 0) + width;
    line.items.push({ w, text, width });
  }
  const lh = st.size * st.line;
  const items: Placed[] = [];
  lines.forEach((line, li) => {
    let x = -line.width / 2;
    for (const it of line.items) {
      items.push({ ...it, x, y: (li - (lines.length - 1) / 2) * lh });
      x += it.width + space;
    }
  });
  return { items, height: lines.length * lh };
}

/** The word being spoken at time t (stays lit through short gaps). */
function isActive(chunk: Chunk, k: number, t: number) {
  const w = chunk.words[k];
  const next = chunk.words[k + 1];
  return t >= w.os && t < (next ? next.os : chunk.end);
}

export function drawCaptions(ctx: SKRSContext2D, chunks: Chunk[], t: number, c: Captions) {
  const chunk = chunks.find((ch) => t >= ch.start && t < ch.end);
  if (!chunk) return;
  if (isPro(c.style)) return drawPro(ctx, chunk, t, c);
  const st = STYLE[c.style];
  const { items } = layout(ctx, chunk, c);
  const age = t - chunk.start;
  const cx = OUT.w / 2;
  const cy = OUT.h * c.position;
  ctx.save();
  ctx.textBaseline = "middle";
  ctx.font = `${st.size}px ${fontAlias(c.font) ?? st.font}`;
  ctx.lineJoin = "round";

  if (c.style === "bold") {
    const s = 0.78 + 0.22 * easeOutBack(clamp(age / 0.16));
    ctx.globalAlpha = clamp(age / 0.05);
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    items.forEach((it, k) => {
      const active = isActive(chunk, chunk.words.indexOf(it.w), t);
      ctx.save();
      const mx = it.x + it.width / 2;
      ctx.translate(mx, it.y);
      if (active) ctx.scale(1.08, 1.08);
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = 26;
      ctx.shadowOffsetY = 8;
      ctx.lineWidth = 16;
      ctx.strokeStyle = "#000";
      ctx.strokeText(it.text, -it.width / 2, 0);
      ctx.shadowColor = "transparent";
      ctx.fillStyle = active ? c.accent : "#fff";
      ctx.fillText(it.text, -it.width / 2, 0);
      ctx.restore();
      void k;
    });
  } else if (c.style === "clean") {
    const e = easeOut(clamp(age / 0.14));
    ctx.globalAlpha = e;
    ctx.translate(cx, cy + (1 - e) * 14);
    // One rounded plate behind each line.
    const byLine = new Map<number, Placed[]>();
    for (const it of items) byLine.set(it.y, [...(byLine.get(it.y) ?? []), it]);
    for (const [y, row] of byLine) {
      const x0 = row[0].x - 28;
      const x1 = row[row.length - 1].x + row[row.length - 1].width + 28;
      const h = st.size * 1.35;
      ctx.fillStyle = "rgba(10,10,12,0.74)";
      ctx.beginPath();
      ctx.roundRect(x0, y - h / 2, x1 - x0, h, 22);
      ctx.fill();
    }
    items.forEach((it) => {
      const active = isActive(chunk, chunk.words.indexOf(it.w), t);
      ctx.fillStyle = active ? c.accent : "#fff";
      ctx.fillText(it.text, it.x, it.y + 2);
    });
  } else if (c.style === "minimal") {
    // Small and quiet: sits under bigger graphics without competing with them.
    const e = easeOut(clamp(age / 0.16));
    ctx.translate(cx, cy + (1 - e) * 10);
    ctx.shadowColor = "rgba(0,0,0,0.6)";
    ctx.shadowBlur = 14;
    items.forEach((it) => {
      const spoken = t >= it.w.os;
      ctx.globalAlpha = e * (spoken ? 1 : 0.55);
      ctx.fillStyle = c.accent;
      ctx.fillText(it.text, it.x, it.y);
    });
  } else {
    ctx.globalAlpha = clamp(age / 0.08);
    ctx.translate(cx, cy);
    items.forEach((it) => {
      const k = chunk.words.indexOf(it.w);
      const active = isActive(chunk, k, t);
      const spoken = t >= it.w.os;
      ctx.shadowColor = "rgba(0,0,0,0.5)";
      ctx.shadowBlur = 18;
      ctx.lineWidth = 10;
      ctx.strokeStyle = spoken ? "rgba(0,0,0,0.9)" : "rgba(0,0,0,0.35)";
      ctx.strokeText(it.text, it.x, it.y);
      ctx.shadowColor = "transparent";
      ctx.fillStyle = active ? c.accent : spoken ? "#fff" : "rgba(255,255,255,0.62)";
      ctx.fillText(it.text, it.x, it.y);
    });
  }
  ctx.restore();
}
