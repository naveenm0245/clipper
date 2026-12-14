import { GlobalFonts } from "@napi-rs/canvas";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { MODELS_DIR } from "./config.ts";
import { log } from "./exec.ts";

/**
 * Any Google Fonts family, by name, downloaded once and cached.
 * A spec is "Family", "Family:700" or "Family:700italic" (also "Family:italic" = 400 italic).
 */
const FONTS_DIR = process.env.REEL_FONTS_DIR ?? join(dirname(MODELS_DIR), "fonts");

type Spec = { family: string; weight: number; italic: boolean };

export function parseFont(spec: string): Spec {
  const [fam, style = ""] = spec.split(":");
  const family = fam.trim().replace(/\s+/g, " ");
  if (!/^[A-Za-z0-9 ]{2,60}$/.test(family)) throw new Error(`"${spec}" is not a Google Fonts family name.`);
  const m = /^(\d{3})?\s*(italic)?$/i.exec(style.trim());
  if (!m) throw new Error(`Font style "${style}" should look like 700 or 700italic.`);
  return { family, weight: m[1] ? Number(m[1]) : 400, italic: !!m[2] };
}

const alias = (s: Spec) => `GF_${s.family.replace(/ /g, "")}_${s.weight}${s.italic ? "i" : ""}`;
const fileOf = (s: Spec) => join(FONTS_DIR, `${alias(s)}.ttf`);
const registered = new Set<string>();

/** Canvas font name for a spec if it is on disk (registers it), else null. Sync, for renderers. */
export function fontAlias(spec: string | undefined): string | null {
  if (!spec) return null;
  let s: Spec;
  try {
    s = parseFont(spec);
  } catch {
    return null;
  }
  const a = alias(s);
  if (registered.has(a)) return a;
  const f = fileOf(s);
  if (!existsSync(f)) return null;
  GlobalFonts.registerFromPath(f, a);
  registered.add(a);
  return a;
}

/** Downloads the font if needed. Throws a readable error for unknown families or weights. */
export async function ensureFont(spec: string): Promise<string> {
  const s = parseFont(spec);
  if (!existsSync(fileOf(s))) {
    const q = `${s.family.replace(/ /g, "+")}:ital,wght@${s.italic ? 1 : 0},${s.weight}`;
    // A plain client gets static TrueType files from the CSS API.
    const css = await fetch(`https://fonts.googleapis.com/css2?family=${q}`);
    if (!css.ok)
      throw new Error(
        `Google Fonts has no "${s.family}" in weight ${s.weight}${s.italic ? " italic" : ""}. Check the name on fonts.google.com, or try another weight.`,
      );
    const url = /url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.ttf)\)/.exec(await css.text())?.[1];
    if (!url) throw new Error(`Google Fonts returned no TrueType file for "${spec}".`);
    const ttf = await fetch(url);
    if (!ttf.ok) throw new Error(`Downloading "${spec}" failed (${ttf.status}).`);
    await mkdir(FONTS_DIR, { recursive: true });
    await writeFile(fileOf(s), Buffer.from(await ttf.arrayBuffer()));
    log(`font ${spec} downloaded`);
  }
  return fontAlias(spec)!;
}
