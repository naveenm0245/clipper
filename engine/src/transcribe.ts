import { createWriteStream, existsSync } from "node:fs";
import { mkdir, readFile, rename } from "node:fs/promises";
import { cpus } from "node:os";
import { join } from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { MODELS_DIR, WHISPER_MODEL, bin } from "./config.ts";
import { log, run } from "./exec.ts";
import type { Range } from "./timeline.ts";

export type Word = { i: number; text: string; start: number; end: number };

/** Downloads the speech model the first time; later runs reuse it. */
export async function ensureModel(): Promise<string> {
  const path = join(MODELS_DIR, WHISPER_MODEL.file);
  if (existsSync(path)) return path;
  await mkdir(MODELS_DIR, { recursive: true });
  log("downloading speech model", WHISPER_MODEL.file);
  const res = await fetch(WHISPER_MODEL.baseUrl + WHISPER_MODEL.file);
  if (!res.ok || !res.body) throw new Error(`Could not download the speech model (HTTP ${res.status}).`);
  const tmp = path + ".part";
  await pipeline(Readable.fromWeb(res.body as never), createWriteStream(tmp));
  await rename(tmp, path);
  return path;
}

type WhisperJson = { transcription: { offsets: { from: number; to: number }; text: string }[] };

/** Word-level transcript of a 16 kHz WAV, in seconds. */
export async function transcribe(wav: string, outBase: string): Promise<Word[]> {
  const model = await ensureModel();
  const threads = String(Math.max(2, Math.min(8, cpus().length - 2)));
  await run(bin.whisper, [
    "-m", model, "-f", wav, "-l", WHISPER_MODEL.language, "-t", threads,
    "-ml", "1", "-sow", "-oj", "-of", outBase, "-np",
  ]);
  const j = JSON.parse(await readFile(outBase + ".json", "utf8")) as WhisperJson;
  const words: Word[] = [];
  for (const seg of j.transcription) {
    const text = seg.text.trim();
    if (!text || /^[[(].*[\])]$/.test(text)) continue; // [BLANK_AUDIO], (music)
    words.push({ i: words.length, text, start: seg.offsets.from / 1000, end: seg.offsets.to / 1000 });
  }
  return words;
}

/**
 * whisper stretches words over the pause that follows them. Pull word edges in to where the
 * audio actually goes quiet, so captions and cuts land on the voice.
 */
export function tightenWords(words: Word[], silences: Range[]): Word[] {
  return words.map((w) => {
    let { start, end } = w;
    for (const s of silences) {
      if (s.start > start + 0.06 && s.start < end) end = Math.min(end, s.start + 0.04);
      if (s.start <= start && s.end > start && s.end < end - 0.06) start = s.end - 0.03;
    }
    return { ...w, start, end: Math.max(end, start + 0.06) };
  });
}
