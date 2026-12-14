import { createCanvas, type SKRSContext2D } from "@napi-rs/canvas";
import { fontAlias } from "../fonts.ts";
import { OUT } from "../config.ts";
import type { BigWords } from "../project.ts";
import type { BigWordShot } from "./bigwords.ts";
import { letterboxed, pictureBox } from "./box.ts";

/**
 * Retro look: every key phrase swaps the room for a loud printed pattern (sunburst, target rings,
 * checkerboard, stripes, grid, halftone, flat colour, spotlight) with grain and a vignette, and the
 * key word lands as a chunky condensed title with a 3D extrusion. The speaker stays cut out in front.
 */

const W = OUT.w;
const H = OUT.h;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const easeOut = (x: number) => 1 - (1 - x) ** 3;

const CREAM = "#FFF1D6";
/** Default title face: tall and condensed. Downloaded from Google Fonts on first use. */
export const RETRO_FONT = "Bebas Neue";
type Look = { draw: (ctx: SKRSContext2D, t: number) => void; face: string; depth: string; lead: string };

function sunburst(a: string, b: string) {
  return (ctx: SKRSContext2D, t: number) => {
    ctx.fillStyle = a;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = b;
    const cx = W / 2;
    const cy = H * 0.42;
    const n = 28;
    const rot = t * 0.08;
    for (let k = 0; k < n; k += 2) {
      const a0 = rot + (k / n) * Math.PI * 2;
      const a1 = rot + ((k + 1) / n) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a0) * H * 1.5, cy + Math.sin(a0) * H * 1.5);
      ctx.lineTo(cx + Math.cos(a1) * H * 1.5, cy + Math.sin(a1) * H * 1.5);
      ctx.closePath();
      ctx.fill();
    }
  };
}

function rings(a: string, b: string) {
  return (ctx: SKRSContext2D, t: number) => {
    const step = 78;
    const off = (t * 30) % (step * 2);
    for (let r = H * 1.1 + off; r > 0; r -= step) {
      ctx.fillStyle = Math.round((r - off) / step) % 2 ? a : b;
      ctx.beginPath();
      ctx.arc(W / 2, H * 0.42, r, 0, Math.PI * 2);
      ctx.fill();
    }
  };
}

function checker(a: string, b: string) {
  return (ctx: SKRSContext2D, t: number) => {
    ctx.fillStyle = a;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = b;
    const s = 120;
    const dy = (t * 24) % (s * 2);
    for (let y = -s * 2; y < H + s; y += s)
      for (let x = 0; x < W + s; x += s)
        if ((Math.floor(x / s) + Math.floor(y / s)) % 2 === 0) ctx.fillRect(x, y + dy, s, s);
  };
}

function stripes(cols: string[]) {
  return (ctx: SKRSContext2D, t: number) => {
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-0.5);
    const s = 110;
    const off = (t * 40) % (s * cols.length);
    for (let x = -H * 1.2 - off, k = 0; x < H * 1.2; x += s, k++) {
      ctx.fillStyle = cols[k % cols.length];
      ctx.fillRect(x, -H, s + 1, H * 2);
    }
    ctx.restore();
  };
}

function grid(base: string, line: string) {
  return (ctx: SKRSContext2D) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = line;
    ctx.lineWidth = 2;
    for (let x = 0; x < W; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  };
}

function halftone(base: string, dot: string) {
  return (ctx: SKRSContext2D) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = dot;
    const s = 34;
    for (let y = 0; y < H + s; y += s)
      for (let x = (y / s) % 2 ? s / 2 : 0; x < W + s; x += s) {
        const d = Math.hypot(x - W / 2, y - H * 0.42) / H;
        const r = 3 + 11 * clamp(d * 1.4);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
  };
}

function flat(base: string, light: string) {
  return (ctx: SKRSContext2D) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W / 2, H * 0.38, 20, W / 2, H * 0.4, H * 0.6);
    g.addColorStop(0, light);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  };
}

const LOOKS: Look[] = [
  { draw: flat("#2846B8", "rgba(120,170,255,0.4)"), face: "#F2B23C", depth: "#0E1C50", lead: CREAM },
  { draw: grid("#1E6A3A", "rgba(255,255,255,0.08)"), face: "#F1E3C8", depth: "#0B2A16", lead: CREAM },
  { draw: flat("#123D24", "rgba(90,200,120,0.25)"), face: "#F1E3C8", depth: "#06150C", lead: CREAM },
  { draw: stripes(["#C8322B", "#F2B23C", "#F1E3C8", "#2B4BB5"]), face: "#C8322B", depth: "#F1E3C8", lead: "#1C1C1C" },
  { draw: checker("#F1E3C8", "#C8322B"), face: "#2B4BB5", depth: "#0E1C50", lead: "#1C1C1C" },
  { draw: flat("#EDE3CF", "rgba(255,255,255,0.5)"), face: "#C8322B", depth: "#4F120D", lead: "#1C1C1C" },
  { draw: flat("#0A0606", "rgba(220,40,30,0.55)"), face: "#F2B23C", depth: "#5A1410", lead: CREAM },
  { draw: flat("#C42E26", "rgba(255,140,90,0.35)"), face: "#F1E3C8", depth: "#4F120D", lead: CREAM },
  { draw: sunburst("#E5662A", "#F2B23C"), face: "#C42E26", depth: "#4F120D", lead: CREAM },
  { draw: rings("#C8322B", "#F1E3C8"), face: "#F4C542", depth: "#6E1A13", lead: "#1C1C1C" },
  { draw: halftone("#E2457A", "#B42452"), face: "#F7D54A", depth: "#6E1A13", lead: CREAM },
  { draw: rings("#2B4BB5", "#F1E3C8"), face: "#F4C542", depth: "#0E1C50", lead: "#1C1C1C" },
];

// Grain: a noise tile drawn at a random offset each frame.
const noise = createCanvas(256, 256);
{
  const n = noise.getContext("2d");
  const img = n.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 20;
  }
  n.putImageData(img, 0, 0);
}

function finish(ctx: SKRSContext2D, t: number) {
  // Grain: coarse (drawn at 2x) and refreshed 8 times a second like film flicker, which also keeps
  // the file small: noise that changes every frame is the most expensive thing to encode.
  const step = Math.floor(t * 8);
  const ox = Math.floor((Math.sin(step * 91.7) * 0.5 + 0.5) * 512);
  const oy = Math.floor((Math.cos(step * 57.3) * 0.5 + 0.5) * 512);
  for (let y = -oy; y < H; y += 512) for (let x = -ox; x < W; x += 512) ctx.drawImage(noise, x, y, 512, 512);
  const v = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.28, W / 2, H * 0.45, H * 0.75);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,0.6)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}

export function drawRetro(ctx: SKRSContext2D, shot: BigWordShot, index: number, t: number, bw: BigWords) {
  const look = LOOKS[index % LOOKS.length];
  const b = pictureBox();
  ctx.save();
  if (letterboxed()) {
    ctx.beginPath();
    ctx.rect(b.x, b.y, b.w, b.h);
    ctx.clip();
  }
  look.draw(ctx, t);
  finish(ctx, t);
  const cy = shot.cy ?? b.y + b.h * bw.position;
  const font = fontAlias(bw.font) ?? fontAlias(RETRO_FONT) ?? "Anton";
  // Lead-in: small italic serif above, word by word.
  if (shot.lead.length) {
    ctx.font = "64px InstrumentSerifItalic";
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    const txt = shot.lead.map((l) => l.text).join(" ");
    ctx.globalAlpha = clamp((t - shot.lead[0].at + 0.05) / 0.15);
    ctx.fillStyle = look.lead;
    ctx.fillText(txt, W / 2, cy - (letterboxed() ? 100 : 140));
    ctx.globalAlpha = 1;
  }
  const r = easeOut(clamp((t - shot.key) / 0.22));
  if (r > 0) {
    ctx.font = `100px ${font}`;
    const w100 = ctx.measureText(shot.text).width || 1;
    const size = Math.min(letterboxed() ? 170 : 230, (b.w * 0.84 * 100) / w100);
    const s = 1.3 - 0.3 * r;
    ctx.translate(W / 2, cy);
    ctx.scale(s, s);
    ctx.globalAlpha = r;
    ctx.font = `${size}px ${font}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const depth = Math.round(size * 0.06);
    ctx.fillStyle = look.depth;
    for (let k = depth; k > 0; k--) ctx.fillText(shot.text, k, k);
    ctx.fillStyle = look.face;
    ctx.fillText(shot.text, 0, 0);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.strokeText(shot.text, 0, 0);
  }
  ctx.restore();
}
