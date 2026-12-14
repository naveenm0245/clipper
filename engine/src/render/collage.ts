import { type Canvas, type Image, type SKRSContext2D, createCanvas, loadImage } from "@napi-rs/canvas";
import { OUT } from "../config.ts";
import { fontAlias } from "../fonts.ts";
import type { Collage, CollageScene } from "../project.ts";
import type { SfxCue } from "./sound.ts";

/**
 * Collage explainer: each line of a script becomes a scene on a paper page. One huge navy serif
 * word or number, a small paper tag above it and a line under it, over cut-out photos with sticker
 * edges, torn photo strips, clouds, and small info pieces (chips, a height comparison, an icon
 * grid, a pie card, a timeline). Hard cuts between scenes; every piece animates in.
 */

const W = OUT.w;
const H = OUT.h;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const easeOut = (x: number) => 1 - (1 - clamp(x)) ** 3;
const easeOutBack = (x: number) => {
  const u = clamp(x) - 1;
  return 1 + 2.4 * u ** 3 + 1.4 * u ** 2;
};

export const COLLAGE_FONTS = { big: "Gloock:400", text: "EB Garamond:500" } as const;

const PAPER = "#E6DED2";
const INK = "#2A2621";
const NAVY = "#2D4A80";
const TAG_PAPER = "#F5F0E7";

type Art = Image | Canvas;
export type CollageAssets = { art: Map<string, Art>; bg: Canvas; clouds: Canvas[] };

/** Scene start times on the timeline. */
export function collageStarts(c: Collage): number[] {
  const out: number[] = [];
  let t = 0;
  for (const s of c.scenes) {
    out.push(t);
    t += s.seconds;
  }
  return out;
}

export const collageLength = (c: Collage) => c.scenes.reduce((a, s) => a + s.seconds, 0);

/** Images drawn as cut-outs with a white sticker edge. */
function stickerPaths(s: CollageScene): string[] {
  return [s.hero, ...(s.row ?? []).map((r) => r.img), s.icons?.img, ...(s.extras ?? []).map((e) => e.img)].filter(
    (x): x is string => !!x,
  );
}

/** Loads every image once; cut-outs get their sticker edge baked in. */
export async function loadCollage(c: Collage): Promise<CollageAssets> {
  const art = new Map<string, Art>();
  const stickers = new Set(c.scenes.flatMap(stickerPaths));
  const all = new Set(c.scenes.flatMap((s) => [...stickerPaths(s), ...(s.strips ?? []), s.card, s.map].filter((x): x is string => !!x)));
  for (const p of all) {
    try {
      const img = await loadImage(p);
      art.set(p, stickers.has(p) ? sticker(img) : img);
    } catch {
      // A missing image just leaves its slot empty.
    }
  }
  return { art, bg: paperBackground(), clouds: [cloudSprite(1), cloudSprite(2), cloudSprite(3)] };
}

function sticker(img: Image): Canvas {
  const r = Math.max(5, Math.round(Math.max(img.width, img.height) / 110));
  const w = img.width + 2 * r;
  const h = img.height + 2 * r;
  const sil = createCanvas(w, h);
  const s = sil.getContext("2d");
  s.drawImage(img, r, r);
  s.globalCompositeOperation = "source-in";
  s.fillStyle = "#FBF8F2";
  s.fillRect(0, 0, w, h);
  const out = createCanvas(w, h);
  const o = out.getContext("2d");
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    o.drawImage(sil, Math.cos(a) * r, Math.sin(a) * r);
  }
  o.drawImage(img, r, r);
  return out;
}

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function paperBackground(): Canvas {
  const c = createCanvas(W, H);
  const x = c.getContext("2d");
  x.fillStyle = PAPER;
  x.fillRect(0, 0, W, H);
  const g = x.createRadialGradient(W * 0.5, H * 0.42, 50, W * 0.5, H * 0.5, H * 0.75);
  g.addColorStop(0, "rgba(255,252,246,0.55)");
  g.addColorStop(1, "rgba(120,100,80,0.18)");
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  // Static fibre grain: still, so it costs nothing to encode.
  const r = rng(7);
  for (let i = 0; i < 26000; i++) {
    const v = r();
    x.fillStyle = v > 0.5 ? `rgba(255,255,255,${0.05 + r() * 0.06})` : `rgba(90,70,50,${0.03 + r() * 0.05})`;
    x.fillRect(r() * W, r() * H, 1 + r() * 2, 1 + r() * 1.5);
  }
  return c;
}

function cloudSprite(seed: number): Canvas {
  const cw = 520;
  const ch = 260;
  const c = createCanvas(cw, ch);
  const x = c.getContext("2d");
  const r = rng(seed * 97);
  const puffs: [number, number, number][] = [];
  for (let i = 0; i < 9; i++) {
    const px = cw * (0.2 + 0.6 * (i / 8)) + (r() - 0.5) * 30;
    const rad = 48 + r() * 46 * (1 - Math.abs(i - 4) / 6);
    puffs.push([px, ch * 0.62 - rad * 0.55 - r() * 20, rad]);
  }
  puffs.push([cw * 0.5, ch * 0.66, 70]);
  x.shadowColor = "rgba(40,60,90,0.25)";
  x.shadowBlur = 18;
  x.shadowOffsetY = 8;
  for (const [px, py, rad] of puffs) {
    const g = x.createRadialGradient(px - rad * 0.3, py - rad * 0.4, rad * 0.1, px, py, rad);
    g.addColorStop(0, "#FFFFFF");
    g.addColorStop(0.7, "#F4F6F8");
    g.addColorStop(1, "#D9E0E8");
    x.fillStyle = g;
    x.beginPath();
    x.arc(px, py, rad, 0, Math.PI * 2);
    x.fill();
  }
  // Flat-ish base, like a paper cut-out cloud.
  x.shadowColor = "transparent";
  x.fillStyle = "#E4E9EF";
  x.beginPath();
  x.ellipse(cw * 0.5, ch * 0.72, cw * 0.32, 22, 0, 0, Math.PI * 2);
  x.fill();
  return c;
}

/** A rectangle with torn, slightly wandering edges. */
function tornPath(ctx: SKRSContext2D, x: number, y: number, w: number, h: number, seed: number, amp = 7, edges = "tblr") {
  const r = rng(seed);
  const step = 16;
  const j = (e: string) => (edges.includes(e) ? (r() - 0.5) * 2 * amp : 0);
  ctx.beginPath();
  ctx.moveTo(x, y);
  for (let px = x; px <= x + w; px += step) ctx.lineTo(px, y + j("t"));
  for (let py = y; py <= y + h; py += step) ctx.lineTo(x + w + j("r"), py);
  for (let px = x + w; px >= x; px -= step) ctx.lineTo(px, y + h + j("b"));
  for (let py = y + h; py >= y; py -= step) ctx.lineTo(x + j("l"), py);
  ctx.closePath();
}

function drawCover(ctx: SKRSContext2D, img: Art, x: number, y: number, w: number, h: number, fy = 0.5) {
  const s = Math.max(w / img.width, h / img.height);
  const sw = w / s;
  const sh = h / s;
  ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) * fy, sw, sh, x, y, w, h);
}

function shadow(ctx: SKRSContext2D, blur = 18, dy = 8, a = 0.28) {
  ctx.shadowColor = `rgba(40,30,20,${a})`;
  ctx.shadowBlur = blur;
  ctx.shadowOffsetY = dy;
}
function noShadow(ctx: SKRSContext2D) {
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
}

const fonts = () => ({
  big: fontAlias(COLLAGE_FONTS.big) ?? "serif",
  text: fontAlias(COLLAGE_FONTS.text) ?? "serif",
});

/** Paper label with a line of serif text. Returns its box. */
function tag(ctx: SKRSContext2D, text: string, x: number, y: number, align: "left" | "right" | "center", size: number, rot: number, a: number, onPaper = true, color = INK) {
  const f = fonts();
  ctx.font = `${size}px ${f.text}`;
  const tw = ctx.measureText(text).width;
  const padX = size * 0.42;
  const padY = size * 0.28;
  const bw = tw + 2 * padX;
  const bh = size * 1.05 + 2 * padY;
  const left = align === "left" ? x : align === "right" ? x - bw : x - bw / 2;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.translate(left + bw / 2, y + bh / 2);
  ctx.rotate(rot);
  if (onPaper) {
    shadow(ctx, 12, 5, 0.22);
    ctx.fillStyle = TAG_PAPER;
    ctx.fillRect(-bw / 2, -bh / 2, bw, bh);
    noShadow(ctx);
  }
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 0, size * 0.04);
  ctx.restore();
  return { x: left, y, w: bw, h: bh };
}

function chip(ctx: SKRSContext2D, text: string, cx: number, cy: number, a: number, size = 26) {
  ctx.save();
  ctx.globalAlpha *= clamp(a);
  const sc = 0.7 + 0.3 * easeOutBack(a);
  ctx.translate(cx, cy);
  ctx.scale(sc, sc);
  ctx.font = `${size}px InterBold`;
  const label = text.toUpperCase();
  const tw = ctx.measureText(label).width + label.length * size * 0.04;
  const bw = tw + size * 1.2;
  const bh = size * 1.75;
  shadow(ctx, 10, 4, 0.25);
  ctx.fillStyle = NAVY;
  ctx.beginPath();
  ctx.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2);
  ctx.fill();
  noShadow(ctx);
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.letterSpacing = `${size * 0.04}px`;
  ctx.fillText(label, 0, 1);
  ctx.letterSpacing = "0px";
  ctx.restore();
}

/** Cut-out drawn by its bottom-centre point, fit inside maxW x maxH. */
function placeArt(ctx: SKRSContext2D, img: Art, cx: number, bottom: number, maxW: number, maxH: number, a: number, rise = 0, rot = 0) {
  const s = Math.min(maxW / img.width, maxH / img.height);
  const w = img.width * s;
  const h = img.height * s;
  ctx.save();
  ctx.globalAlpha *= clamp(a * 3);
  ctx.translate(cx, bottom + rise);
  ctx.rotate(rot);
  shadow(ctx, 22, 10, 0.3);
  ctx.drawImage(img, -w / 2, -h, w, h);
  noShadow(ctx);
  ctx.restore();
  return { w, h };
}

const panels = new Map<string, Canvas>();
/** Panels are drawn once (the halftone is thousands of dots) and reused every frame. */
function panel(ctx: SKRSContext2D, kind: "sky" | "night", seed: number, bottom: number) {
  const key = `${kind}|${seed}|${bottom}`;
  let c = panels.get(key);
  if (!c) {
    c = createCanvas(W, H);
    drawPanel(c.getContext("2d"), kind, seed, bottom);
    panels.set(key, c);
  }
  ctx.drawImage(c, 0, 0);
}

function drawPanel(ctx: SKRSContext2D, kind: "sky" | "night", seed: number, bottom: number) {
  const x = W * 0.025;
  const y = H * 0.045;
  const w = W * 0.95;
  const h = bottom - y;
  ctx.save();
  tornPath(ctx, x, y, w, h, seed, 5);
  shadow(ctx, 24, 10, 0.25);
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  if (kind === "sky") {
    g.addColorStop(0, "#9EC1E4");
    g.addColorStop(0.55, "#BCD5EA");
    g.addColorStop(1, "#DCE7EF");
  } else {
    g.addColorStop(0, "#2F4567");
    g.addColorStop(0.6, "#4E6587");
    g.addColorStop(1, "#8293AA");
  }
  ctx.fillStyle = g;
  ctx.fill();
  noShadow(ctx);
  // Printed halftone texture on the sky.
  ctx.clip();
  ctx.fillStyle = kind === "sky" ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.05)";
  for (let py = y; py < y + h; py += 9) for (let px = x + ((py / 9) % 2) * 4.5; px < x + w; px += 9) ctx.fillRect(px, py, 2, 2);
  ctx.restore();
}

function strip(ctx: SKRSContext2D, img: Art, top: number, h: number, seed: number, a: number) {
  const x = W * 0.02;
  const w = W * 0.96;
  const dy = (1 - easeOut(a)) * 90;
  ctx.save();
  ctx.globalAlpha *= clamp(a * 2.5);
  ctx.translate(0, dy);
  // White torn paper fibre, then the photo inside it.
  tornPath(ctx, x - 6, top - 9, w + 12, h + 18, seed, 9, "tb");
  shadow(ctx, 18, 8, 0.3);
  ctx.fillStyle = "#F7F3EC";
  ctx.fill();
  noShadow(ctx);
  tornPath(ctx, x, top, w, h, seed + 1, 7, "tb");
  ctx.clip();
  drawCover(ctx, img, x, top - 10, w, h + 20, 0.55);
  // A touch of sepia print.
  ctx.fillStyle = "rgba(160,110,60,0.10)";
  ctx.fillRect(x, top - 10, w, h + 20);
  ctx.restore();
}

/** A photo on a paper card. fill crops it to cover maxW x maxH (a map filling the page); otherwise it fits inside. */
function card(ctx: SKRSContext2D, img: Art, cx: number, top: number, maxW: number, maxH: number, rot: number, a: number, fill = false) {
  const s = Math.min(maxW / img.width, maxH / img.height);
  const w = fill ? maxW : img.width * s;
  const h = fill ? maxH : img.height * s;
  const b = Math.max(12, w * 0.025);
  const e = easeOut(a);
  ctx.save();
  ctx.globalAlpha *= clamp(a * 3);
  ctx.translate(cx, top + h / 2 + (1 - e) * 140);
  ctx.rotate(rot + (1 - e) * -0.08);
  shadow(ctx, 26, 12, 0.3);
  ctx.fillStyle = "#F8F5EE";
  ctx.fillRect(-w / 2 - b, -h / 2 - b, w + 2 * b, h + 2 * b);
  noShadow(ctx);
  if (fill) {
    // A page-filling map sits back a little, like a pale printed sheet.
    drawCover(ctx, img, -w / 2, -h / 2, w, h);
    ctx.fillStyle = "rgba(246,242,234,0.22)";
    ctx.fillRect(-w / 2, -h / 2, w, h);
  } else ctx.drawImage(img, -w / 2, -h / 2, w, h);
  ctx.fillStyle = "rgba(170,130,80,0.08)";
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.restore();
  return { w, h };
}

function pieCard(ctx: SKRSContext2D, value: number, label: string, a: number) {
  const s = W * 0.27;
  const cx = W * 0.77;
  const cy = H * 0.8;
  ctx.save();
  ctx.globalAlpha *= clamp(a * 3);
  ctx.translate(cx, cy + (1 - easeOut(a)) * 100);
  ctx.rotate(0.03);
  shadow(ctx, 20, 8, 0.28);
  ctx.fillStyle = "#F8F5EE";
  ctx.fillRect(-s / 2, -s / 2, s, s * 1.12);
  noShadow(ctx);
  const r = s * 0.33;
  const py = -s * 0.06;
  // Hatched remainder.
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, py, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = "#EDE8DE";
  ctx.fill();
  ctx.strokeStyle = "rgba(60,60,60,0.45)";
  ctx.lineWidth = 2;
  for (let k = -r * 2; k < r * 2; k += 9) {
    ctx.beginPath();
    ctx.moveTo(k - r, py + r);
    ctx.lineTo(k + r, py - r);
    ctx.stroke();
  }
  ctx.restore();
  const sweep = clamp((a - 0.25) / 0.6) * value * Math.PI * 2;
  ctx.fillStyle = NAVY;
  ctx.beginPath();
  ctx.moveTo(0, py);
  ctx.arc(0, py, r, -Math.PI / 2, -Math.PI / 2 + sweep);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, py, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = "22px InterBold";
  ctx.textAlign = "center";
  ctx.letterSpacing = "1px";
  ctx.fillText(label.toUpperCase(), 0, s * 0.43);
  ctx.letterSpacing = "0px";
  ctx.restore();
}

function timelineCard(ctx: SKRSContext2D, tl: { from: string; to: string; label?: string }, a: number) {
  const f = fonts();
  const x = W * 0.07;
  const w = W * 0.86;
  const y = H * 0.855;
  const h = H * 0.075;
  ctx.save();
  ctx.globalAlpha *= clamp(a * 3);
  ctx.translate(0, (1 - easeOut(a)) * 80);
  shadow(ctx, 18, 8, 0.25);
  ctx.fillStyle = "#F8F5EE";
  ctx.fillRect(x, y, w, h);
  noShadow(ctx);
  ctx.fillStyle = INK;
  ctx.font = `700 34px ${f.text}`;
  ctx.textAlign = "left";
  ctx.fillText(tl.from, x + 22, y + 44);
  ctx.textAlign = "right";
  ctx.fillText(tl.to, x + w - 22, y + 44);
  const bx = x + 22;
  const bw = w - 44;
  ctx.fillStyle = "rgba(45,74,128,0.18)";
  ctx.fillRect(bx, y + 58, bw, 12);
  ctx.fillStyle = NAVY;
  ctx.fillRect(bx, y + 58, bw * easeOut((a - 0.2) / 0.8), 12);
  if (tl.label) {
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.font = `34px ${f.text}`;
    ctx.fillText(tl.label, W / 2, y + h - 16);
  }
  ctx.restore();
}

function headline(ctx: SKRSContext2D, s: CollageScene, u: number, light: boolean) {
  const f = fonts();
  const text = s.big;
  // Fit one line across ~80% of the width; long phrases go to two lines.
  ctx.font = `300px ${f.big}`;
  let lines = [text];
  let size = Math.min(text.length <= 4 ? 360 : 330, (W * 0.8 * 300) / ctx.measureText(text).width);
  if (size < 190 && text.includes(" ")) {
    const words = text.split(" ");
    const mid = Math.ceil(words.length / 2);
    lines = [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
    const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
    size = Math.min(260, (W * 0.84 * 300) / widest);
  }
  const top = H * 0.085;
  const lh = size * 0.98;
  const e = easeOut(u / 0.32);
  const sc = 1.1 - 0.1 * e;
  ctx.font = `${size}px ${f.big}`;
  const widths = lines.map((l) => ctx.measureText(l).width);
  const right = W / 2 + Math.max(...widths) / 2;
  const left = W / 2 - Math.max(...widths) / 2;
  // Real ink extents, so a tall ½ or a descending y never runs into the tag or the line under.
  const first = ctx.measureText(lines[0]);
  const last = ctx.measureText(lines[lines.length - 1]);
  const baseline = top + size * 0.86 + (lines.length - 1) * lh;
  const capTop = Math.min(top + size * 0.22, top + size * 0.86 - first.actualBoundingBoxAscent * 1.02);
  const inkBottom = Math.max(baseline + size * 0.02, baseline + last.actualBoundingBoxDescent);

  ctx.save();
  ctx.globalAlpha *= clamp(u / 0.18);
  ctx.translate(W / 2, top + size / 2);
  ctx.scale(sc, sc);
  ctx.translate(-W / 2, -(top + size / 2));
  const g = ctx.createLinearGradient(0, top, 0, baseline);
  if (light) {
    g.addColorStop(0, "#FBF7EF");
    g.addColorStop(1, "#E4DCCD");
  } else {
    g.addColorStop(0, "#4C6DA8");
    g.addColorStop(1, "#1E345F");
  }
  shadow(ctx, 14, 6, light ? 0.35 : 0.16);
  ctx.fillStyle = g;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  lines.forEach((l, k) => ctx.fillText(l, W / 2, top + size * 0.86 + k * lh));
  noShadow(ctx);
  ctx.restore();

  const ink = light ? "#F4EFE6" : INK;
  if (s.tag) {
    const a = clamp((u - 0.12) / 0.25);
    ctx.save();
    ctx.translate(0, (1 - easeOutBack(a)) * -40);
    tag(ctx, s.tag, Math.min(W * 0.95, right + W * 0.03), capTop - 78, "right", 46, -0.018, a);
    ctx.restore();
  }
  if (s.sub) {
    const a = clamp((u - 0.25) / 0.3);
    ctx.save();
    ctx.translate(0, (1 - easeOut(a)) * 24);
    const y = inkBottom + size * 0.04;
    if (s.subTag ?? !!s.map) tag(ctx, s.sub, Math.min(W * 0.95, right + W * 0.01), y, "right", 42, 0.012, a);
    else tag(ctx, s.sub, Math.min(W * 0.95, right), y, "right", 44, 0, a, false, ink);
    ctx.restore();
  }
  return { bottom: inkBottom + size * 0.14, left, right };
}

export function drawCollage(ctx: SKRSContext2D, c: Collage, assets: CollageAssets, starts: number[], t: number) {
  let k = 0;
  while (k + 1 < starts.length && t >= starts[k + 1]) k++;
  const s = c.scenes[k];
  const u = t - starts[k];
  const art = (p?: string) => (p ? assets.art.get(p) : undefined);
  const strips = (s.strips ?? []).map((p) => art(p)).filter((x): x is Art => !!x);
  const hasStrips = strips.length > 0;

  ctx.save();
  ctx.drawImage(assets.bg, 0, 0);
  // Slow push-in across the scene.
  const z = 1 + 0.035 * clamp(u / s.seconds);
  ctx.translate(W / 2, H * 0.45);
  ctx.scale(z, z);
  ctx.translate(-W / 2, -H * 0.45);

  const map = art(s.map);
  if (map) card(ctx, map, W * 0.52, H * 0.05, W * 0.9, H * 0.86, 0.03, clamp(u / 0.4), true);

  const panelKind = s.panel ?? (hasStrips || s.clouds || s.hero ? "sky" : "paper");
  if (panelKind !== "paper") panel(ctx, panelKind, 31 + k, H * (hasStrips ? 0.9 : 0.88));

  if (s.clouds ?? panelKind !== "paper") {
    const r = rng(k * 13 + 5);
    const n = 3;
    for (let i = 0; i < n; i++) {
      const spr = assets.clouds[(i + k) % 3];
      const cw = W * (0.26 + r() * 0.12);
      const ch = (cw * spr.height) / spr.width;
      const side = i % 2 === 0 ? -1 : 1;
      const cx = W * 0.5 + side * W * (0.22 + r() * 0.2) + (i - 1) * 30 + u * 14 * side;
      const cy = H * (0.3 + 0.1 * i + r() * 0.05);
      const a = clamp((u - 0.05 - 0.08 * i) / 0.3);
      ctx.save();
      ctx.globalAlpha *= a;
      const sc = 0.85 + 0.15 * easeOutBack(a);
      ctx.translate(cx, cy);
      ctx.scale(sc, sc);
      ctx.drawImage(spr, -cw / 2, -ch / 2, cw, ch);
      ctx.restore();
    }
  }

  // Strips: one fills the lower band; two stack skyline over street.
  const bands: [number, number][] =
    strips.length >= 2 ? [[H * 0.56, H * 0.17], [H * 0.72, H * 0.17]] : [[H * 0.66, H * 0.22]];
  if (strips[0]) strip(ctx, strips[0], bands[0][0], bands[0][1], 101 + k, clamp(u / 0.35));

  const hero = art(s.hero);
  if (hero) {
    const a = clamp((u - 0.1) / 0.45);
    const bottom = hasStrips ? (strips.length >= 2 ? H * 0.76 : H * 0.74) : H * 0.88;
    placeArt(ctx, hero, W / 2, bottom, W * 0.56, H * (hasStrips ? 0.5 : 0.56), a, (1 - easeOutBack(a)) * H * 0.1);
  }
  if (strips[1]) strip(ctx, strips[1], bands[1][0], bands[1][1], 202 + k, clamp((u - 0.08) / 0.35));

  const cardImg = art(s.card);
  if (cardImg) card(ctx, cardImg, W * 0.5, H * 0.36, W * 0.84, H * 0.46, -0.025, clamp((u - 0.12) / 0.45));

  if (s.row?.length) {
    const items = s.row.map((r) => ({ ...r, im: art(r.img) })).filter((r) => r.im);
    const n = items.length;
    const slot = (W * 0.84) / Math.max(1, n);
    const maxV = Math.max(...items.map((r) => r.value ?? 1));
    const base = H * 0.87;
    const f = fonts();
    ctx.strokeStyle = "rgba(42,38,33,0.5)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W * 0.06, base + 2);
    ctx.lineTo(W * 0.94, base + 2);
    ctx.stroke();
    items.forEach((r, i) => {
      const a = clamp((u - 0.15 - 0.14 * i) / 0.45);
      const cx = W * 0.08 + slot * (i + 0.5);
      const maxH = H * 0.5 * ((r.value ?? 1) / maxV);
      const { h } = placeArt(ctx, r.im!, cx, base, slot * 0.92, maxH, a, (1 - easeOut(a)) * 120);
      if (r.chip) chip(ctx, r.chip, cx, base - h - 34, clamp((u - 0.5 - 0.14 * i) / 0.3), 22);
      if (r.label) {
        ctx.save();
        ctx.globalAlpha *= a;
        ctx.fillStyle = INK;
        ctx.font = `38px ${f.text}`;
        ctx.textAlign = "center";
        ctx.fillText(r.label, cx, base + 50);
        ctx.restore();
      }
    });
  }

  if (s.icons) {
    const im = art(s.icons.img);
    const n = Math.max(1, Math.min(120, s.icons.count));
    if (im) {
      const cols = Math.min(10, Math.ceil(Math.sqrt(n * 1.1)));
      const rows = Math.ceil(n / cols);
      const top = H * 0.43;
      const areaH = H * 0.4;
      const cell = Math.min((W * 0.8) / cols, areaH / rows);
      const x0 = W / 2 - (cell * cols) / 2;
      for (let i = 0; i < n; i++) {
        const a = clamp((u - 0.3 - (i / n) * 0.9) / 0.2);
        if (a <= 0) continue;
        const cx = x0 + cell * ((i % cols) + 0.5);
        const by = top + cell * (Math.floor(i / cols) + 0.95);
        placeArt(ctx, im, cx, by, cell * 0.8, cell * 0.92, a, (1 - easeOutBack(a)) * 16);
      }
      if (s.icons.chip) chip(ctx, s.icons.chip, W / 2, top - 30, clamp((u - 0.2) / 0.3), 24);
      if (s.icons.label) chip(ctx, s.icons.label, W / 2, top + cell * rows + 40, clamp((u - 1.0) / 0.3), 22);
    }
  }

  if (s.pie) pieCard(ctx, s.pie.value, s.pie.label, clamp((u - 0.3) / 0.6));
  if (s.timeline) timelineCard(ctx, s.timeline, clamp((u - 0.3) / 0.8));

  (s.extras ?? []).forEach((e, i) => {
    const im = art(e.img);
    if (!im) return;
    const a = clamp((u - 0.3 - 0.12 * i) / 0.35);
    const bob = Math.sin(u * 2.2 + i) * 6;
    ctx.save();
    ctx.translate(W * e.x, H * e.y + bob);
    const sc = 0.6 + 0.4 * easeOutBack(a);
    ctx.scale(sc, sc);
    placeArt(ctx, im, 0, (W * e.w * im.height) / im.width / 2, W * e.w, H, a, 0, e.rot ?? 0);
    ctx.restore();
  });

  const light = panelKind === "night";
  headline(ctx, s, u, light);

  (s.chips ?? []).forEach((c, i) => chip(ctx, c.text, W * c.x, H * c.y, clamp((u - 0.45 - 0.12 * i) / 0.3)));
  ctx.restore();
}

/** Sound cues: a thump on every new scene, whooshes as big pieces land, pops for labels. */
export function collageCues(c: Collage): SfxCue[] {
  const starts = collageStarts(c);
  const cues: SfxCue[] = [];
  c.scenes.forEach((s, k) => {
    const t = starts[k];
    cues.push({ t: t + 0.01, kind: "impact", gain: 1.1 });
    if (s.card || s.map || s.hero || s.row?.length) cues.push({ t: t + 0.12, kind: "whoosh", gain: 0.55 });
    if (s.tag) cues.push({ t: t + 0.16, kind: "pop", gain: 0.6 });
    (s.chips ?? []).forEach((_, i) => cues.push({ t: t + 0.5 + 0.12 * i, kind: "pop", gain: 0.5 }));
    (s.extras ?? []).forEach((_, i) => cues.push({ t: t + 0.32 + 0.12 * i, kind: "pop", gain: 0.45 }));
    if (s.icons) for (let i = 0; i < 6; i++) cues.push({ t: t + 0.32 + i * 0.15, kind: "tick", gain: 0.5 });
    if (s.pie || s.timeline) cues.push({ t: t + 0.4, kind: "swish", gain: 0.5 });
  });
  return cues;
}
