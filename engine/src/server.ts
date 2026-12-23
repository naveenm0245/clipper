#!/usr/bin/env bun
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ensureFont } from "./fonts.ts";
import { GRADES, THEMES, accentOf } from "./render/theme.ts";
import { MARQUEE_FONT } from "./render/bigwords.ts";
import { RETRO_FONT } from "./render/retro.ts";
import { MUSIC_PRESETS } from "./render/sound.ts";
import type { CollageScene, EffectKind, GradeName, Graphic, ThemePreset } from "./project.ts";
import { COLLAGE_FONTS, collageLength } from "./render/collage.ts";
import { findImages, paperSource, prepareImage } from "./collage.ts";
import { probe } from "./media.ts";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { z } from "zod";
import { APP_NAME, DATA_DIR, OUTPUT_DIR, VERSION } from "./config.ts";
import { log, run } from "./exec.ts";
import { listStyles, styleGuide } from "./styles.ts";
import { autoFraming } from "./framing.ts";
import { detectSilences, extractWav } from "./media.ts";
import {
  type Captions,
  type Project,
  createProject,
  fmt,
  keptWords,
  listProjects,
  loadProject,
  projectDir,
  remember,
  saveProject,
  summary,
  transcriptText,
  undo,
} from "./project.ts";
import { autoPick } from "./render/bigwords.ts";
import { CAPTION_DEFAULTS } from "./render/captions.ts";
import { contactSheet, defaultLookTimes, renderVideo } from "./render/render.ts";
import { type Range, normalize, subtract, totalLength } from "./timeline.ts";
import { tightenWords, transcribe } from "./transcribe.ts";

const text = (t: string): CallToolResult => ({ content: [{ type: "text", text: t }] });
const fail = (e: unknown): CallToolResult => ({
  isError: true,
  content: [{ type: "text", text: e instanceof Error ? e.message : String(e) }],
});
const expand = (p: string) => resolve(p.replace(/^~(?=$|\/)/, homedir()));

/** Wraps a tool body so errors come back to the model as readable text. */
function tool<A>(fn: (args: A) => Promise<CallToolResult>) {
  return async (args: A) => {
    try {
      return await fn(args);
    } catch (e) {
      log("tool error", e);
      return fail(e);
    }
  };
}

const server = new McpServer(
  { name: "reel-engine", version: VERSION },
  {
    instructions: `${APP_NAME} edits talking-head clips into finished vertical shorts (1080x1920 MP4) on this computer.
Usual order: open_clip, transcribe, then ask the person once whether to cut pauses and repeated takes (unless they already said), cut, set_captions, look at the stills and fix what looks wrong, export.
The transcript shows phrases with word ids (w12). Ids never change after cuts, so use them in cut.remove_words.
A repeated take is the same sentence said twice in a row: keep the last, cleanest one and remove the earlier ones.
Times in look are seconds on the edited timeline. Always look before export.
When the person names a style (Billboard, Layercut, Spiral, Eclipse, Aurora, Explainer, Retro, Wine, Vox Collage), call style_guide first and follow it. If they give no clip path, call choose_file.`,
  },
);

const projectArg = z.string().describe("Project id from open_clip or list_projects");

server.registerTool(
  "open_clip",
  {
    title: "Open a clip",
    description: "Starts a project from a video file on this computer. Returns the project id used by every other tool.",
    inputSchema: {
      path: z.string().describe("Path to the video, e.g. ~/Desktop/take1.mov"),
      name: z.string().optional().describe("Short name for the project and the exported file"),
    },
  },
  tool(async ({ path, name }: { path: string; name?: string }) => {
    const abs = expand(path);
    if (!existsSync(abs)) throw new Error(`No file at ${abs}. Check the path.`);
    const p = await createProject(abs, name);
    const s = p.source;
    const f = p.framing;
    const framed =
      f && (f.x !== 0.5 || f.y !== 0.5)
        ? `\nNot 9:16, so it is cropped around the speaker's face (${Math.round(f.x * 100)}% across). Change it with set_framing if a still looks off.`
        : "";
    return text(
      `${summary(p)}\nVideo ${s.width}x${s.height} at ${s.fps} fps, ${s.hasAudio ? "with" : "no"} sound.${framed}\nNext: transcribe.`,
    );
  }),
);

server.registerTool(
  "transcribe",
  {
    title: "Transcribe",
    description: "Reads the words in the clip on this computer (word-level timing) and finds the pauses. Returns the transcript.",
    inputSchema: { project: projectArg },
  },
  tool(async ({ project }: { project: string }) => {
    const p = await loadProject(project);
    if (!p.source.hasAudio) throw new Error("This clip has no sound, so there is nothing to transcribe.");
    const dir = projectDir(p.id);
    const wav = join(dir, "audio.wav");
    await extractWav(p.source.path, wav);
    const silences = await detectSilences(wav);
    const words = await transcribe(wav, join(dir, "whisper"));
    p.words = tightenWords(words, silences);
    p.silences = silences;
    await saveProject(p);
    return text(transcriptText(p));
  }),
);

server.registerTool(
  "get_transcript",
  {
    title: "Get transcript",
    description: "The transcript of the current edit: phrases with word ids and times, cut words in [-brackets-], pauses marked.",
    inputSchema: { project: projectArg },
  },
  tool(async ({ project }: { project: string }) => text(transcriptText(await loadProject(project)))),
);

/** Quiet stretches to remove, leaving a short breath on each side. */
function pauseCuts(p: Project, minPause: number): Range[] {
  const words = p.words ?? [];
  const pad = 0.09;
  const cuts: Range[] = [];
  for (const s of p.silences ?? []) {
    if (s.end - s.start >= minPause) cuts.push({ start: s.start + pad, end: s.end - pad });
  }
  for (let k = 0; k + 1 < words.length; k++) {
    const gap = words[k + 1].start - words[k].end;
    if (gap >= minPause) cuts.push({ start: words[k].end + pad, end: words[k + 1].start - pad });
  }
  if (words.length) {
    cuts.push({ start: 0, end: Math.max(0, words[0].start - 0.15) });
    cuts.push({ start: words[words.length - 1].end + 0.35, end: p.source.duration + 1 });
  }
  // Never cut through a word.
  return cuts
    .filter((c) => c.end - c.start > 0.05)
    .filter((c) => !words.some((w) => c.start < w.end - 0.02 && c.end > w.start + 0.02));
}

const wordRange = z.union([
  z.string().describe('Word ids like "w12-w20" or "w7"'),
  z.object({ from: z.number().int(), to: z.number().int() }),
]);

server.registerTool(
  "cut",
  {
    title: "Cut",
    description:
      "Removes parts of the clip. keep_words keeps only the given word ranges and cuts everything else (a highlight from a long video; applied first, so other cuts still work inside it). remove_pauses cuts dead air (keeps a short breath). remove_words cuts words by id, e.g. an earlier repeated take, a false start or a filler (um, uh). restore_all undoes every cut. Returns the new transcript.",
    inputSchema: {
      project: projectArg,
      remove_pauses: z.boolean().optional(),
      min_pause: z.number().min(0.2).max(3).optional().describe("Shortest pause to cut, seconds (default 0.35)"),
      remove_words: z.array(wordRange).optional(),
      keep_words: z.array(wordRange).optional().describe("Keep only these ranges, in order, e.g. [\"w840-w1012\"]"),
      restore_all: z.boolean().optional(),
    },
  },
  tool(
    async (a: {
      project: string;
      remove_pauses?: boolean;
      min_pause?: number;
      remove_words?: (string | { from: number; to: number })[];
      keep_words?: (string | { from: number; to: number })[];
      restore_all?: boolean;
    }) => {
      const p = await loadProject(a.project);
      if (!p.words && (a.remove_pauses || a.remove_words || a.keep_words)) throw new Error("Transcribe first.");
      const before = totalLength(p.segments);
      remember(p, "cut");
      const { fps, duration } = p.source;
      if (a.restore_all) p.segments = normalize([{ start: 0, end: duration }], fps, duration);
      let segs = p.segments;
      if (a.keep_words?.length) {
        const all = p.words!;
        const keep = a.keep_words
          .map((r) => {
            const [from, to] = readRange(r, all.length);
            const next = all[to + 1];
            return { start: Math.max(0, all[from].start - 0.08), end: next ? Math.min(next.start - 0.02, all[to].end + 0.25) : all[to].end + 0.3 };
          })
          .sort((x, y) => x.start - y.start);
        // Cut every gap between the kept ranges, and before the first and after the last.
        let at = 0;
        for (const k of keep) {
          if (k.start > at) segs = subtract(segs, { start: at, end: k.start });
          at = Math.max(at, k.end);
        }
        segs = subtract(segs, { start: at, end: duration + 1 });
      }
      if (a.remove_pauses) for (const c of pauseCuts(p, a.min_pause ?? 0.35)) segs = subtract(segs, c);
      const words = p.words ?? [];
      for (const r of a.remove_words ?? []) {
        const [from, to] = readRange(r, words.length);
        const next = words[to + 1];
        const end = next ? next.start - 0.05 : words[to].end + 0.1;
        segs = subtract(segs, { start: words[from].start - 0.03, end: Math.max(end, words[to].end) });
      }
      p.segments = normalize(segs, fps, duration);
      if (!p.segments.length) throw new Error("That would cut the whole clip. Nothing changed.");
      await saveProject(p);
      const after = totalLength(p.segments);
      return text(`Cut ${(before - after).toFixed(1)}s.\n\n${transcriptText(p)}`);
    },
  ),
);

server.registerTool(
  "set_captions",
  {
    title: "Captions",
    description:
      "Word-by-word captions from the transcript. Designed styles: serif (clean sans line, one keyword per line in large gold italic serif; premium, the default choice), pill (small condensed uppercase in a dark rounded pill, keyword in gold), build (sentence case, words fade and sharpen in as they are said, no plate), stack (small tracked uppercase line with the key phrase below in a big gold italic serif; the most editorial), block (2-3 white words pop in, the keyword in serif italic on a glowing accent block; for the marquee look), page (the explainer look: the frame becomes a cream page, each sentence set big in black as it is said, keywords marked in turn with a yellow marker, a coral serif italic and a hand-drawn circle, the speaker in a small tilted photo card beside the text; give 1 keyword per sentence), tag (the run-up words in a small dark pill, the key phrase under it in sans with the key word in big serif italic; for the spiral look). With a theme set, designed styles take the theme accent unless accent is given. Basic styles: bold (big uppercase with outline, CapCut-like), clean, karaoke, minimal (small thin text under big graphics), off. keywords: word ids for the accent words (one per line); without it the engine picks them.",
    inputSchema: {
      project: projectArg,
      style: z.enum(["serif", "stack", "tag", "page", "pill", "build", "block", "bold", "clean", "karaoke", "minimal", "off"]),
      accent: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional().describe("Colour of the spoken word, e.g. #FFE14D"),
      position: z.number().min(0.1).max(0.9).optional().describe("Vertical position, 0 = top, 1 = bottom"),
      uppercase: z.boolean().optional(),
      words_per_line: z.number().int().min(1).max(8).optional(),
      keywords: z.array(z.string()).optional().describe('Accent word ids like ["w12","w30"]'),
      highlight: z.string().regex(/^(#[0-9a-fA-F]{6}|off)$/).optional()
        .describe('Colour of the word being said in serif, stack, pill and build (default yellow #FFD60A), or "off"'),
      font: z.string().max(80).optional()
        .describe('Any Google Fonts family for the caption line, optionally with weight: "Montserrat:800", "DM Sans:600". "default" resets.'),
      accent_font: z.string().max(80).optional()
        .describe('Google Fonts family for the accent word (serif, stack, pill): "Playfair Display:700italic", "Bebas Neue". "default" resets.'),
    },
  },
  tool(
    async (a: {
      project: string;
      style: Captions["style"] | "off";
      accent?: string;
      position?: number;
      uppercase?: boolean;
      words_per_line?: number;
      keywords?: string[];
      highlight?: string;
      font?: string;
      accent_font?: string;
    }) => {
      const p = await loadProject(a.project);
      // Fonts persist across style changes; download them before saving so a bad name fails here.
      const pick = async (v: string | undefined, prev: string | undefined) => {
        if (v === undefined) return prev;
        if (v.trim().toLowerCase() === "default") return undefined;
        await ensureFont(v);
        return v.trim();
      };
      const font = await pick(a.font, p.captions?.font);
      const accentFont = await pick(a.accent_font, p.captions?.accentFont);
      if (a.style !== "off" && !p.words) throw new Error("Transcribe first.");
      remember(p, "captions");
      if (a.style === "off") p.captions = null;
      else {
        const d = CAPTION_DEFAULTS[a.style];
        const prev = p.captions?.style === a.style ? p.captions : null;
        p.captions = {
          style: a.style,
          accent:
            a.accent ??
            prev?.accent ??
            (p.theme && ["serif", "stack", "pill", "block"].includes(a.style) ? p.theme.accent : d.accent),
          position: a.position ?? prev?.position ?? d.position,
          uppercase: a.uppercase ?? prev?.uppercase ?? d.uppercase,
          wordsPerLine: a.words_per_line ?? prev?.wordsPerLine ?? d.wordsPerLine,
          keywords: a.keywords
            ? a.keywords.map((id) => {
                const m = /^w?(\d+)$/.exec(id.trim());
                if (!m || !p.words![Number(m[1])]) throw new Error(`Unknown word id "${id}".`);
                return Number(m[1]);
              })
            : prev?.keywords,
          highlight: a.highlight === undefined ? p.captions?.highlight : a.highlight === "off" ? null : a.highlight,
          font,
          accentFont,
        };
      }
      await saveProject(p);
      return text(`${summary(p)}\nCall look to check them.`);
    },
  ),
);

server.registerTool(
  "set_big_words",
  {
    title: "Big words behind the speaker",
    description:
      "Big key words behind the speaker (the speaker is cut out of every frame and stays in front). look glow (default): the words said just before the key word type in small, then the key word streaks in, bold lowercase with a glow; blur transitions between sections. look block: giant condensed uppercase, one per phrase. look retro: each key word swaps the room for a loud printed pattern (sunburst, target rings, grid, stripes, checkerboard, halftone, flat colour, spotlight; a new one per word, so pick one every 2-4 s) with grain, and the word lands as a chunky 3D condensed title with the run-up words in small serif above. Pick words by id (nouns and verbs that carry the idea; never filler), or set auto. The first call cuts out the speaker, which takes about twice the clip length.",
    inputSchema: {
      project: projectArg,
      words: z.array(z.union([z.string(), z.object({ id: z.string(), text: z.string().optional() })])).optional()
        .describe('Word ids like "w12", or {id, text} to show different text (e.g. a number as digits)'),
      auto: z.boolean().optional().describe("Pick one word per phrase automatically"),
      color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional().describe("Word colour (glow: bottom of the gradient, default #CFE2FF; block: fill, default #F3EEE3)"),
      position: z.number().min(0.05).max(0.6).optional().describe("Vertical centre, 0 = top (default 0.3 block, 0.2 glow, 0.19 marquee)"),
      look: z.enum(["glow", "block", "marquee", "retro"]).optional(),
      overlap: z
        .boolean()
        .optional()
        .describe("Keep the position even where the head covers the word, so it reads as sitting behind the speaker (default false: words move to where the head covers them least)"),
      lead_in: z.boolean().optional().describe("Glow: show the words said before the key word (default true)"),
      transitions: z.boolean().optional().describe("Glow: blur transition between back-to-back sections (default true)"),
      font: z.string().max(80).optional()
        .describe('Any Google Fonts family for the key word, optionally with weight: "Bebas Neue", "Syne:800", "Playfair Display:900italic". "default" resets.'),
      off: z.boolean().optional(),
    },
  },
  tool(
    async (a: {
      project: string;
      words?: (string | { id: string; text?: string })[];
      auto?: boolean;
      color?: string;
      position?: number;
      look?: "glow" | "block" | "marquee" | "retro";
      overlap?: boolean;
      lead_in?: boolean;
      transitions?: boolean;
      off?: boolean;
      font?: string;
    }) => {
      const p = await loadProject(a.project);
      if (!p.words) throw new Error("Transcribe first.");
      remember(p, "big words");
      if (a.off) p.bigWords = null;
      else {
        let items = p.bigWords?.items ?? [];
        if (a.auto) items = autoPick(p);
        if (a.words) {
          items = a.words.map((w) => {
            const id = typeof w === "string" ? w : w.id;
            const m = /^w?(\d+)$/.exec(id.trim());
            if (!m || !p.words![Number(m[1])]) throw new Error(`Unknown word id "${id}".`);
            return { i: Number(m[1]), text: typeof w === "string" ? undefined : w.text };
          });
        }
        if (!items.length) throw new Error("Give words (ids) or set auto.");
        let font = p.bigWords?.font;
        if (a.font !== undefined) {
          font = a.font.trim().toLowerCase() === "default" ? undefined : a.font.trim();
          if (font) await ensureFont(font);
        }
        const look = a.look ?? p.bigWords?.look ?? "glow";
        if (look === "marquee" && !font) await ensureFont(MARQUEE_FONT).catch(() => {});
        if (look === "retro" && !font) await ensureFont(RETRO_FONT).catch(() => {});
        const lookChanged = look !== (p.bigWords?.look ?? "glow");
        p.bigWords = {
          items,
          look,
          color:
            a.color ??
            (lookChanged ? undefined : p.bigWords?.color) ??
            (look === "glow" ? "#CFE2FF" : look === "marquee" ? (p.theme ? accentOf(p) : "#2F6BFF") : p.theme?.preset === "gold" ? "#EBD3A2" : "#F3EEE3"),
          position: a.position ?? (lookChanged ? undefined : p.bigWords?.position) ?? (look === "glow" ? 0.2 : look === "marquee" ? 0.19 : look === "retro" ? 0.2 : 0.3),
          leadIn: a.lead_in ?? p.bigWords?.leadIn ?? true,
          transitions: a.transitions ?? p.bigWords?.transitions ?? true,
          font,
          overlap: a.overlap ?? p.bigWords?.overlap,
        };
      }
      await saveProject(p);
      const shown = (t: string) => {
        const c = t.replace(/[.,!?;:"“”]+/g, "");
        return p.bigWords?.look === "glow" ? c : c.toUpperCase();
      };
      const chosen = (p.bigWords?.items ?? []).map((it) => `w${it.i} ${shown(it.text ?? p.words![it.i].text)}`).join(", ");
      return text(`${summary(p)}${chosen ? `\nBig words: ${chosen}` : ""}\nCall look to check them.`);
    },
  ),
);

server.registerTool(
  "add_list",
  {
    title: "Checklist",
    description:
      "When the speaker lists things (qualities, steps, reasons), show them as frosted cards stacked in the lower half: each card appears just before its word is said and ticks when it is. Give the word id of each item, with optional shorter text. clear removes all lists.",
    inputSchema: {
      project: projectArg,
      items: z.array(z.union([z.string(), z.object({ id: z.string(), text: z.string().optional() })])).optional(),
      position: z.number().min(0.3).max(0.8).optional().describe("Top of the first card, 0 = top (default 0.62)"),
      clear: z.boolean().optional(),
    },
  },
  tool(async (a: { project: string; items?: (string | { id: string; text?: string })[]; position?: number; clear?: boolean }) => {
    const p = await loadProject(a.project);
    if (!p.words) throw new Error("Transcribe first.");
    remember(p, "list");
    if (a.clear) p.lists = [];
    if (a.items?.length) {
      const items = a.items.map((w) => {
        const id = typeof w === "string" ? w : w.id;
        const m = /^w?(\d+)$/.exec(id.trim());
        if (!m || !p.words![Number(m[1])]) throw new Error(`Unknown word id "${id}".`);
        return { i: Number(m[1]), text: typeof w === "string" ? undefined : w.text };
      });
      p.lists = [...(p.lists ?? []), { items, position: a.position ?? 0.62 }];
    }
    await saveProject(p);
    return text(`${p.lists?.length ?? 0} list(s). Call look at the times the items are said to check them.`);
  }),
);

/** A word range ("w12-w20", "w7" or {from, to}) as ordered, checked ids. */
function readRange(r: string | { from: number; to: number }, count: number): [number, number] {
  let from: number;
  let to: number;
  if (typeof r === "string") {
    const m = /^w?(\d+)(?:\s*[-–]\s*w?(\d+))?$/.exec(r.trim());
    if (!m) throw new Error(`Can't read word range "${r}". Use "w12-w20".`);
    from = Number(m[1]);
    to = Number(m[2] ?? m[1]);
  } else ({ from, to } = r);
  if (from > to) [from, to] = [to, from];
  if (from < 0 || to >= count) throw new Error(`Word ids run from w0 to w${count - 1}.`);
  return [from, to];
}

const wordId = (p: Project, id: string) => {
  const m = /^w?(\d+)$/.exec(id.trim());
  if (!m || !p.words![Number(m[1])]) throw new Error(`Unknown word id "${id}".`);
  return Number(m[1]);
};

server.registerTool(
  "set_theme",
  {
    title: "Theme",
    description:
      "Colour grade for the footage and the accent colour every graphic and designed caption uses. Presets: " +
      Object.entries(THEMES).map(([k, v]) => `${k} (${v.note})`).join(", ") +
      ". accent overrides the preset's colour (e.g. a brand colour). grade sets the colour grade on its own, in place of the preset's: " +
      Object.entries(GRADES).map(([k, v]) => `${k} (${v.note})`).join(", ") +
      ".",
    inputSchema: {
      project: projectArg,
      preset: z.enum(Object.keys(THEMES) as [ThemePreset, ...ThemePreset[]]).optional().describe("Default: keep the current one (none at first)"),
      grade: z.enum(Object.keys(GRADES) as [GradeName, ...GradeName[]]).optional(),
      accent: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
      backdrop: z
        .boolean()
        .optional()
        .describe("Replace the room behind the speaker with a deep radial gradient in the theme colour (the speaker is cut out; takes about twice the clip length the first time)"),
    },
  },
  tool(async (a: { project: string; preset?: ThemePreset; grade?: GradeName; accent?: string; backdrop?: boolean }) => {
    const p = await loadProject(a.project);
    remember(p, "theme");
    const preset = a.preset ?? p.theme?.preset ?? "none";
    p.theme = {
      preset,
      accent: a.accent ?? (a.preset ? THEMES[preset].accent : (p.theme?.accent ?? THEMES[preset].accent)),
      backdrop: a.backdrop ?? p.theme?.backdrop,
      // A new preset brings its own grade unless one is named.
      grade: a.grade ?? (a.preset ? undefined : p.theme?.grade),
    };
    // Designed captions follow the theme accent unless the person chose one.
    if (p.captions && !a.accent && ["serif", "stack", "pill", "block"].includes(p.captions.style))
      p.captions.accent = p.theme.accent;
    await saveProject(p);
    return text(`${summary(p)}\nCall look to check the grade.`);
  }),
);

server.registerTool(
  "set_sound",
  {
    title: "Music and sound effects",
    description:
      "Sound design for the export. sfx: short effects synthesised for every transition and graphic entrance (whooshes on blur transitions and scene cuts, a swish on each retro pattern change, impacts when big words slam in, pops as chips, cards and labels appear, typing ticks and a click for search and button). music: a bed under the whole clip that dips while someone talks: " +
      Object.entries(MUSIC_PRESETS).map(([k, v]) => `${k} (${v})`).join(", ") +
      ", a path to the person's own audio file (looped to length), or none. Effects and music are only heard in the export, not in look.",
    inputSchema: {
      project: projectArg,
      music: z.string().optional().describe('"pulse", "ambient", "retro", "none", or an absolute path to an audio file'),
      music_volume: z.number().min(0).max(1).optional().describe("Music level: 0.2 sits well under the voice (default), 1 is a loud, always-present bed like Eclipse or Wine"),
      sfx: z.boolean().optional().describe("Sound effects on transitions and graphics (default true)"),
      sfx_volume: z.number().min(0).max(1).optional().describe("Effects level (default 0.6)"),
      effects: z
        .array(z.object({ at: z.string().describe("Word id the effect lands on"), kind: z.enum(["whoosh", "swish", "impact", "pop", "click", "tick", "riser"]) }))
        .optional()
        .describe("Effects you place on words, added to the automatic ones: pop on a word you stress, whoosh or swish on a zoom or a change of topic, impact on a big reveal, riser building into a payoff, click or tick for small UI moments. Replaces earlier placed effects."),
      off: z.boolean().optional().describe("Back to the voice only"),
    },
  },
  tool(async (a: {
    project: string;
    music?: string;
    music_volume?: number;
    sfx?: boolean;
    sfx_volume?: number;
    effects?: { at: string; kind: EffectKind }[];
    off?: boolean;
  }) => {
    const p = await loadProject(a.project);
    remember(p, "sound");
    if (a.off) p.sound = null;
    else {
      let music = a.music === undefined ? (p.sound?.music ?? null) : a.music.trim();
      if (music === "none" || music === "") music = null;
      if (music && !(music in MUSIC_PRESETS)) {
        const path = resolve(music.replace(/^~(?=\/)/, homedir()));
        if (!existsSync(path)) throw new Error(`No audio file at ${path}. Use pulse, ambient, retro, none or a file path.`);
        music = path;
      }
      p.sound = {
        music,
        musicVolume: a.music_volume ?? p.sound?.musicVolume ?? 0.2,
        sfx: a.sfx ?? p.sound?.sfx ?? true,
        sfxVolume: a.sfx_volume ?? p.sound?.sfxVolume ?? 0.6,
        effects: a.effects ? a.effects.map((e) => ({ at: wordId(p, e.at), kind: e.kind })) : p.sound?.effects,
      };
    }
    await saveProject(p);
    return text(`${summary(p)}\nThe sound is mixed at export.`);
  }),
);

const imagePath = z.string().describe("Absolute path to an image (jpg/png), e.g. from find_images");
const collageScene = z.object({
  big: z.string().min(1).max(24).describe("The headline: one key word or number from the line, e.g. 410, Tallest, 1929"),
  tag: z.string().max(28).optional().describe("Words before it, on a small paper tag above, e.g. 'they had'"),
  sub: z.string().max(34).optional().describe("Words after it, in a line under, e.g. 'days to build it'"),
  sub_tag: z.boolean().optional().describe("Put the line under on a paper tag too (default on over a map)"),
  seconds: z.number().min(1.5).max(8).optional().describe("How long the scene holds (default from its text, about 3-4s)"),
  panel: z.enum(["paper", "sky", "night"]).optional().describe("Torn sheet behind it: sky (blue, default when there are photos), night (dark blue, for a sombre beat), paper (none)"),
  clouds: z.boolean().optional().describe("Paper clouds on the panel (default on with sky/night)"),
  hero: imagePath.optional().describe("Main subject photo; cut out automatically and stood in the middle (a building, person, object)"),
  strips: z.array(imagePath).max(2).optional().describe("1-2 wide photos shown as torn strips along the bottom (skyline, street)"),
  card: imagePath.optional().describe("A photo, map or document shown as a tilted paper card in the lower half"),
  map: imagePath.optional().describe("A map or document filling the whole page under the headline"),
  row: z.array(z.object({
    image: imagePath, label: z.string().max(14).optional().describe("Under it, e.g. a year"),
    chip: z.string().max(14).optional().describe("Pill above it, e.g. 1,046 FT"),
    value: z.number().positive().optional().describe("Relative height, to compare sizes"),
  })).min(2).max(4).optional().describe("Cut-outs side by side on a baseline, scaled by value: a size or height comparison"),
  icons: z.object({
    image: imagePath, count: z.number().int().min(2).max(120),
    chip: z.string().max(18).optional().describe("Pill above the grid"),
    label: z.string().max(28).optional().describe("Pill under the grid, e.g. EACH FIGURE = 38 MEN"),
  }).optional().describe("A grid of one cut-out repeated: a count shown as people or things"),
  pie: z.object({ value: z.number().min(0).max(1), label: z.string().max(16) }).optional().describe("Pie chart card, bottom right"),
  timeline: z.object({ from: z.string().max(10), to: z.string().max(10), label: z.string().max(40).optional() }).optional().describe("Bar from one year to another along the bottom"),
  chips: z.array(z.object({ text: z.string().max(22), x: z.number().min(0).max(1), y: z.number().min(0).max(1) })).max(4).optional().describe("Navy pill labels at a spot (0-1 across, 0-1 down), e.g. FLOOR 101"),
  extras: z.array(z.object({
    image: imagePath, x: z.number().min(0).max(1), y: z.number().min(0).max(1),
    width: z.number().min(0.05).max(0.6).describe("Fraction of the frame width"), rotate: z.number().min(-30).max(30).optional().describe("Degrees"),
  })).max(4).optional().describe("Small cut-outs placed by hand (a plane, a crane, a camera), centre at x,y"),
});
type CollageSceneIn = z.infer<typeof collageScene>;

server.registerTool(
  "find_images",
  {
    title: "Find images",
    description:
      "Searches Wikimedia Commons for photos to use in a collage and downloads them. By default only public domain and CC0 images, which need no credit. Returns file paths with title, size and licence; open the paths to check them before using.",
    inputSchema: {
      query: z.string().min(2).max(80).describe("What to find, e.g. 'Empire State Building 1931', 'Chrysler Building', 'Manhattan skyline 1930s'"),
      count: z.number().int().min(1).max(8).optional().describe("How many (default 4)"),
      free_only: z.boolean().optional().describe("Only public domain and CC0 (default true). false adds CC BY / BY-SA, which need the credit shown."),
    },
  },
  tool(async (a: { query: string; count?: number; free_only?: boolean }) => {
    const found = await findImages(a.query, a.count ?? 4, a.free_only ?? true);
    if (!found.length) return text(`Nothing usable for "${a.query}". Try a broader or different phrase.`);
    return text(
      found.map((f) => `${f.path}\n  ${f.title} (${f.width}x${f.height}), ${f.license}${/^cc[ -]by/i.test(f.license) ? `, credit: ${f.credit}` : ""}`).join("\n"),
    );
  }),
);

server.registerTool(
  "make_collage",
  {
    title: "Collage explainer",
    description:
      "Turns a script into a collage explainer, no footage needed: each scene is one line of the script on a paper page, with its key word or number huge in navy serif, the words before it on a paper tag and the words after it underneath, over photos (subjects cut out automatically with Apple Vision, sticker edges), torn photo strips, clouds, and info pieces (height comparison row, icon grid, pie card, timeline, chips, map or document cards). Hard cuts with a thump on each scene. Without project it starts a new one; with project it replaces that collage's scenes. Then set_sound if wanted, look, export.",
    inputSchema: {
      project: z.string().optional().describe("Collage project to update; leave out to start a new one"),
      name: z.string().optional().describe("Name for a new project and its exported file"),
      scenes: z.array(collageScene).min(1).max(30),
    },
  },
  tool(async (a: { project?: string; name?: string; scenes: CollageSceneIn[] }) => {
    await Promise.all([ensureFont(COLLAGE_FONTS.big), ensureFont(COLLAGE_FONTS.text)]);
    const existing = a.project ? await loadProject(a.project) : null;
    const cutDir = join(DATA_DIR, "images", "prepared");
    const notes: string[] = [];
    const prep = async (path: string | undefined, kind: "cutout" | "photo") => {
      if (!path) return undefined;
      const r = await prepareImage(expand(path), kind, cutDir);
      const note = `No clear subject or sky in ${path}; it is shown as a photo with a white edge.`;
      if (kind === "cutout" && !r.cut && !notes.includes(note)) notes.push(note);
      return r.path;
    };
    const scenes: CollageScene[] = [];
    for (const s of a.scenes) {
      const words = [s.tag, s.big, s.sub].filter(Boolean).join(" ").split(/\s+/).length;
      const busy = s.row || s.icons || s.pie || s.timeline ? 0.6 : 0;
      scenes.push({
        seconds: s.seconds ?? Math.min(4.6, Math.max(2.6, 2.1 + 0.16 * words + busy)),
        big: s.big, tag: s.tag, sub: s.sub, subTag: s.sub_tag, panel: s.panel, clouds: s.clouds,
        hero: await prep(s.hero, "cutout"),
        strips: s.strips ? await Promise.all(s.strips.map((x) => prep(x, "photo") as Promise<string>)) : undefined,
        card: await prep(s.card, "photo"),
        map: await prep(s.map, "photo"),
        row: s.row ? await Promise.all(s.row.map(async (r) => ({ img: (await prep(r.image, "cutout"))!, label: r.label, chip: r.chip, value: r.value }))) : undefined,
        icons: s.icons ? { img: (await prep(s.icons.image, "cutout"))!, count: s.icons.count, chip: s.icons.chip, label: s.icons.label } : undefined,
        pie: s.pie, timeline: s.timeline, chips: s.chips,
        extras: s.extras ? await Promise.all(s.extras.map(async (e) => ({ img: (await prep(e.image, "cutout"))!, x: e.x, y: e.y, w: e.width, rot: ((e.rotate ?? 0) * Math.PI) / 180 }))) : undefined,
      });
    }
    const collage = { scenes };
    const seconds = collageLength(collage);
    const src = await paperSource(seconds);
    let p: Project;
    if (existing) {
      if (!existing.collage) throw new Error(`${existing.id} is a footage project. Leave out project to start a collage.`);
      p = existing;
      remember(p, "collage");
      const info = await probe(src);
      p.source = { path: src, mtimeMs: Date.now(), ...info };
      p.segments = normalize([{ start: 0, end: info.duration }], info.fps, info.duration);
    } else {
      p = await createProject(src, a.name ?? "collage");
      p.sound = { music: null, musicVolume: 0.2, sfx: true, sfxVolume: 0.7 };
    }
    p.collage = collage;
    await saveProject(p);
    return text(
      `${summary(p)}\n${scenes.map((s, k) => `${k + 1}. ${s.big} (${s.seconds.toFixed(1)}s)`).join(", ")}` +
        (notes.length ? `\n${notes.join("\n")}` : "") +
        "\nSound: a thump on each scene and pops for labels, no music (change with set_sound). Next: look, then export.",
    );
  }),
);

const graphicItem = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("chip"),
    at: z.string().describe("Word id it pops on"),
    text: z.string().max(40),
    place: z.enum(["top", "beside", "low"]).optional().describe("top left (default), beside the head, or low (staggered; use inside title scenes)"),
  }),
  z.object({ type: z.literal("waves"), from: z.string(), to: z.string() }),
  z.object({ type: z.literal("scene"), from: z.string(), to: z.string() }),
  z.object({
    type: z.literal("phone"),
    from: z.string(),
    to: z.string(),
    title: z.string().max(20).describe("1-2 words on the phone screen, e.g. the product or course name"),
    kicker: z.string().max(16).optional().describe("Small words above the title"),
  }),
  z.object({ type: z.literal("chart"), from: z.string(), to: z.string(), trend: z.enum(["up", "down"]) }),
  z.object({ type: z.literal("orbit"), from: z.string(), to: z.string(), items: z.array(z.string().max(14)).min(3).max(7) }),
  z.object({ type: z.literal("ribbon"), from: z.string(), to: z.string() }),
  z.object({ type: z.literal("cards"), from: z.string(), to: z.string(), items: z.array(z.string().max(18)).min(2).max(3) }),
  z.object({ type: z.literal("search"), at: z.string(), text: z.string().max(28) }),
  z.object({ type: z.literal("button"), at: z.string(), text: z.string().max(22) }),
  z.object({
    type: z.literal("note"),
    from: z.string(),
    to: z.string(),
    title: z.string().max(24).describe("2-3 words; the first is sans, the rest serif italic"),
    items: z.array(z.string().max(20)).min(1).max(3),
  }),
  z.object({
    type: z.literal("steps"),
    from: z.string(),
    to: z.string(),
    items: z.array(z.string().max(16)).min(2).max(4).describe("2-4 short stage names; they light up in turn across from..to"),
  }),
  z.object({ type: z.literal("gauge"), from: z.string(), to: z.string() }),
  z.object({ type: z.literal("globe"), from: z.string(), to: z.string() }),
  z.object({
    type: z.literal("quote"),
    from: z.string(),
    to: z.string(),
    accents: z.array(z.string()).optional().describe("Word ids set in the accent serif"),
  }),
  z.object({
    type: z.literal("title"),
    from: z.string(),
    to: z.string(),
    kicker: z.number().int().min(0).max(6).optional().describe("How many first words go in the small line above"),
    chip: z.string().max(30).optional().describe("Small tag under the title"),
    until: z.string().optional().describe("Hold the scene until this word (low plates can pop on the words after the title)"),
  }),
  z.object({
    type: z.literal("frame"),
    from: z.string(),
    to: z.string(),
    title: z.string().max(48),
    accent: z.string().optional().describe("Part of the title in the accent serif"),
  }),
  z.object({
    type: z.literal("number"),
    at: z.string(),
    value: z.string().max(14).describe('As shown, e.g. "10,000", "$5M", "73%"'),
    label: z.string().max(30).optional(),
    position: z.number().min(0.1).max(0.7).optional().describe("Vertical centre, 0 = top (default 0.2)"),
  }),
]);

server.registerTool(
  "add_graphics",
  {
    title: "Graphics",
    description: [
      "Motion graphics tied to the words they belong to (word ids from get_transcript). Colours come from set_theme.",
      "chip: small dark sticker with an accent dot, top left, pops on a word (a topic tag: 2-3 words).",
      "quote: the line from..to set big over a blurred, dimmed copy of the shot, words lighting up as said; accents in the accent serif. For the strongest line.",
      "title: a full-screen scene with no speaker: the words from..to in big condensed caps on an accent glow, word by word, joined by an accent wipe; kicker puts the first words in a small line above. For a short punchy line (3-8 words) between sections.",
      "frame: the room behind the speaker blurs and darkens, the speaker gets a soft accent glow around them, and a title stays pinned at the top, from..to (a section heading for 3-10 s).",
      "number: a big figure that rolls up behind the speaker when it is said.",
      "scene: a full-frame backdrop in the theme's glass that covers the speaker (captions stay); put cards, search or button on it.",
      "ribbon: a glowing accent ribbon spiralling behind the speaker. cards: 2-3 numbered frosted cards stacking up in turn. search: a search field that types the text. button: a pill button with ripples that a cursor clicks (a product or call to action). note: a paper card top left with a serif title and checklist rows that tick in turn.",
      "phone: a tall glass phone behind the speaker's head with a title on its screen (a course, app or product). chart: a glowing line that zigzags up or down across the frame (growth, a crash); best on a scene. orbit: 3-7 word pills ringing a glowing sphere, popping in turn (the ideas of a section); best on a scene.",
      "steps: a glass timeline low on screen whose 2-4 stages light up in turn (a process the speaker walks through).",
      "waves: glowing sine lines behind the speaker; gauge: a dial arc with ticks above the head that fills as the section plays; globe: a turning sphere of dots behind the head. For speaker sections, one at a time.",
      "Title scenes take the theme's background: an accent glow (gold, wine, violet, film) or charcoal fluted glass (silver, cobalt, lime).",
      "Use each kind sparingly: a scene every 4-8 seconds at most. clear removes all graphics.",
    ].join(" "),
    inputSchema: { project: projectArg, items: z.array(graphicItem).optional(), clear: z.boolean().optional() },
  },
  tool(async (a: { project: string; items?: z.infer<typeof graphicItem>[]; clear?: boolean }) => {
    const p = await loadProject(a.project);
    if (!p.words) throw new Error("Transcribe first.");
    remember(p, "graphics");
    if (a.clear) p.graphics = [];
    const out: Graphic[] = [];
    for (const it of a.items ?? []) {
      if (it.type === "chip") out.push({ type: "chip", at: wordId(p, it.at), text: it.text, place: it.place });
      else if (it.type === "search" || it.type === "button") out.push({ type: it.type, at: wordId(p, it.at), text: it.text });
      else if (it.type === "number")
        out.push({ type: "number", at: wordId(p, it.at), value: it.value, label: it.label, position: it.position });
      else {
        const from = wordId(p, it.from);
        const to = wordId(p, it.to);
        if (to < from) throw new Error(`${it.type}: "to" comes before "from".`);
        if (it.type === "quote") out.push({ type: "quote", from, to, accents: it.accents?.map((x) => wordId(p, x)) });
        else if (it.type === "title")
          out.push({ type: "title", from, to, kicker: it.kicker, chip: it.chip, until: it.until ? wordId(p, it.until) : undefined });
        else if (it.type === "waves" || it.type === "gauge" || it.type === "globe") out.push({ type: it.type, from, to });
        else if (it.type === "steps") out.push({ type: "steps", from, to, items: it.items });
        else if (it.type === "scene" || it.type === "ribbon") out.push({ type: it.type, from, to });
        else if (it.type === "phone") out.push({ type: "phone", from, to, title: it.title, kicker: it.kicker });
        else if (it.type === "chart") out.push({ type: "chart", from, to, trend: it.trend });
        else if (it.type === "orbit") out.push({ type: "orbit", from, to, items: it.items });
        else if (it.type === "cards") out.push({ type: "cards", from, to, items: it.items });
        else if (it.type === "note") out.push({ type: "note", from, to, title: it.title, items: it.items });
        else out.push({ type: "frame", from, to, title: it.title, accent: it.accent });
      }
    }
    p.graphics = [...(p.graphics ?? []), ...out];
    await saveProject(p);
    const list = (p.graphics ?? []).map((g) =>
      "from" in g ? `${g.type} w${g.from}-w${g.to}` : `${g.type} w${g.at} ${g.type === "number" ? g.value : `"${g.text}"`}`,
    );
    return text(`${summary(p)}\nGraphics: ${list.join(", ") || "none"}.\nCall look at their times to check them.`);
  }),
);

server.registerTool(
  "set_framing",
  {
    title: "Framing",
    description:
      "Where the 9:16 crop sits in a wider (or taller) source. x and y are the point to keep centred, as fractions of the source frame (0 = left/top, 1 = right/bottom). auto re-centres on the main face.",
    inputSchema: {
      project: projectArg,
      x: z.number().min(0).max(1).optional(),
      y: z.number().min(0).max(1).optional(),
      auto: z.boolean().optional(),
    },
  },
  tool(async (a: { project: string; x?: number; y?: number; auto?: boolean }) => {
    const p = await loadProject(a.project);
    remember(p, "framing");
    const cur = a.auto ? await autoFraming(p.source.path, p.source) : (p.framing ?? { x: 0.5, y: 0.5, auto: false });
    p.framing = { x: a.x ?? cur.x, y: a.y ?? cur.y, auto: !!a.auto && a.x == null && a.y == null };
    await saveProject(p);
    return text(`Framing centred at ${Math.round(p.framing.x * 100)}% across, ${Math.round(p.framing.y * 100)}% down. Call look to check.`);
  }),
);

server.registerTool(
  "set_zooms",
  {
    title: "Zooms",
    description:
      "Camera moves on the speaker, tied to words. punch: the shot jumps in at the first word and holds to the last, then jumps back (the jump-cut feel of fast talking-head edits); use 1.12-1.25 on a key line or a punchline, and leave the lines between at normal size so the jumps read. push: a slow push in across a longer passage (1.06-1.12), for a story or an emotional beat. Zooms never overlap; each call replaces the earlier ones unless add is true. Check the framing with look at a zoomed time: the face must stay in the picture.",
    inputSchema: {
      project: projectArg,
      items: z
        .array(
          z.object({
            from: z.string().describe("First word id"),
            to: z.string().describe("Last word id"),
            scale: z.number().min(1.02).max(1.6).optional().describe("Default 1.18 for punch, 1.1 for push"),
            move: z.enum(["punch", "push"]).optional().describe("Default punch"),
          }),
        )
        .optional(),
      add: z.boolean().optional().describe("Add to the zooms already there"),
      clear: z.boolean().optional(),
    },
  },
  tool(async (a: { project: string; items?: { from: string; to: string; scale?: number; move?: "punch" | "push" }[]; add?: boolean; clear?: boolean }) => {
    const p = await loadProject(a.project);
    if (!p.words) throw new Error("Transcribe first.");
    remember(p, "zooms");
    const next = a.clear ? [] : a.add ? [...(p.zooms ?? [])] : [];
    for (const it of a.items ?? []) {
      const from = wordId(p, it.from);
      const to = wordId(p, it.to);
      if (to < from) throw new Error(`zoom ${it.from}-${it.to}: "to" comes before "from".`);
      const move = it.move ?? "punch";
      next.push({ from, to, move, scale: it.scale ?? (move === "punch" ? 1.18 : 1.1) });
    }
    next.sort((x, y) => x.from - y.from);
    for (let k = 1; k < next.length; k++)
      if (next[k].from <= next[k - 1].to) throw new Error(`Zooms w${next[k - 1].from}-w${next[k - 1].to} and w${next[k].from}-w${next[k].to} overlap.`);
    p.zooms = next;
    await saveProject(p);
    const kept = new Map(keptWords(p).map((w) => [w.i, w]));
    const list = next.map((z) => {
      const w = kept.get(z.from);
      return `${z.move} ${z.scale}x w${z.from}-w${z.to}${w ? ` at ${fmt(w.os)}` : " (cut)"}`;
    });
    return text(`${summary(p)}\nZooms: ${list.join(", ") || "none"}.\nCall look at a few zoomed times to check the face stays in frame.`);
  }),
);

server.registerTool(
  "look",
  {
    title: "Look",
    description:
      "Stills of the edit as it will export, tiled into one image with the time on each. Use it to check captions, framing and cuts before export.",
    inputSchema: {
      project: projectArg,
      times: z.array(z.number().min(0)).max(8).optional().describe("Seconds on the edited timeline"),
      count: z.number().int().min(1).max(8).optional().describe("Evenly spaced stills when times is not given (default 4)"),
    },
  },
  tool(async (a: { project: string; times?: number[]; count?: number }) => {
    const p = await loadProject(a.project);
    await ensureProjectFonts(p);
    const d = totalLength(p.segments);
    let times = a.times?.length ? a.times.map((t) => Math.min(t, d - 0.05)) : defaultLookTimes(p, a.count ?? 4);
    // Land on a spoken word when captions are on, so the still shows them.
    const words = keptWords(p);
    if (!a.times?.length && p.captions && words.length) {
      times = times.map((t) => {
        const w = words.reduce((b, x) => (Math.abs(x.os - t) < Math.abs(b.os - t) ? x : b));
        return +((w.os + w.oe) / 2).toFixed(2);
      });
    }
    const jpeg = await contactSheet(p, times);
    const said = times.map((t) => {
      const near = words.filter((w) => w.os <= t + 0.6 && w.oe >= t - 0.6).map((w) => w.text);
      return `${fmt(t)}  ${near.join(" ") || "(no speech)"}`;
    });
    return {
      content: [
        { type: "image", data: jpeg.toString("base64"), mimeType: "image/jpeg" },
        { type: "text", text: `${summary(p)}\n${said.join("\n")}` },
      ],
    };
  }),
);

server.registerTool(
  "export",
  {
    title: "Export",
    description: `Renders the final MP4 (1080x1920, 30 fps) into ${OUTPUT_DIR.replace(homedir(), "~")}. Takes about as long as the video, sometimes more.`,
    inputSchema: {
      project: projectArg,
      file_name: z.string().optional().describe("File name without extension"),
    },
  },
  tool(async (a: { project: string; file_name?: string }) => {
    const p = await loadProject(a.project);
    await ensureProjectFonts(p);
    await mkdir(OUTPUT_DIR, { recursive: true });
    const base = (a.file_name ?? p.name).replace(/[/\\:*?"<>|]+/g, "-").trim() || "short";
    let out = join(OUTPUT_DIR, `${base}.mp4`);
    for (let k = 2; existsSync(out); k++) out = join(OUTPUT_DIR, `${base}-${k}.mp4`);
    const r = await renderVideo(p, out);
    p.exports = [...(p.exports ?? []), out];
    await saveProject(p);
    return text(
      `Exported ${out}\n${(r.frames / 30).toFixed(1)}s, 1080x1920, rendered in ${r.seconds.toFixed(0)}s.\n${summary(p)}`,
    );
  }),
);

server.registerTool(
  "undo",
  {
    title: "Undo",
    description: "Undoes the last cut or caption change.",
    inputSchema: { project: projectArg },
  },
  tool(async ({ project }: { project: string }) => {
    const p = await loadProject(project);
    const what = undo(p);
    if (!what) return text("Nothing to undo.");
    await saveProject(p);
    return text(`Undid the last ${what} change.\n${summary(p)}`);
  }),
);

server.registerTool(
  "list_projects",
  {
    title: "List projects",
    description: "Recent projects, newest first.",
    inputSchema: {},
  },
  tool(async () => {
    const ps = await listProjects();
    if (!ps.length) return text("No projects yet. Use open_clip.");
    return text(ps.slice(0, 20).map((p) => `${summary(p)}  Updated ${p.updatedAt.slice(0, 16).replace("T", " ")}.`).join("\n"));
  }),
);

// ── Styles and clip picking, for AI apps that have only this server ──────────
// Claude Desktop gets no skill files: it reads the recipe from style_guide, and a person who
// can't type a file path picks the clip in a Finder window.
const styleNames = () => listStyles().map((s) => s.id);

server.registerTool(
  "style_guide",
  {
    title: "Style recipe",
    description:
      "The step-by-step recipe for one of the named styles (Billboard, Layercut, Spiral, Eclipse, Aurora, Explainer, Retro, Wine, Vox Collage, or plain captions). Call it first whenever the person asks for one of these styles, then follow it exactly.",
    inputSchema: { style: z.string().describe("Style name, e.g. wine, vox-collage, captions") },
  },
  tool(async (a: { style: string }) => {
    const guide = styleGuide(a.style);
    if (!guide) return text(`No style "${a.style}". Styles: ${styleNames().join(", ")}.`);
    return text(
      `${guide}\n\nNotes for this app: if the person gave no clip path, call choose_file to let them pick it. Ask questions one at a time, in plain words.`,
    );
  }),
);

server.registerTool(
  "choose_file",
  {
    title: "Choose a file",
    description:
      "Opens a Finder window on this Mac so the person can pick their clip (or an image or music file). Returns the path. Use it when they haven't given a path; tell them a window has opened.",
    inputSchema: {
      kind: z.enum(["video", "image", "audio"]).optional().describe("What to pick (default video)"),
      prompt: z.string().max(80).optional().describe("Title of the window, e.g. Pick the clip to edit"),
    },
  },
  tool(async (a: { kind?: "video" | "image" | "audio"; prompt?: string }) => {
    if (process.platform !== "darwin") return text("Picking a file only works on a Mac. Ask the person for the file path.");
    const type = { video: "public.movie", image: "public.image", audio: "public.audio" }[a.kind ?? "video"];
    const title = (a.prompt ?? "Pick the clip to edit").replace(/["\\]/g, "");
    // Asked of System Events so the window comes to the front over the AI app.
    const script = `tell application "System Events"\nactivate\nset f to choose file of type {"${type}"} with prompt "${title}"\nend tell\nPOSIX path of f`;
    try {
      const r = await run("osascript", ["-e", script]);
      return text(r.stdout.toString().trim());
    } catch {
      return text("The person closed the window without picking a file. Ask if they want to try again.");
    }
  }),
);

// The same recipes as prompts: Claude Desktop lists them under + as "ReelGen: <style>".
for (const s of listStyles()) {
  const name = s.id.replace(/(^|-)(\w)/g, (_m, d, c) => (d ? " " : "") + c.toUpperCase());
  server.registerPrompt(
    `style-${s.id}`,
    { title: `${name} style`, description: s.description.slice(0, 200) },
    () => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Make me a ${name} video with ReelGen. Follow this recipe. ${s.id === "vox-collage" ? "Ask me for the topic or script first." : "Let me pick the clip with choose_file unless I give you a path."}\n\n${styleGuide(s.id)}`,
          },
        },
      ],
    }),
  );
}

await server.connect(new StdioServerTransport());
log(`${APP_NAME} MCP ${VERSION} ready`);

/** Re-downloads chosen fonts if the cache was cleared; a failure falls back to the style's font. */
async function ensureProjectFonts(p: { captions?: { font?: string; accentFont?: string } | null; bigWords?: { font?: string; look?: string } | null }) {
  const lookFont = p.bigWords?.look === "retro" ? RETRO_FONT : p.bigWords?.look === "marquee" ? MARQUEE_FONT : undefined;
  for (const f of [p.captions?.font, p.captions?.accentFont, p.bigWords?.font, lookFont])
    if (f) await ensureFont(f).catch((e) => log(`font ${f}: ${e.message}`));
}
