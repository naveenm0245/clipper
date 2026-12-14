import { type Canvas, type SKRSContext2D, createCanvas } from "@napi-rs/canvas";
import { OUT } from "../config.ts";
import type { ListLayer, OutWord } from "../project.ts";

type Item = { text: string; at: number };
export type ListShot = { items: Item[]; start: number; end: number; position: number };

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const easeOutBack = (x: number) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);

export function listShots(lists: ListLayer[], words: OutWord[]): ListShot[] {
  const byId = new Map(words.map((w) => [w.i, w]));
  return lists
    .map((l) => {
      const items = l.items
        .map((it) => ({ w: byId.get(it.i), text: it.text }))
        .filter((x): x is { w: OutWord; text: string | undefined } => !!x.w)
        .sort((a, b) => a.w.os - b.w.os)
        .map(({ w, text }) => ({ text: (text ?? w.text).replace(/[.,!?;:"“”]+/g, ""), at: w.os }));
      if (!items.length) return null;
      return { items, start: items[0].at - 0.5, end: items[items.length - 1].at + 2.2, position: l.position };
    })
    .filter((x): x is ListShot => !!x);
}

let glass: { c: Canvas; ctx: SKRSContext2D } | null = null;

/** Frosted card: blurs what is behind it, then a dark tint and a thin light edge. */
function card(ctx: SKRSContext2D, x: number, y: number, w: number, h: number, r: number, alpha: number) {
  const pad = 40;
  if (!glass) {
    const c = createCanvas(OUT.w, 400);
    glass = { c, ctx: c.getContext("2d") };
  }
  const g = glass.ctx;
  g.clearRect(0, 0, glass.c.width, glass.c.height);
  g.filter = "blur(18px)";
  g.drawImage(ctx.canvas, x - pad, y - pad, w + pad * 2, h + pad * 2, 0, 0, w + pad * 2, h + pad * 2);
  g.filter = "none";
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.clip();
  ctx.drawImage(glass.c, 0, 0, w + pad * 2, h + pad * 2, x - pad, y - pad, w + pad * 2, h + pad * 2);
  ctx.fillStyle = "rgba(14,14,18,0.5)";
  ctx.fillRect(x, y, w, h);
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "rgba(255,255,255,0.32)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x + 1, y + 1, w - 2, h - 2, r);
  ctx.stroke();
  ctx.restore();
}

export function drawLists(ctx: SKRSContext2D, shots: ListShot[], t: number) {
  for (const shot of shots) {
    if (t < shot.start || t >= shot.end) continue;
    const fade = clamp((shot.end - t) / 0.25);
    const w = OUT.w * 0.72;
    const h = 104;
    const gap = 20;
    const x = (OUT.w - w) / 2;
    const y0 = OUT.h * shot.position;
    shot.items.forEach((it, k) => {
      const appear = easeOut(clamp((t - (it.at - 0.5)) / 0.28));
      if (appear <= 0) return;
      const y = y0 + k * (h + gap) + (1 - appear) * 30;
      const a = appear * fade;
      card(ctx, x, y, w, h, 26, a);
      // Tick: an empty circle that fills and checks when the word is said.
      const cxr = x + 58;
      const cyr = y + h / 2;
      const done = clamp((t - it.at) / 0.22);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.arc(cxr, cyr, 22, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      ctx.fill();
      if (done > 0) {
        const s = easeOutBack(done);
        ctx.translate(cxr, cyr);
        ctx.scale(s, s);
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fillStyle = "#3D8BFF";
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(-10, 1);
        ctx.lineTo(-3, 9);
        ctx.lineTo(11, -8);
        ctx.stroke();
      }
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = a;
      ctx.font = "44px InterBold";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fff";
      ctx.fillText(it.text, x + 104, cyr + 2);
      ctx.restore();
    });
  }
}
