import { createCanvas, type SKRSContext2D } from "@napi-rs/canvas";
import { OUT } from "../config.ts";
import type { Graphic, OutWord } from "../project.ts";
import { letterboxed, pictureBox } from "./box.ts";
import type { SfxCue } from "./sound.ts";

/**
 * Graphics tied to the words they belong to. Each one turns into a timed shot; the renderer
 * draws the active shots each frame. Covering shots (quote, title) hide the captions.
 */
export type GShot = { g: Graphic; start: number; end: number; words: OutWord[]; at: OutWord; cy?: number; nth?: number };

const W = OUT.w;
const H = OUT.h;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const easeOutBack = (x: number) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
const clean = (s: string) => s.replace(/[.,;:!?"“”]+$/g, "").replace(/^["“]+/, "");

/** Scene look, set per render: the theme decides the title-scene background and icon colour. */
const look = { scene: "glow" as "glow" | "fluted", icon: "#5AA9FF", tint: null as string | null };
export function setGraphicsLook(preset: string | undefined, icon: string) {
  look.scene = preset === "silver" || preset === "cobalt" || preset === "lime" ? "fluted" : "glow";
  look.tint = preset === "lime" || preset === "cobalt" ? icon : null;
  look.icon = icon;
}

export function graphicShots(graphics: Graphic[], kept: OutWord[]): GShot[] {
  const byId = new Map(kept.map((w) => [w.i, w]));
  const shots: GShot[] = [];
  for (const g of graphics) {
    if ("from" in g) {
      const words = kept.filter((w) => w.i >= g.from && w.i <= g.to);
      if (!words.length) continue;
      const lead = g.type === "title" ? 0.3 : 0.25;
      let last = words[words.length - 1];
      // A title can hold past its own words (while plates pop on the words that follow).
      if (g.type === "title" && g.until != null) last = kept.filter((w) => w.i <= g.until!).pop() ?? last;
      shots.push({ g, words, at: words[0], start: words[0].os - lead, end: last.oe + 0.45 });
    } else {
      const w = byId.get(g.at);
      if (!w) continue;
      shots.push({ g, words: [w], at: w, start: w.os - 0.12, end: w.os + (g.type === "number" ? 2.6 : 2.4) });
    }
  }
  // Low plates stagger: count them in order.
  let lowN = 0;
  for (const sh of shots.sort((a, b) => a.start - b.start))
    if (sh.g.type === "chip" && sh.g.place === "low") sh.nth = lowN++;
  // Shots of the same kind don't overlap: each ends when the next starts (low plates stack).
  shots.sort((a, b) => a.start - b.start);
  for (let k = 0; k < shots.length; k++) {
    const g0 = shots[k].g;
    if (g0.type === "chip" && g0.place === "low") continue;
    const next = shots.slice(k + 1).find((s) => s.g.type === shots[k].g.type);
    if (next) shots[k].end = Math.min(shots[k].end, next.start);
  }
  return shots;
}

/** Times when a covering scene hides the speaker and the captions. */
export const covers = (shots: GShot[], t: number) =>
  shots.some((s) => (s.g.type === "quote" || s.g.type === "title") && t >= s.start + 0.2 && t < s.end - 0.1);

const scratch = createCanvas(W, H);
const sctx = scratch.getContext("2d");

/** The colour scaled toward black (k = how much colour is left). */
function mixDark(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k + 6 * (1 - k)));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

function rgba(hex: string, a: number) {
  const n = parseInt(hex.slice(1, 7), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
function mix(hex: string, amt: number) {
  const n = parseInt(hex.slice(1, 7), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) =>
    Math.round(amt > 0 ? v + (255 - v) * amt : v * (1 + amt)),
  );
  return `rgb(${ch.join(",")})`;
}

/** Copies the frame drawn so far into scratch, blurred and dimmed. */
function blurredFrame(ctx: SKRSContext2D, blur: number, dim: number, tint?: string) {
  sctx.filter = `blur(${blur}px)`;
  sctx.drawImage(ctx.canvas, 0, 0);
  sctx.filter = "none";
  sctx.fillStyle = `rgba(0,0,0,${dim})`;
  sctx.fillRect(0, 0, W, H);
  if (tint) {
    sctx.fillStyle = tint;
    sctx.fillRect(0, 0, W, H);
  }
}

// ---------- chip: a small dark sticker with an accent dot, top left ----------
function drawChip(ctx: SKRSContext2D, s: GShot, t: number, accent: string) {
  const g = s.g as Extract<Graphic, { type: "chip" }>;
  const age = t - s.start;
  const inE = clamp(age / 0.28);
  const out = clamp((s.end - t) / 0.2);
  const sc = 0.6 + 0.4 * easeOutBack(inE);
  ctx.save();
  const big = g.place === "low" || g.place === "beside";
  ctx.font = big ? "36px InterBold" : "34px InterMedium";
  const tw = ctx.measureText(g.text).width;
  const h = big ? 84 : 64;
  const w = tw + h + 34;
  // Where: top left (default), beside the head, or low (staggered left/right; inside scenes).
  const place = g.place ?? "top";
  const nth = s.nth ?? 0;
  const x = place === "top" ? 64 : place === "beside" ? W * 0.62 : nth % 2 ? W - w - 110 : 110;
  const y = place === "top" ? 170 : place === "beside" ? H * 0.44 : H * (0.6 + 0.08 * (nth % 3));
  ctx.globalAlpha = clamp(inE * 3) * out;
  ctx.translate(x, y + h / 2);
  ctx.scale(sc, sc);
  if (place === "low") ctx.rotate(nth % 2 ? 0.1 : -0.12);
  ctx.translate(-x, -(y + h / 2));
  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = 24;
  const fill = ctx.createLinearGradient(0, y, 0, y + h);
  fill.addColorStop(0, "rgba(46,48,54,0.94)");
  fill.addColorStop(1, "rgba(14,15,18,0.94)");
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, big ? 22 : h / 2);
  ctx.fill();
  if (big) {
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.shadowBlur = 14;
  ctx.shadowColor = look.icon;
  ctx.fillStyle = look.icon;
  ctx.beginPath();
  ctx.arc(x + h / 2, y + h / 2, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  // A small magnifier in the dot.
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(x + h / 2 - 2, y + h / 2 - 2, 6.5, 0, Math.PI * 2);
  ctx.moveTo(x + h / 2 + 3, y + h / 2 + 3);
  ctx.lineTo(x + h / 2 + 8, y + h / 2 + 8);
  ctx.stroke();
  ctx.fillStyle = "#fff";
  ctx.textBaseline = "middle";
  ctx.fillText(g.text, x + h + 4, y + h / 2 + 1);
  ctx.restore();
}

/** Charcoal fluted glass: vertical ribs, a diagonal beam of light, a vignette. */
function drawFluted(ctx: SKRSContext2D, t: number) {
  ctx.fillStyle = look.tint ? mixDark(look.tint, 0.1) : "#1a1b1e";
  ctx.fillRect(0, 0, W, H);
  if (look.tint) {
    // Tinted glass: the accent glows from the top and pools low.
    for (const [x, y, r, a] of [[W * 0.5, -H * 0.05, H * 0.6, 0.55], [W * 0.3, H * 1.05, H * 0.45, 0.3]] as const) {
      const gl = ctx.createRadialGradient(x, y, 10, x, y, r);
      gl.addColorStop(0, rgba(look.tint, a));
      gl.addColorStop(1, rgba(look.tint, 0));
      ctx.fillStyle = gl;
      ctx.fillRect(0, 0, W, H);
    }
  }
  const rib = 46;
  for (let x = -rib; x < W + rib; x += rib) {
    const g = ctx.createLinearGradient(x, 0, x + rib, 0);
    g.addColorStop(0, "rgba(255,255,255,0.0)");
    g.addColorStop(0.45, "rgba(255,255,255,0.07)");
    g.addColorStop(0.55, "rgba(0,0,0,0.25)");
    g.addColorStop(1, "rgba(0,0,0,0.0)");
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, rib, H);
  }
  // Diagonal split: the right side of a steep line is a lighter pane of glass.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(W * 1.05, -10);
  ctx.lineTo(W * 1.05, H + 10);
  ctx.lineTo(W * 0.02, H + 10);
  ctx.lineTo(W * 1.05, H * 0.12);
  ctx.closePath();
  const pane = ctx.createLinearGradient(W * 0.3, H, W, H * 0.2);
  pane.addColorStop(0, "rgba(255,255,255,0.13)");
  pane.addColorStop(1, "rgba(255,255,255,0.04)");
  ctx.fillStyle = pane;
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.25)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W * 0.02, H + 10);
  ctx.lineTo(W * 1.05, H * 0.12);
  ctx.stroke();
  ctx.restore();
  // A soft diagonal beam that slides slowly.
  ctx.save();
  const off = (t * 40) % 200;
  ctx.translate(W * 0.62 + off * 0.3, H * 0.5);
  ctx.rotate(-0.58);
  const beam = ctx.createLinearGradient(-260, 0, 260, 0);
  beam.addColorStop(0, "rgba(255,255,255,0)");
  beam.addColorStop(0.5, "rgba(255,255,255,0.13)");
  beam.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = beam;
  ctx.fillRect(-260, -H * 1.2, 520, H * 2.4);
  ctx.restore();
  const v = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.2, W / 2, H * 0.45, H * 0.8);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,0.6)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}

// ---------- waves, gauge, globe: line graphics behind the speaker ----------
const level = (s: GShot, t: number) => Math.min(easeOut(clamp((t - s.start) / 0.45)), clamp((s.end - t) / 0.35));

function drawWaves(ctx: SKRSContext2D, s: GShot, t: number) {
  const a = level(s, t);
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.shadowColor = "rgba(255,255,255,0.8)";
  ctx.shadowBlur = 18;
  const cy = H * 0.4;
  const lines = [
    { amp: 90, k: 1.6, sp: 1.3, w: 4, al: 0.95 },
    { amp: 60, k: 2.3, sp: -0.9, w: 2.5, al: 0.6 },
    { amp: 120, k: 1.1, sp: 0.7, w: 2, al: 0.4 },
  ];
  for (const l of lines) {
    ctx.strokeStyle = `rgba(255,255,255,${l.al})`;
    ctx.lineWidth = l.w;
    ctx.beginPath();
    for (let x = -10; x <= W + 10; x += 12) {
      const u = x / W;
      // Envelope: quiet at the edges, strongest across the middle.
      const env = Math.sin(Math.PI * clamp(u * 1.05 - 0.02));
      const y = cy + Math.sin(u * Math.PI * 2 * l.k + t * l.sp * 2) * l.amp * env * a;
      if (x < 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawSteps(ctx: SKRSContext2D, s: GShot, t: number) {
  const g = s.g as Extract<Graphic, { type: "steps" }>;
  const a = level(s, t);
  if (a <= 0) return;
  const n = g.items.length;
  const x0 = W * 0.17;
  const x1 = W * 0.83;
  const cy = H * 0.785;
  const span = Math.max(0.6, s.end - s.start - 0.6);
  const p = clamp((t - s.start - 0.2) / span);
  ctx.save();
  ctx.globalAlpha = a;
  // Glass bar.
  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = 30;
  const bar = ctx.createLinearGradient(0, cy - 70, 0, cy + 70);
  bar.addColorStop(0, "rgba(60,62,68,0.78)");
  bar.addColorStop(1, "rgba(18,19,22,0.85)");
  ctx.fillStyle = bar;
  ctx.beginPath();
  ctx.roundRect(W * 0.08, cy - 66, W * 0.84, 160, 28);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(255,255,255,0.2)";
  ctx.lineWidth = 2;
  ctx.stroke();
  // Track and progress.
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x0, cy);
  ctx.lineTo(x1, cy);
  ctx.stroke();
  ctx.strokeStyle = "#fff";
  ctx.shadowColor = "rgba(255,255,255,0.8)";
  ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.moveTo(x0, cy);
  ctx.lineTo(x0 + (x1 - x0) * p, cy);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = "28px InterBold";
  g.items.forEach((label, k) => {
    const x = x0 + ((x1 - x0) * k) / (n - 1);
    const on = p >= k / (n - 1) - 0.001;
    ctx.fillStyle = on ? "#fff" : "rgba(30,31,35,1)";
    ctx.strokeStyle = on ? "#fff" : "rgba(255,255,255,0.4)";
    ctx.lineWidth = 3;
    if (on) {
      ctx.shadowColor = "rgba(255,255,255,0.9)";
      ctx.shadowBlur = 20;
    }
    ctx.beginPath();
    ctx.arc(x, cy, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;
    // Tick inside a lit node.
    if (on) {
      ctx.strokeStyle = "#16171a";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x - 10, cy + 1);
      ctx.lineTo(x - 3, cy + 8);
      ctx.lineTo(x + 11, cy - 8);
      ctx.stroke();
    }
    ctx.fillStyle = on ? "#fff" : "rgba(255,255,255,0.45)";
    ctx.fillText(label, x, cy + 70);
  });
  ctx.restore();
}

// ---------- spiral pieces: scene backdrop, ribbon, cards, search, button, note ----------

/** A full-frame backdrop (the theme's glass) that covers the speaker; other pieces sit on it. */
function drawScene(ctx: SKRSContext2D, s: GShot, t: number, accent: string) {
  const a = Math.min(clamp((t - s.start) / 0.25), clamp((s.end - t) / 0.25));
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha = a;
  if (look.scene === "fluted") drawFluted(ctx, t);
  else {
    ctx.fillStyle = "#0b0708";
    ctx.fillRect(0, 0, W, H);
    const gl = ctx.createRadialGradient(W / 2, H * 0.45, 20, W / 2, H * 0.45, H * 0.55);
    gl.addColorStop(0, rgba(accent, 0.3));
    gl.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = gl;
    ctx.fillRect(0, 0, W, H);
  }
  // Soft bokeh drifting up.
  const tint = look.tint ?? "#ffffff";
  for (let k = 0; k < 14; k++) {
    const x = ((k * 397) % 1000) / 1000 * W;
    const y = (((k * 631) % 1000) / 1000 * H - t * (12 + (k % 5) * 6)) % H;
    const yy = y < 0 ? y + H : y;
    const r = 8 + (k % 4) * 7;
    const b = ctx.createRadialGradient(x, yy, 0, x, yy, r);
    b.addColorStop(0, rgba(tint, 0.5));
    b.addColorStop(1, rgba(tint, 0));
    ctx.fillStyle = b;
    ctx.fillRect(x - r, yy - r, r * 2, r * 2);
  }
  ctx.restore();
}

/** A glowing ribbon that spirals across the frame behind the speaker. */
function drawRibbon(ctx: SKRSContext2D, s: GShot, t: number, accent: string) {
  const a = level(s, t);
  if (a <= 0) return;
  const col = look.tint ?? accent;
  const age = t - s.start;
  const grow = easeOut(clamp(age / 0.9));
  ctx.save();
  ctx.globalAlpha = a;
  ctx.lineCap = "round";
  // A flat band that twists as it sweeps from lower left to upper right in a lazy S.
  const N = 220;
  const edgeA: [number, number][] = [];
  const edgeB: [number, number][] = [];
  const face: number[] = [];
  for (let k = 0; k <= N * grow; k++) {
    const u = k / N;
    const cx = W * (-0.2 + 1.4 * u);
    const cy = H * (0.78 - 0.5 * u) + Math.sin(u * Math.PI * 2.4 + age * 0.6) * H * 0.07;
    // Direction of travel, for the band's normal.
    const dx = W * 1.4;
    const dy = -H * 0.5 + Math.cos(u * Math.PI * 2.4 + age * 0.6) * H * 0.07 * Math.PI * 2.4;
    const len = Math.hypot(dx, dy);
    const nx = -dy / len;
    const ny = dx / len;
    const tw = Math.cos(u * Math.PI * 5 + age * 1.4);
    const half = 46 * tw;
    edgeA.push([cx + nx * half, cy + ny * half]);
    edgeB.push([cx - nx * half, cy - ny * half]);
    face.push(Math.abs(tw));
  }
  ctx.shadowColor = col;
  ctx.shadowBlur = 34;
  for (let k = 1; k < edgeA.length; k++) {
    const f = face[k];
    ctx.fillStyle = rgba(col, 0.45 + 0.55 * f);
    ctx.beginPath();
    ctx.moveTo(edgeA[k - 1][0], edgeA[k - 1][1]);
    ctx.lineTo(edgeA[k][0], edgeA[k][1]);
    ctx.lineTo(edgeB[k][0], edgeB[k][1]);
    ctx.lineTo(edgeB[k - 1][0], edgeB[k - 1][1]);
    ctx.closePath();
    ctx.fill();
  }
  // Bright rims.
  ctx.shadowBlur = 10;
  ctx.lineWidth = 3;
  for (const e of [edgeA, edgeB]) {
    for (let k = 1; k < e.length; k++) {
      ctx.strokeStyle = `rgba(255,255,255,${0.25 + 0.5 * face[k]})`;
      ctx.beginPath();
      ctx.moveTo(e[k - 1][0], e[k - 1][1]);
      ctx.lineTo(e[k][0], e[k][1]);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** Frosted glass card. */
function glassCard(ctx: SKRSContext2D, x: number, y: number, w: number, h: number, r = 22) {
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 10;
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, "rgba(246,246,240,0.96)");
  g.addColorStop(1, "rgba(206,208,200,0.94)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
}

/** Numbered cards that stack up one by one, each a little higher and to the side. */
function drawCards(ctx: SKRSContext2D, s: GShot, t: number) {
  const g = s.g as Extract<Graphic, { type: "cards" }>;
  const n = g.items.length;
  const span = Math.max(0.6, s.end - s.start - 0.5);
  const out = clamp((s.end - t) / 0.3);
  ctx.save();
  for (let k = 0; k < n; k++) {
    const at = s.start + 0.15 + (span * k) / n;
    const r = easeOutBack(clamp((t - at) / 0.35));
    if (r <= 0) continue;
    const w = W * 0.4;
    const h = 170;
    const x = W * (k % 2 ? 0.36 : 0.22) + (1 - r) * 60;
    const y = H * 0.6 - k * 175;
    ctx.globalAlpha = clamp(r) * out;
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(-0.04);
    ctx.translate(-(x + w / 2), -(y + h / 2));
    glassCard(ctx, x, y, w, h);
    ctx.fillStyle = "#2b2c28";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.font = "44px InterMedium";
    ctx.fillText(String(k + 1).padStart(2, "0"), x + 30, y + 62);
    ctx.font = "30px InterBold";
    ctx.fillText(g.items[k], x + 30, y + 128);
    // Icon dot.
    ctx.strokeStyle = "#2b2c28";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x + w - 46, y + 46, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

/** A white search field where the text types in, with a blinking caret. */
function drawSearch(ctx: SKRSContext2D, s: GShot, t: number) {
  const g = s.g as Extract<Graphic, { type: "search" }>;
  const age = t - s.start;
  const a = Math.min(easeOut(clamp(age / 0.25)), clamp((s.end - t) / 0.25));
  if (a <= 0) return;
  const shown = g.text.slice(0, Math.floor(clamp((age - 0.2) / 1.0) * g.text.length));
  const w = W * 0.66;
  const h = 84;
  const x = (W - w) / 2;
  const y = H * 0.74;
  ctx.save();
  ctx.globalAlpha = a;
  glassCard(ctx, x, y, w, h, h / 2);
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(x + 44, y + h / 2 - 3, 11, 0, Math.PI * 2);
  ctx.moveTo(x + 52, y + h / 2 + 5);
  ctx.lineTo(x + 60, y + h / 2 + 13);
  ctx.stroke();
  ctx.fillStyle = "#1d1d1b";
  ctx.font = "36px InterMedium";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText(shown, x + 82, y + h / 2 + 1);
  if (Math.floor(t * 2.5) % 2 === 0) {
    const cw = ctx.measureText(shown).width;
    ctx.fillRect(x + 86 + cw, y + 22, 3, h - 44);
  }
  ctx.restore();
}

/** A pill button with ripples; a cursor glides in and clicks it. */
function drawButton(ctx: SKRSContext2D, s: GShot, t: number) {
  const g = s.g as Extract<Graphic, { type: "button" }>;
  const age = t - s.start;
  const a = Math.min(easeOut(clamp(age / 0.3)), clamp((s.end - t) / 0.3));
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.font = "44px InterMedium";
  const tw = ctx.measureText(g.text).width;
  const w = tw + 140;
  const h = 104;
  const cx = W / 2;
  const cy = H * 0.5;
  // Ripples.
  for (let k = 0; k < 4; k++) {
    const ph = (age * 0.6 + k / 4) % 1;
    ctx.strokeStyle = `rgba(255,255,255,${0.35 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, w * 0.55 + ph * W * 0.4, h * 0.55 + ph * W * 0.3, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  const click = clamp((age - 1.1) / 0.12) * clamp((1.4 - age) / 0.15 + 1);
  const sc = 1 - 0.06 * (age > 1.1 && age < 1.35 ? 1 : 0);
  ctx.translate(cx, cy);
  ctx.scale(sc, sc);
  ctx.translate(-cx, -cy);
  ctx.shadowColor = "rgba(255,255,255,0.6)";
  ctx.shadowBlur = 40 + 30 * click;
  glassCard(ctx, cx - w / 2, cy - h / 2, w, h, h / 2);
  ctx.fillStyle = "#1d1d1b";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(g.text, cx - w / 2 + 50, cy + 2);
  ctx.font = "40px InterBold";
  ctx.fillText("→", cx + w / 2 - 82, cy + 2);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // Cursor: glides from lower right to the button's arrow, then clicks.
  const m = easeOut(clamp((age - 0.4) / 0.7));
  const px = cx + w / 2 - 60 + (1 - m) * 220;
  const py = cy + 26 + (1 - m) * 260;
  ctx.fillStyle = "#111";
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(px, py);
  ctx.lineTo(px, py + 62);
  ctx.lineTo(px + 16, py + 48);
  ctx.lineTo(px + 30, py + 76);
  ctx.lineTo(px + 40, py + 70);
  ctx.lineTo(px + 27, py + 44);
  ctx.lineTo(px + 46, py + 42);
  ctx.closePath();
  ctx.stroke();
  ctx.fill();
  ctx.restore();
}

/** A paper note in the top left: serif title, then checklist rows that tick in turn. */
function drawNote(ctx: SKRSContext2D, s: GShot, t: number, accent: string) {
  const g = s.g as Extract<Graphic, { type: "note" }>;
  const age = t - s.start;
  const a = Math.min(easeOutBack(clamp(age / 0.4)), clamp((s.end - t) / 0.3));
  if (a <= 0) return;
  const x = 60;
  const y = 150;
  const w = W * 0.46;
  const rowH = 64;
  const h = 170 + g.items.length * rowH;
  ctx.save();
  ctx.globalAlpha = clamp(a);
  ctx.translate(x, y);
  ctx.rotate(-0.03);
  ctx.scale(0.85 + 0.15 * a, 0.85 + 0.15 * a);
  ctx.translate(-x, -y);
  glassCard(ctx, x, y, w, h, 26);
  ctx.fillStyle = "#2b2c28";
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  const [first, ...rest] = g.title.split(" ");
  ctx.font = "50px InterMedium";
  ctx.fillText(first, x + 34, y + 74);
  ctx.font = "56px InstrumentSerifItalic";
  ctx.fillText(rest.join(" "), x + 34, y + 130);
  const span = Math.max(0.6, s.end - s.start - 0.8);
  g.items.forEach((it, k) => {
    const at = 0.5 + (span * (k + 0.5)) / g.items.length;
    const on = clamp((age - at) / 0.25);
    const ry = y + 160 + k * rowH;
    ctx.globalAlpha = clamp(a) * clamp((age - at + 0.6) / 0.3);
    ctx.fillStyle = "rgba(0,0,0,0.06)";
    ctx.beginPath();
    ctx.roundRect(x + 24, ry, w - 48, rowH - 12, 12);
    ctx.fill();
    ctx.strokeStyle = "#2b2c28";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x + 54, ry + (rowH - 12) / 2, 13, 0, Math.PI * 2);
    ctx.stroke();
    if (on > 0) {
      ctx.fillStyle = "#2b2c28";
      ctx.beginPath();
      ctx.arc(x + 54, ry + (rowH - 12) / 2, 13 * on, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#2b2c28";
    ctx.font = "28px InterMedium";
    ctx.textBaseline = "middle";
    ctx.fillText(it, x + 82, ry + (rowH - 12) / 2 + 1);
    ctx.textBaseline = "alphabetic";
  });
  ctx.restore();
}

/** A tall glass phone behind the head, title on its screen. */
function drawPhone(ctx: SKRSContext2D, s: GShot, t: number, accent: string) {
  const g = s.g as Extract<Graphic, { type: "phone" }>;
  const age = t - s.start;
  const a = Math.min(easeOut(clamp(age / 0.5)), clamp((s.end - t) / 0.35));
  if (a <= 0) return;
  const w = W * 0.42;
  const h = H * 0.56;
  const x = (W - w) / 2;
  const y = H * 0.17 + (1 - a) * 80;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.shadowColor = "rgba(0,0,0,0.4)";
  ctx.shadowBlur = 40;
  const body = ctx.createLinearGradient(x, y, x + w, y + h);
  body.addColorStop(0, "rgba(255,255,255,0.26)");
  body.addColorStop(0.5, rgba(accent, 0.25));
  body.addColorStop(1, "rgba(255,255,255,0.1)");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 60);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(255,255,255,0.45)";
  ctx.lineWidth = 3;
  ctx.stroke();
  // Notch.
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.beginPath();
  ctx.roundRect(W / 2 - 50, y + 26, 100, 22, 11);
  ctx.fill();
  // Diagonal sheen.
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 60);
  ctx.clip();
  const sh = ctx.createLinearGradient(x, y, x + w * 0.6, y + h * 0.3);
  sh.addColorStop(0, "rgba(255,255,255,0.25)");
  sh.addColorStop(0.5, "rgba(255,255,255,0)");
  ctx.fillStyle = sh;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff";
  ctx.shadowColor = "rgba(0,0,0,0.3)";
  ctx.shadowBlur = 10;
  const tr = easeOut(clamp((age - 0.3) / 0.4));
  ctx.globalAlpha = a * tr;
  if (g.kicker) {
    ctx.font = "40px InstrumentSerifItalic";
    ctx.fillText(g.kicker, W / 2, y + 150);
  }
  ctx.font = "62px InterBold";
  ctx.fillText(g.title, W / 2, y + (g.kicker ? 215 : 180), w - 40);
  ctx.restore();
}

/** A glowing line that zigzags across the frame, up or down, drawing itself in. */
function drawChart(ctx: SKRSContext2D, s: GShot, t: number, accent: string) {
  const g = s.g as Extract<Graphic, { type: "chart" }>;
  const a = level(s, t);
  if (a <= 0) return;
  const p = easeOut(clamp((t - s.start - 0.1) / Math.max(0.6, (s.end - s.start) * 0.7)));
  const pts: [number, number][] = [];
  const n = 9;
  for (let k = 0; k <= n; k++) {
    const u = k / n;
    const trend = g.trend === "down" ? u : 1 - u;
    const jag = (k % 2 ? -1 : 1) * H * 0.05 * (0.6 + 0.4 * Math.sin(k * 1.7));
    pts.push([W * (-0.05 + 1.1 * u), H * (0.18 + 0.6 * trend) + jag]);
  }
  ctx.save();
  ctx.globalAlpha = a;
  ctx.lineJoin = "round";
  const total = n * p;
  for (const [w, col, blur] of [[16, rgba(accent, 0.5), 40], [6, rgba(accent, 1), 16], [2.5, "rgba(255,255,255,0.9)", 4]] as const) {
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.shadowColor = accent;
    ctx.shadowBlur = blur;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let k = 1; k <= Math.floor(total); k++) ctx.lineTo(pts[k][0], pts[k][1]);
    const f = total - Math.floor(total);
    const k = Math.floor(total);
    if (k < n) ctx.lineTo(pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f);
    ctx.stroke();
  }
  // Glass tile with an arrow where the line is heading.
  const tx = W / 2 - 90;
  const ty = H * 0.4;
  ctx.shadowBlur = 0;
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.strokeStyle = "rgba(255,255,255,0.3)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(tx, ty, 180, 180, 36);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  const d = g.trend === "down" ? 1 : -1;
  ctx.beginPath();
  ctx.moveTo(tx + 60, ty + 90 - 30 * d);
  ctx.lineTo(tx + 120, ty + 90 + 30 * d);
  ctx.moveTo(tx + 120, ty + 90 + 30 * d);
  ctx.lineTo(tx + 120, ty + 90 + 30 * d - 40 * d);
  ctx.moveTo(tx + 120, ty + 90 + 30 * d);
  ctx.lineTo(tx + 80, ty + 90 + 30 * d);
  ctx.stroke();
  ctx.restore();
}

/** Word pills ringing a glowing sphere, popping in turn. */
function drawOrbit(ctx: SKRSContext2D, s: GShot, t: number, accent: string) {
  const g = s.g as Extract<Graphic, { type: "orbit" }>;
  const age = t - s.start;
  const a = level(s, t);
  if (a <= 0) return;
  const cx = W / 2;
  const cy = H * 0.42;
  const R = W * 0.36;
  ctx.save();
  ctx.globalAlpha = a;
  // Sphere.
  const sp = ctx.createRadialGradient(cx - 40, cy - 50, 10, cx, cy, 190);
  sp.addColorStop(0, "rgba(255,255,255,0.95)");
  sp.addColorStop(0.4, rgba(accent, 0.85));
  sp.addColorStop(1, rgba(accent, 0.1));
  ctx.shadowColor = accent;
  ctx.shadowBlur = 60;
  ctx.fillStyle = sp;
  ctx.beginPath();
  ctx.arc(cx, cy, 170 * easeOutBack(clamp(age / 0.5)), 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  // Ring.
  ctx.strokeStyle = "rgba(255,255,255,0.25)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(cx, cy, R, R * 0.92, 0, 0, Math.PI * 2);
  ctx.stroke();
  const n = g.items.length;
  const span = Math.max(0.6, s.end - s.start - 0.6);
  ctx.font = "30px InterBold";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  g.items.forEach((label, k) => {
    const at = 0.25 + (span * k) / n;
    const r = easeOutBack(clamp((age - at) / 0.3));
    if (r <= 0) return;
    const ang = -Math.PI / 2 + (k * Math.PI * 2) / n + age * 0.12;
    const x = cx + Math.cos(ang) * R;
    const y = cy + Math.sin(ang) * R * 0.92;
    const tw = ctx.measureText(label).width;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(r, r);
    glassCard(ctx, -tw / 2 - 26, -30, tw + 52, 60, 16);
    ctx.fillStyle = "#2b2c28";
    ctx.fillText(label, 0, 2);
    ctx.restore();
  });
  ctx.restore();
}

function drawGauge(ctx: SKRSContext2D, s: GShot, t: number) {
  const a = level(s, t);
  if (a <= 0) return;
  const cx = W / 2;
  const cy = H * 0.4;
  const r = W * 0.4;
  const start = Math.PI * 1.12;
  const end = Math.PI * 1.88;
  ctx.save();
  ctx.globalAlpha = a;
  // Track.
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 26;
  ctx.beginPath();
  ctx.arc(cx, cy, r, start, end);
  ctx.stroke();
  // Fill sweeps as the section plays.
  const p = easeOut(clamp((t - s.start) / Math.max(0.8, s.end - s.start - 0.4)));
  const grad = ctx.createLinearGradient(cx - r, 0, cx + r, 0);
  grad.addColorStop(0, "rgba(255,255,255,0.25)");
  grad.addColorStop(1, "rgba(255,255,255,0.95)");
  ctx.strokeStyle = grad;
  ctx.shadowColor = "rgba(255,255,255,0.7)";
  ctx.shadowBlur = 20;
  ctx.beginPath();
  ctx.arc(cx, cy, r, start, start + (end - start) * (0.15 + 0.75 * p));
  ctx.stroke();
  ctx.shadowBlur = 0;
  // Ticks outside the arc.
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 3;
  for (let k = 0; k <= 24; k++) {
    const ang = start + ((end - start) * k) / 24;
    const r0 = r + 30;
    const r1 = r + (k % 4 === 0 ? 62 : 46);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
    ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
    ctx.stroke();
  }
  // Needle tip.
  const ang = start + (end - start) * (0.15 + 0.75 * p);
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawGlobe(ctx: SKRSContext2D, s: GShot, t: number) {
  const a = level(s, t);
  if (a <= 0) return;
  const cx = W / 2;
  const cy = H * 0.32;
  const R = W * 0.42;
  const spin = t * 0.35;
  ctx.save();
  ctx.fillStyle = "#fff";
  // Dots along latitude rings, turning; back dots fainter.
  for (let lat = -80; lat <= 80; lat += 10) {
    const phi = (lat * Math.PI) / 180;
    const ring = Math.cos(phi);
    const n = Math.max(6, Math.round(48 * ring));
    for (let k = 0; k < n; k++) {
      const th = (k / n) * Math.PI * 2 + spin;
      const x = Math.sin(th) * ring;
      const z = Math.cos(th) * ring;
      const y = Math.sin(phi);
      const front = z > 0;
      ctx.globalAlpha = a * (front ? 0.75 : 0.18) * (0.5 + 0.5 * ring);
      ctx.beginPath();
      ctx.arc(cx + x * R, cy - y * R * 0.96, front ? 3.2 : 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// ---------- quote: the line set big over a blurred, dimmed copy of the shot ----------
function drawQuote(ctx: SKRSContext2D, s: GShot, t: number, accent: string) {
  const g = s.g as Extract<Graphic, { type: "quote" }>;
  const a = clamp((t - s.start) / 0.3) * clamp((s.end - t) / 0.3);
  if (a <= 0) return;
  blurredFrame(ctx, 26, 0.38);
  ctx.save();
  ctx.globalAlpha = a;
  ctx.drawImage(scratch, 0, 0);
  const acc = new Set(g.accents ?? []);
  const size = s.words.length > 9 ? 84 : 96;
  const x0 = 84;
  const maxW = W - x0 * 2;
  const items = s.words.map((w) => {
    const k = acc.has(w.i);
    const font = k ? `${size * 1.08}px InstrumentSerifItalic` : `${size}px InterBold`;
    ctx.font = font;
    let text = clean(w.text);
    if (w === s.words[0]) text = text.charAt(0).toUpperCase() + text.slice(1);
    return { w, k, font, text, width: ctx.measureText(text).width };
  });
  ctx.font = `${size}px InterBold`;
  const space = ctx.measureText(" ").width;
  const lines: (typeof items)[] = [[]];
  let lw = 0;
  for (const it of items) {
    if (lines[lines.length - 1].length && lw + space + it.width > maxW) {
      lines.push([]);
      lw = 0;
    }
    lw += (lines[lines.length - 1].length ? space : 0) + it.width;
    lines[lines.length - 1].push(it);
  }
  const lh = size * 1.18;
  const top = H * 0.56 - (lines.length * lh) / 2;
  ctx.fillStyle = accent;
  ctx.fillRect(x0, top - lh * 0.95, 56, 5);
  ctx.textBaseline = "alphabetic";
  lines.forEach((line, li) => {
    let x = x0;
    for (const it of line) {
      const r = easeOut(clamp((t - it.w.os + 0.05) / 0.22));
      const y = top + li * lh + (1 - r) * 18;
      ctx.font = it.font;
      if (r <= 0.01) continue;
      ctx.globalAlpha = a * r;
      ctx.shadowColor = "rgba(0,0,0,0.5)";
      ctx.shadowBlur = 20;
      ctx.fillStyle = it.k ? accent : "#fff";
      ctx.fillText(it.text, x, y);
      x += it.width + space;
    }
  });
  ctx.restore();
}

// ---------- title: a full-screen scene on an accent glow, joined by an accent wipe ----------
function drawTitle(ctx: SKRSContext2D, s: GShot, t: number, accent: string) {
  const g = s.g as Extract<Graphic, { type: "title" }>;
  const inP = clamp((t - s.start) / 0.38);
  const outP = clamp((t - (s.end - 0.32)) / 0.32);
  if (inP <= 0 || outP >= 1) return;
  // Wipe: a diagonal edge sweeps left to right on the way in and again on the way out.
  const edge = (p: number) => -W * 0.5 + p * W * 2;
  const reveal = easeOut(inP);
  const hide = outP > 0 ? easeOut(outP) : 0;
  ctx.save();
  ctx.beginPath();
  const slope = W * 0.35;
  const a1 = edge(hide);
  const a2 = edge(reveal);
  ctx.moveTo(a1, 0);
  ctx.lineTo(a2, 0);
  ctx.lineTo(a2 - slope, H);
  ctx.lineTo(a1 - slope, H);
  ctx.closePath();
  ctx.clip();
  if (look.scene === "fluted") drawFluted(ctx, t);
  else {
  // Background: near black with a warm accent glow from below and a softer one above.
  ctx.fillStyle = "#0c0a09";
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W * 0.55, H * 0.92, 40, W * 0.55, H * 0.92, H * 0.75);
  glow.addColorStop(0, rgba(accent, 0.55));
  glow.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  const glow2 = ctx.createRadialGradient(W * 0.2, H * 0.08, 20, W * 0.2, H * 0.08, H * 0.4);
  glow2.addColorStop(0, rgba(accent, 0.22));
  glow2.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);
  }

  const k = Math.min(g.kicker ?? 0, s.words.length - 1);
  const kick = s.words.slice(0, k);
  const main = s.words.slice(k);
  // Kicker: small tracked caps.
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "center";
  (ctx as unknown as { letterSpacing: string }).letterSpacing = "3px";
  ctx.font = "34px InterBold";
  const kText = kick.map((w) => clean(w.text).toUpperCase()).join(" ");
  // Main: big condensed caps, 2-3 words a line, word by word.
  const words = main.map((w) => ({ w, s: clean(w.text).toUpperCase() }));
  const fluted = look.scene === "fluted";
  let size = fluted ? (words.length === 1 ? 210 : 150) : words.length <= 2 ? 220 : words.length <= 4 ? 168 : 132;
  if (fluted) {
    // One line if it fits at a sensible size.
    ctx.font = `${size}px Anton`;
    const all = ctx.measureText(words.map((w) => w.s).join(" ")).width;
    if (all > W * 0.86) size = Math.max(118, Math.floor((size * W * 0.86) / all));
  }
  (ctx as unknown as { letterSpacing: string }).letterSpacing = "0px";
  ctx.font = `${size}px Anton`;
  const space = size * 0.24;
  const lines: (typeof words)[] = [[]];
  let lw = 0;
  for (const it of words) {
    const wd = ctx.measureText(it.s).width;
    if (lines[lines.length - 1].length && lw + space + wd > W * 0.84) {
      lines.push([]);
      lw = 0;
    }
    lw += (lines[lines.length - 1].length ? space : 0) + wd;
    lines[lines.length - 1].push(it);
  }
  const lh = size * 1.08;
  const blockTop = (fluted ? H * 0.29 : H * 0.46) - (lines.length * lh) / 2;
  if (kText) {
    const r = clamp((t - kick[0].os + 0.1) / 0.2);
    ctx.globalAlpha = r;
    (ctx as unknown as { letterSpacing: string }).letterSpacing = "3px";
    ctx.font = "34px InterBold";
    ctx.fillStyle = "#F4EBDD";
    ctx.fillText(kText, W / 2, blockTop - 40);
    (ctx as unknown as { letterSpacing: string }).letterSpacing = "0px";
  }
  ctx.font = `${size}px Anton`;
  ctx.textAlign = "left";
  lines.forEach((line, li) => {
    const widths = line.map((it) => ctx.measureText(it.s).width);
    let x = W / 2 - (widths.reduce((a, b) => a + b, 0) + space * (line.length - 1)) / 2;
    const yb = blockTop + (li + 1) * lh - size * 0.12;
    line.forEach((it, j) => {
      const r = easeOut(clamp((t - it.w.os + 0.06) / 0.24));
      if (r > 0.01) {
        ctx.globalAlpha = r;
        const grad = ctx.createLinearGradient(0, yb - size * 0.8, 0, yb);
        if (fluted) {
          grad.addColorStop(0, "#FFFFFF");
          grad.addColorStop(0.55, "#D9DDE3");
          grad.addColorStop(1, "#8E949C");
        } else {
          grad.addColorStop(0, "#FFF6E6");
          grad.addColorStop(1, mix(accent, 0.45));
        }
        ctx.fillStyle = grad;
        ctx.shadowColor = fluted ? "rgba(255,255,255,0.25)" : rgba(accent, 0.35);
        ctx.shadowBlur = 26;
        ctx.save();
        ctx.beginPath();
        ctx.rect(x - 10, yb - size * 0.95, widths[j] + 20, size * 1.05);
        ctx.clip();
        ctx.fillText(it.s, x, yb + (1 - r) * size * 0.6);
        ctx.restore();
      }
      x += widths[j] + space;
    });
  });
  ctx.shadowBlur = 0;
  if (g.chip) {
    ctx.globalAlpha = clamp((t - s.start - 0.5) / 0.3);
    ctx.font = "32px InterMedium";
    const tw = ctx.measureText(g.chip).width;
    const cw = tw + 88;
    const cx = W / 2 - cw / 2;
    const cy = blockTop + lines.length * lh + 90;
    ctx.fillStyle = "rgba(20,16,12,0.8)";
    ctx.strokeStyle = rgba(accent, 0.9);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx, cy, cw, 62, 31);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.font = "30px InterBold";
    ctx.textBaseline = "middle";
    ctx.fillText("★", cx + 24, cy + 32);
    ctx.fillStyle = "#fff";
    ctx.font = "32px InterMedium";
    ctx.fillText(g.chip, cx + 62, cy + 32);
  }
  ctx.restore();
  // The accent bar riding the wipe edge (glow scenes; fluted scenes wipe clean).
  for (const p of look.scene === "fluted" ? [] : [reveal < 1 ? reveal : -1, outP > 0 ? hide : -1]) {
    if (p < 0) continue;
    const x = edge(p);
    ctx.save();
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 30;
    ctx.beginPath();
    ctx.moveTo(x - 14, 0);
    ctx.lineTo(x + 14, 0);
    ctx.lineTo(x + 14 - slope, H);
    ctx.lineTo(x - 14 - slope, H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

// ---------- frame: the room blurred and dimmed behind the cut-out speaker, who gets an accent
// rim glow, with a title pinned at the top ----------
export const frameLevel = (s: GShot, t: number) =>
  Math.min(easeOut(clamp((t - s.start) / 0.4)), easeOut(clamp((s.end - t) / 0.4)));

/** Behind the speaker: the room, blurred, darkened and tinted. */
function drawFrameBack(ctx: SKRSContext2D, s: GShot, t: number, accent: string) {
  const p = frameLevel(s, t);
  if (p <= 0) return;
  blurredFrame(ctx, 28, 0.5, rgba(accent, 0.1));
  ctx.save();
  ctx.globalAlpha = p;
  ctx.drawImage(scratch, 0, 0);
  ctx.restore();
}

/** In front: the title, sans with its accent part in the serif. */
function drawFrame(ctx: SKRSContext2D, s: GShot, t: number, accent: string) {
  const g = s.g as Extract<Graphic, { type: "frame" }>;
  const p = frameLevel(s, t);
  if (p <= 0) return;
  ctx.save();
  const title = g.title;
  const acc = g.accent && title.includes(g.accent) ? g.accent : "";
  const [before, after] = acc ? [title.slice(0, title.indexOf(acc)), title.slice(title.indexOf(acc) + acc.length)] : [title, ""];
  const parts = [
    { s: before, f: "76px InterBold", c: "#fff" },
    { s: acc, f: "88px InstrumentSerifItalic", c: accent },
    { s: after, f: "76px InterBold", c: "#fff" },
  ].filter((x) => x.s);
  const widths = parts.map((x) => ((ctx.font = x.f), ctx.measureText(x.s).width));
  let x = W / 2 - widths.reduce((a, b) => a + b, 0) / 2;
  const y = H * 0.13 + (1 - p) * 20;
  ctx.globalAlpha = p;
  ctx.shadowColor = "rgba(0,0,0,0.6)";
  ctx.shadowBlur = 18;
  parts.forEach((pt, k) => {
    ctx.font = pt.f;
    ctx.fillStyle = pt.c;
    ctx.fillText(pt.s, x, y);
    x += widths[k];
  });
  ctx.restore();
}

// ---------- number: a big figure that rolls up, behind the speaker ----------
const meas = createCanvas(10, 10).getContext("2d");
export function numberGeometry(g: Extract<Graphic, { type: "number" }>) {
  meas.font = "100px Anton";
  const w100 = meas.measureText(g.value).width || 1;
  const size = Math.min(340, (W * 0.82 * 100) / w100);
  return { size, width: (w100 * size) / 100, above: size * (g.label ? 0.75 : 0.45), below: size * 0.45, minCy: size * 0.55 + 100 };
}
function drawNumber(ctx: SKRSContext2D, s: GShot, t: number, accent: string) {
  const g = s.g as Extract<Graphic, { type: "number" }>;
  const age = t - s.start;
  const a = clamp(age / 0.15) * clamp((s.end - t) / 0.25);
  if (a <= 0) return;
  const m = /^([^\d]*)([\d,.]+)(.*)$/.exec(g.value.trim());
  let shown = g.value;
  if (m) {
    const target = parseFloat(m[2].replace(/,/g, ""));
    const dec = (m[2].split(".")[1] ?? "").length;
    const v = target * easeOut(clamp(age / 0.9));
    const num = v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    shown = `${m[1]}${m[2].includes(",") || target >= 10000 ? num : num.replace(/,/g, "")}${m[3]}`;
  }
  ctx.save();
  ctx.globalAlpha = a;
  ctx.font = "100px Anton";
  const w100 = ctx.measureText(g.value).width || 1;
  const size = Math.min(340, (W * 0.82 * 100) / w100);
  ctx.font = `${size}px Anton`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const cy = s.cy ?? Math.max(H * (g.position ?? 0.2), size * 0.55 + 100);
  const grad = ctx.createLinearGradient(0, cy - size * 0.5, 0, cy + size * 0.5);
  grad.addColorStop(0, "#FFFFFF");
  grad.addColorStop(1, mix(accent, 0.2));
  ctx.fillStyle = grad;
  ctx.shadowColor = rgba(accent, 0.5);
  ctx.shadowBlur = 40;
  ctx.fillText(shown, W / 2, cy);
  if (g.label) {
    ctx.shadowBlur = 12;
    ctx.shadowColor = "rgba(0,0,0,0.6)";
    (ctx as unknown as { letterSpacing: string }).letterSpacing = "4px";
    ctx.font = "36px InterBold";
    ctx.fillStyle = "#fff";
    ctx.fillText(g.label.toUpperCase(), W / 2, cy - size * 0.62);
  }
  ctx.restore();
}

/** Graphics drawn behind the speaker. */
/** The room replaced: a deep radial gradient in the accent, brightest behind the head. */
export function drawBackdrop(ctx: SKRSContext2D, accent: string) {
  const b = pictureBox();
  ctx.save();
  if (letterboxed()) {
    ctx.beginPath();
    ctx.rect(b.x, b.y, b.w, b.h);
    ctx.clip();
  }
  ctx.fillStyle = mixDark(accent, 0.22);
  ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W * 0.5, H * 0.3, 20, W * 0.5, H * 0.38, H * 0.62);
  g.addColorStop(0, rgba(accent, 0.95));
  g.addColorStop(0.55, rgba(accent, 0.45));
  g.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const v = ctx.createLinearGradient(0, H * 0.6, 0, H);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

export function drawBackGraphics(ctx: SKRSContext2D, shots: GShot[], t: number, accent: string) {
  for (const s of shots) if (s.g.type === "phone" && t >= s.start && t < s.end) drawPhone(ctx, s, t, accent);
  for (const s of shots) if (s.g.type === "frame" && t >= s.start && t < s.end) drawFrameBack(ctx, s, t, accent);
  for (const s of shots) {
    if (t < s.start || t >= s.end) continue;
    if (s.g.type === "waves") drawWaves(ctx, s, t);
    else if (s.g.type === "ribbon") drawRibbon(ctx, s, t, accent);
    else if (s.g.type === "gauge") drawGauge(ctx, s, t);
    else if (s.g.type === "globe") drawGlobe(ctx, s, t);
  }
  for (const s of shots) if (s.g.type === "number" && t >= s.start && t < s.end) drawNumber(ctx, s, t, accent);
}

/** How far a frame lowers the shot at t, in pixels (heads drop below the pinned title). */
export function frameDrop(shots: GShot[], t: number) {
  let lv = 0;
  for (const s of shots) if (s.g.type === "frame" && t >= s.start && t < s.end) lv = Math.max(lv, frameLevel(s, t));
  return lv * H * 0.2;
}

/** Rim glow for the speaker while a frame is up: colour and strength at t. */
export function personGlow(shots: GShot[], t: number, accent: string) {
  const s = shots.find((x) => x.g.type === "frame" && t >= x.start && t < x.end);
  return s ? { color: rgba(accent, 0.85 * frameLevel(s, t)), blur: 46 } : null;
}

/** Graphics drawn in front, in order: frame, quote, title, chip. */
export function drawFrontGraphics(ctx: SKRSContext2D, shots: GShot[], t: number, accent: string) {
  const live = shots.filter((s) => t >= s.start && t < s.end);
  for (const s of live) if (s.g.type === "scene") drawScene(ctx, s, t, accent);
  // Inside a scene the ribbon runs over the backdrop.
  if (live.some((s) => s.g.type === "scene")) for (const s of live) if (s.g.type === "ribbon") drawRibbon(ctx, s, t, accent);
  for (const s of live) {
    if (s.g.type === "chart") drawChart(ctx, s, t, accent);
    else if (s.g.type === "orbit") drawOrbit(ctx, s, t, accent);
    else if (s.g.type === "steps") drawSteps(ctx, s, t);
    else if (s.g.type === "cards") drawCards(ctx, s, t);
    else if (s.g.type === "search") drawSearch(ctx, s, t);
    else if (s.g.type === "button") drawButton(ctx, s, t);
    else if (s.g.type === "note") drawNote(ctx, s, t, accent);
  }
  for (const type of ["frame", "quote", "title", "chip"] as const)
    for (const s of live)
      if (s.g.type === type) {
        if (type === "frame") drawFrame(ctx, s, t, accent);
        else if (type === "quote") drawQuote(ctx, s, t, accent);
        else if (type === "title") drawTitle(ctx, s, t, accent);
        else drawChip(ctx, s, t, accent);
      }
}

export const needsPerson = (gs: Graphic[]) =>
  gs.some((g) => ["number", "frame", "waves", "gauge", "globe", "ribbon", "phone"].includes(g.type));

/** Sound cues for graphics: when each piece lands, with the same timing its drawing uses. */
export function graphicCues(shots: GShot[]): SfxCue[] {
  const cues: SfxCue[] = [];
  for (const s of shots) {
    const g = s.g;
    const span = (lead: number, tail: number) => Math.max(0.6, s.end - s.start - tail) + 0 * lead;
    switch (g.type) {
      case "chip":
        cues.push({ t: s.start + 0.05, kind: "pop" });
        break;
      case "title": {
        cues.push({ t: s.start + 0.1, kind: "whoosh" });
        const k = Math.min(g.kicker ?? 0, s.words.length - 1);
        cues.push({ t: s.words[k].os, kind: "impact", gain: 0.6 });
        break;
      }
      case "quote":
      case "frame":
      case "phone":
        cues.push({ t: s.start + 0.15, kind: "whoosh", gain: 0.8 });
        break;
      case "scene":
        cues.push({ t: s.start + 0.12, kind: "whoosh" }, { t: s.end - 0.12, kind: "whoosh", gain: 0.7 });
        break;
      case "number":
        cues.push({ t: s.start + 0.1, kind: "riser", gain: 0.5 }, { t: s.start + 0.9, kind: "pop" });
        break;
      case "waves":
      case "gauge":
      case "globe":
      case "ribbon":
      case "chart":
        cues.push({ t: s.start + 0.2, kind: "whoosh", gain: 0.5 });
        break;
      case "cards":
        g.items.forEach((_, k) => cues.push({ t: s.start + 0.15 + (span(0, 0.5) * k) / g.items.length, kind: "pop" }));
        break;
      case "orbit":
        g.items.forEach((_, k) => cues.push({ t: s.start + 0.25 + (span(0, 0.6) * k) / g.items.length, kind: "pop", gain: 0.7 }));
        break;
      case "steps":
        g.items.forEach((_, k) =>
          cues.push({ t: s.start + 0.2 + (span(0, 0.6) * k) / Math.max(1, g.items.length - 1), kind: "pop" }),
        );
        break;
      case "note":
        cues.push({ t: s.start + 0.05, kind: "swish", gain: 0.7 });
        g.items.forEach((_, k) => cues.push({ t: s.start + 0.5 + (Math.max(0.6, s.end - s.start - 0.8) * (k + 0.5)) / g.items.length, kind: "click" }));
        break;
      case "search":
        cues.push({ t: s.start, kind: "pop", gain: 0.6 });
        for (let k = 0; k < g.text.length; k += 2) cues.push({ t: s.start + 0.2 + (1.0 * k) / g.text.length, kind: "tick" });
        break;
      case "button":
        cues.push({ t: s.start, kind: "pop", gain: 0.6 }, { t: s.start + 1.12, kind: "click", gain: 1.4 });
        break;
    }
  }
  return cues;
}
