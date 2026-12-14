import { randomBytes } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, rename, stat, writeFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import { PROJECTS_DIR } from "./config.ts";
import { type Framing, autoFraming } from "./framing.ts";
import { type MediaInfo, probe } from "./media.ts";
import { type Range, normalize, srcToOut, totalLength } from "./timeline.ts";
import type { Word } from "./transcribe.ts";
import { timelineView } from "./view.ts";

export type CaptionStyle = "bold" | "clean" | "karaoke" | "minimal" | "serif" | "pill" | "build" | "stack" | "block" | "tag" | "page";
export type Captions = {
  style: CaptionStyle;
  accent: string;
  /** Vertical centre of the captions, 0 = top, 1 = bottom. */
  position: number;
  uppercase: boolean;
  wordsPerLine: number;
  /** Word ids to set as the accent word (serif, pill, build). Unset: picked automatically. */
  keywords?: number[];
  /** Colour of the word being said (designed styles). Unset: yellow. null: no highlight. */
  highlight?: string | null;
  /** Google Fonts spec for the line, e.g. "Montserrat:700". Unset: the style's own font. */
  font?: string;
  /** Google Fonts spec for the accent word, e.g. "Playfair Display:700italic". */
  accentFont?: string;
};

export type BigWords = {
  /** Word ids to show big, behind the speaker. Optional display text overrides the spoken word. */
  items: { i: number; text?: string }[];
  color: string;
  /** Vertical centre of the big word, 0 = top, 1 = bottom. */
  position: number;
  /** block: giant condensed uppercase. glow: bold lowercase with glow and a streak entrance. */
  look?: "block" | "glow" | "marquee" | "retro";
  /** Google Fonts spec for the key word, e.g. "Bebas Neue". Unset: the look's own font. */
  font?: string;
  /** Keep the asked position even where the head covers the word (it sits behind on purpose). */
  overlap?: boolean;
  /** Glow look: the words before the key word type in small above it. */
  leadIn?: boolean;
  /** Glow look: blur the whole frame between sections. */
  transitions?: boolean;
};

/** Colour grade and accent colour shared by every graphic. */
export type Theme = {
  preset: ThemePreset;
  accent: string;
  /** Replace the room behind the speaker with the theme colour. */
  backdrop?: boolean;
  /** A colour grade of its own, in place of the preset's. */
  grade?: GradeName;
};
export type GradeName = "none" | "natural" | "warm" | "cool" | "cinematic" | "mono" | "vivid" | "matte" | "moody";

/**
 * Camera moves on the speaker shot, from one word to another. punch: an instant jump in (a jump
 * cut feel) held to the last word; push: a slow push in across the words.
 */
export type Zoom = { from: number; to: number; scale: number; move: "punch" | "push" };

export type EffectKind = "whoosh" | "swish" | "impact" | "pop" | "click" | "tick" | "riser";
export type ThemePreset = "none" | "gold" | "cobalt" | "violet" | "wine" | "silver" | "lime" | "film";

/** Graphics tied to the words they belong to (word ids are transcript indexes). */
export type Graphic =
  | { type: "chip"; at: number; text: string; place?: "top" | "beside" | "low" }
  | { type: "quote"; from: number; to: number; accents?: number[] }
  | { type: "title"; from: number; to: number; kicker?: number; chip?: string; until?: number }
  | { type: "waves"; from: number; to: number }
  | { type: "steps"; from: number; to: number; items: string[] }
  | { type: "scene"; from: number; to: number }
  | { type: "phone"; from: number; to: number; title: string; kicker?: string }
  | { type: "chart"; from: number; to: number; trend: "up" | "down" }
  | { type: "orbit"; from: number; to: number; items: string[] }
  | { type: "ribbon"; from: number; to: number }
  | { type: "cards"; from: number; to: number; items: string[] }
  | { type: "search"; at: number; text: string }
  | { type: "button"; at: number; text: string }
  | { type: "note"; from: number; to: number; title: string; items: string[] }
  | { type: "gauge"; from: number; to: number }
  | { type: "globe"; from: number; to: number }
  | { type: "frame"; from: number; to: number; title: string; accent?: string }
  | { type: "number"; at: number; value: string; label?: string; position?: number };

/** A checklist: each item's card appears just before it is said and ticks when it is. */
export type ListLayer = { items: { i: number; text?: string }[]; position: number };

type Snapshot = {
  label: string;
  segments: Range[];
  captions: Captions | null;
  bigWords?: BigWords | null;
  lists?: ListLayer[];
  framing?: Framing;
  theme?: Theme;
  graphics?: Graphic[];
  zooms?: Zoom[];
  sound?: Sound | null;
  collage?: Collage | null;
};

/** One collage scene: a headline with a paper tag, over cut-out photos on a paper page. Image fields hold prepared file paths. */
export type CollageScene = {
  seconds: number;
  big: string;
  tag?: string;
  sub?: string;
  subTag?: boolean;
  panel?: "paper" | "sky" | "night";
  clouds?: boolean;
  hero?: string;
  strips?: string[];
  card?: string;
  map?: string;
  row?: { img: string; label?: string; chip?: string; value?: number }[];
  icons?: { img: string; count: number; chip?: string; label?: string };
  pie?: { value: number; label: string };
  timeline?: { from: string; to: string; label?: string };
  chips?: { text: string; x: number; y: number }[];
  extras?: { img: string; x: number; y: number; w: number; rot?: number }[];
};
export type Collage = { scenes: CollageScene[] };

/** Music bed and sound effects. music: a preset name, a file path, or null for none. */
export type Sound = {
  music: string | null;
  musicVolume: number;
  sfx: boolean;
  sfxVolume: number;
  /** Effects placed on words, on top of the automatic ones. */
  effects?: { at: number; kind: EffectKind }[];
};

export type Project = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  source: { path: string; mtimeMs: number } & MediaInfo;
  words: Word[] | null;
  silences: Range[] | null;
  segments: Range[];
  captions: Captions | null;
  bigWords?: BigWords | null;
  lists?: ListLayer[];
  framing?: Framing;
  theme?: Theme;
  graphics?: Graphic[];
  zooms?: Zoom[];
  sound?: Sound | null;
  collage?: Collage | null;
  /** Exported files, oldest first. */
  exports?: string[];
  history: Snapshot[];
};

export const projectDir = (id: string) => join(PROJECTS_DIR, id);

export async function createProject(path: string, name?: string): Promise<Project> {
  if (!existsSync(path)) throw new Error(`No file at ${path}`);
  const info = await probe(path);
  const st = await stat(path);
  const slug = (name ?? basename(path, extname(path)))
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 32) || "clip";
  const id = `${slug}-${randomBytes(3).toString("hex")}`;
  const now = new Date().toISOString();
  const p: Project = {
    id,
    name: name ?? basename(path, extname(path)),
    createdAt: now,
    updatedAt: now,
    source: { path, mtimeMs: st.mtimeMs, ...info },
    words: null,
    silences: null,
    segments: normalize([{ start: 0, end: info.duration }], info.fps, info.duration),
    captions: null,
    framing: await autoFraming(path, info),
    history: [],
  };
  await mkdir(projectDir(id), { recursive: true });
  await saveProject(p);
  return p;
}

export async function loadProject(id: string): Promise<Project> {
  const file = join(projectDir(id), "project.json");
  if (!existsSync(file)) throw new Error(`No project "${id}". Call list_projects to see them, or open_clip to start one.`);
  return JSON.parse(await readFile(file, "utf8")) as Project;
}

export async function saveProject(p: Project) {
  p.updatedAt = new Date().toISOString();
  const file = join(projectDir(p.id), "project.json");
  await writeFile(file + ".tmp", JSON.stringify(p, null, 1));
  await rename(file + ".tmp", file);
  // What apps draw: the tracks on the edited timeline.
  const view = join(projectDir(p.id), "timeline.json");
  await writeFile(view + ".tmp", JSON.stringify(timelineView(p)));
  await rename(view + ".tmp", view);
}

export async function listProjects(): Promise<Project[]> {
  if (!existsSync(PROJECTS_DIR)) return [];
  const ids = await readdir(PROJECTS_DIR);
  const out: Project[] = [];
  for (const id of ids) {
    try {
      out.push(await loadProject(id));
    } catch {}
  }
  return out.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

/** Call before changing the edit, so undo can restore it. */
export function remember(p: Project, label: string) {
  p.history.push({
    label,
    segments: structuredClone(p.segments),
    captions: structuredClone(p.captions),
    bigWords: structuredClone(p.bigWords ?? null),
    framing: structuredClone(p.framing),
    lists: structuredClone(p.lists ?? []),
    theme: structuredClone(p.theme),
    graphics: structuredClone(p.graphics ?? []),
    zooms: structuredClone(p.zooms ?? []),
    sound: structuredClone(p.sound ?? null),
    collage: structuredClone(p.collage ?? null),
  });
  if (p.history.length > 50) p.history.shift();
}

export function undo(p: Project): string | null {
  const last = p.history.pop();
  if (!last) return null;
  p.segments = last.segments;
  p.captions = last.captions;
  p.bigWords = last.bigWords ?? null;
  if (last.framing) p.framing = last.framing;
  p.lists = last.lists ?? [];
  p.theme = last.theme;
  p.graphics = last.graphics ?? [];
  p.zooms = last.zooms ?? [];
  p.sound = last.sound ?? null;
  p.collage = last.collage ?? null;
  return last.label;
}

export type OutWord = Word & { os: number; oe: number };

/** Words still in the edit, with their times on the output timeline. */
export function keptWords(p: Project): OutWord[] {
  const out: OutWord[] = [];
  for (const w of p.words ?? []) {
    const mid = (w.start + w.end) / 2;
    let acc = 0;
    for (const s of p.segments) {
      if (mid >= s.start && mid <= s.end) {
        out.push({ ...w, os: acc + Math.max(w.start, s.start) - s.start, oe: acc + Math.min(w.end, s.end) - s.start });
        break;
      }
      acc += s.end - s.start;
    }
  }
  return out;
}

export const fmt = (t: number) => {
  const m = Math.floor(t / 60);
  return `${m}:${(t - m * 60).toFixed(1).padStart(4, "0")}`;
};

/** Splits source words into phrases at pauses, sentence ends, or 14 words. */
export function phrases(words: Word[]): Word[][] {
  const out: Word[][] = [];
  let cur: Word[] = [];
  words.forEach((w, k) => {
    cur.push(w);
    const next = words[k + 1];
    if (!next || next.start - w.end >= 0.35 || /[.?!]$/.test(w.text) || cur.length >= 14) {
      out.push(cur);
      cur = [];
    }
  });
  return out;
}

export function summary(p: Project): string {
  const cap =
    (p.captions ? `${p.captions.style} captions` : "no captions") +
    (p.bigWords?.items.length ? `, ${p.bigWords.items.length} big words (${p.bigWords.look ?? "block"})` : "") +
    (p.lists?.length ? `, ${p.lists.length} list${p.lists.length > 1 ? "s" : ""}` : "") +
    (p.graphics?.length ? `, ${p.graphics.length} graphic${p.graphics.length > 1 ? "s" : ""}` : "") +
    (p.zooms?.length ? `, ${p.zooms.length} zoom${p.zooms.length > 1 ? "s" : ""}` : "") +
    (p.theme && p.theme.preset !== "none" ? `, ${p.theme.preset} theme` : "") +
    (p.theme?.grade && p.theme.grade !== "none" ? `, ${p.theme.grade} grade` : "") +
    (p.collage?.scenes.length ? `, collage of ${p.collage.scenes.length} scenes` : "") +
    (p.sound ? `, ${p.sound.music ? `music (${p.sound.music.includes("/") ? "own file" : p.sound.music})` : "no music"}${p.sound.sfx ? " + sound effects" : ""}${p.sound.effects?.length ? ` (${p.sound.effects.length} placed)` : ""}` : "");
  return `Project ${p.id} ("${p.name}"): source ${p.source.duration.toFixed(1)}s, ` +
    `edited ${totalLength(p.segments).toFixed(1)}s in ${p.segments.length} piece${p.segments.length === 1 ? "" : "s"}, ${cap}.`;
}

/**
 * The transcript as the model sees it: phrases with stable word ids (w12) and output times.
 * Cut words are shown in [-brackets-], pauses between phrases are marked.
 */
export function transcriptText(p: Project): string {
  if (!p.words) return "Not transcribed yet: call transcribe first.";
  const kept = new Map(keptWords(p).map((w) => [w.i, w]));
  const lines = [summary(p), "Times are on the edited timeline. Word ids stay the same after cuts.", ""];
  let prevEnd: Word | null = null;
  for (const ph of phrases(p.words)) {
    const first = ph[0];
    const last = ph[ph.length - 1];
    if (prevEnd) {
      const gap = first.start - prevEnd.end;
      if (gap >= 0.4) {
        const a = srcToOut(p.segments, prevEnd.end);
        const b = srcToOut(p.segments, first.start);
        const cut = a == null || b == null || b - a < gap - 0.15;
        lines.push(`        · pause ${gap.toFixed(1)}s${cut ? " (cut)" : ""}`);
      }
    }
    const keptHere = ph.filter((w) => kept.has(w.i));
    const at = keptHere.length ? fmt(kept.get(keptHere[0].i)!.os) : "  cut ";
    const text = ph.map((w) => (kept.has(w.i) ? w.text : `[-${w.text}-]`)).join(" ");
    lines.push(`${at.padStart(6)}  w${first.i}–w${last.i}  ${text}`);
    prevEnd = last;
  }
  return lines.join("\n");
}

export { totalLength };
