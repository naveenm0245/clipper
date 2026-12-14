import type { Graphic, Project } from "./project.ts";
import { srcToOut, totalLength } from "./timeline.ts";

/**
 * What an app shows of a project: its tracks laid out on the edited timeline, in seconds.
 * Written next to project.json on every save (timeline.json), so the desktop app can draw a
 * timeline without knowing how the edit is stored.
 */
export type Clip = { t0: number; t1: number; label: string };
export type TimelineView = {
  id: string;
  name: string;
  updatedAt: string;
  duration: number;
  source: string;
  kind: "footage" | "collage";
  captions: Clip[];
  graphics: Clip[];
  video: (Clip & { src0: number; src1: number })[];
  music: Clip | null;
  exports: string[];
};

const GRAPHIC_NAMES: Record<Graphic["type"], string> = {
  chip: "Chip",
  quote: "Quote",
  title: "Title",
  waves: "Waves",
  steps: "Steps",
  scene: "Scene",
  phone: "Phone",
  chart: "Chart",
  orbit: "Orbit",
  ribbon: "Ribbon",
  cards: "Cards",
  search: "Search",
  button: "Button",
  note: "Note",
  gauge: "Gauge",
  globe: "Globe",
  frame: "Frame",
  number: "Number",
};

export function timelineView(p: Project): TimelineView {
  const duration = totalLength(p.segments);
  const words = new Map((p.words ?? []).map((w) => [w.i, w]));
  // A word's place on the edited timeline, or null if it was cut.
  const at = (i: number): { t0: number; t1: number } | null => {
    const w = words.get(i);
    if (!w) return null;
    const t0 = srcToOut(p.segments, w.start);
    const t1 = srcToOut(p.segments, w.end);
    return t0 == null || t1 == null ? null : { t0, t1: Math.max(t1, t0 + 0.05) };
  };
  const span = (from: number, to: number, label: string): Clip | null => {
    const a = at(from);
    const b = at(to);
    return a && b ? { t0: a.t0, t1: Math.max(b.t1, a.t0 + 0.3), label } : null;
  };

  // Video: the kept pieces back to back, or one clip per collage scene.
  const video: TimelineView["video"] = [];
  if (p.collage?.scenes.length) {
    let t = 0;
    for (const s of p.collage.scenes) {
      video.push({ t0: t, t1: t + s.seconds, src0: t, src1: t + s.seconds, label: s.big });
      t += s.seconds;
    }
  } else {
    let t = 0;
    for (const s of p.segments) {
      const len = s.end - s.start;
      video.push({ t0: t, t1: t + len, src0: s.start, src1: s.end, label: p.name });
      t += len;
    }
  }

  // Captions: one clip per kept word, grouped into lines the way they read.
  const captions: Clip[] = [];
  if (p.captions && p.words) {
    const per = Math.max(1, p.captions.wordsPerLine);
    let line: { t0: number; t1: number; words: string[] } | null = null;
    for (const w of p.words) {
      const pos = at(w.i);
      if (!pos) continue;
      if (line && (line.words.length >= per || pos.t0 - line.t1 > 0.6)) {
        captions.push({ t0: line.t0, t1: line.t1, label: line.words.join(" ") });
        line = null;
      }
      if (!line) line = { t0: pos.t0, t1: pos.t1, words: [] };
      line.words.push(w.text.trim());
      line.t1 = pos.t1;
    }
    if (line) captions.push({ t0: line.t0, t1: line.t1, label: line.words.join(" ") });
  }

  // Graphics: big words, lists and graphics, each where its words are said.
  const graphics: Clip[] = [];
  for (const b of p.bigWords?.items ?? []) {
    const pos = at(b.i);
    if (pos) graphics.push({ t0: pos.t0, t1: pos.t0 + 1.2, label: (b.text ?? words.get(b.i)?.text ?? "").trim() });
  }
  for (const l of p.lists ?? []) {
    const first = l.items[0];
    const last = l.items[l.items.length - 1];
    const c = first && last ? span(first.i, last.i, "Checklist") : null;
    if (c) graphics.push(c);
  }
  for (const g of p.graphics ?? []) {
    const name = "text" in g ? g.text : "title" in g ? g.title : "value" in g ? g.value : GRAPHIC_NAMES[g.type];
    const c = "at" in g ? (at(g.at) ? { ...at(g.at)!, t1: at(g.at)!.t0 + 1.5, label: name } : null) : span(g.from, g.to, name);
    if (c) graphics.push(c);
  }
  for (const z of p.zooms ?? []) {
    const c = span(z.from, z.to, `${z.move === "push" ? "Push" : "Zoom"} ${z.scale}×`);
    if (c) graphics.push(c);
  }
  graphics.sort((a, b) => a.t0 - b.t0);

  const music = p.sound?.music
    ? { t0: 0, t1: duration, label: p.sound.music.includes("/") ? p.sound.music.split("/").pop()! : `${p.sound.music} music` }
    : null;

  return {
    id: p.id,
    name: p.name,
    updatedAt: p.updatedAt,
    duration,
    source: p.source.path,
    kind: p.collage ? "collage" : "footage",
    captions,
    graphics,
    video,
    music,
    exports: p.exports ?? [],
  };
}
