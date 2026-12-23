import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { delimiter, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Product name: sets the data folder (Application Support/ReelGen) and the export folder (Movies/ReelGen).
export const APP_NAME = process.env.REEL_APP_NAME ?? "ReelGen";
export const APP_SLUG = "reel-engine";
export const VERSION = "0.1.0";

const home = homedir();
export const ENGINE_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const ASSETS_DIR = join(ENGINE_ROOT, "assets");

export const DATA_DIR = process.env.REEL_DATA_DIR ?? join(home, "Library", "Application Support", APP_NAME);
export const PROJECTS_DIR = join(DATA_DIR, "projects");
export const OUTPUT_DIR = process.env.REEL_OUTPUT_DIR ?? join(home, "Movies", APP_NAME);
export const MODELS_DIR = process.env.REEL_MODELS_DIR ?? join(home, "Library", "Caches", APP_SLUG, "models");

/** Output format: vertical 1080x1920 at 30 fps. */
export const OUT = { w: 1080, h: 1920, fps: 30 } as const;

export const WHISPER_MODEL = {
  file: process.env.REEL_WHISPER_MODEL ?? "ggml-base.en.bin",
  language: process.env.REEL_WHISPER_LANG ?? "en",
  baseUrl: "https://huggingface.co/ggerganov/whisper.cpp/resolve/main/",
};

/** AI apps start MCP servers with a minimal PATH, so look in the usual places too. */
function findBin(name: string, envVar: string): string {
  const fromEnv = process.env[envVar];
  if (fromEnv) return fromEnv;
  const dirs = [
    join(ENGINE_ROOT, "bin"),
    ...(process.env.PATH ?? "").split(delimiter),
    "/opt/homebrew/bin",
    "/usr/local/bin",
  ];
  for (const dir of dirs) {
    if (dir && existsSync(join(dir, name))) return join(dir, name);
  }
  return name;
}

export const bin = {
  ffmpeg: findBin("ffmpeg", "REEL_FFMPEG"),
  ffprobe: findBin("ffprobe", "REEL_FFPROBE"),
  whisper: findBin("whisper-cli", "REEL_WHISPER"),
};
