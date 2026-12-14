import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { ENGINE_ROOT } from "./config.ts";

/**
 * The style recipes (skills/reel-<style>/SKILL.md), served through the MCP server itself, so an AI
 * app that has only the server (Claude Desktop with no skills installed) can still follow them.
 */

const SKILLS_DIR = process.env.REEL_SKILLS_DIR ?? join(ENGINE_ROOT, "skills");

export type StyleRecipe = { id: string; description: string; body: string };

function parse(id: string): StyleRecipe | null {
  const file = join(SKILLS_DIR, `reel-${id}`, "SKILL.md");
  if (!existsSync(file)) return null;
  const text = readFileSync(file, "utf8");
  const description = /^description:\s*(.+)$/m.exec(text)?.[1]?.trim() ?? "";
  return { id, description, body: text.replace(/^---[\s\S]*?---\s*/, "").trim() };
}

export function listStyles(): StyleRecipe[] {
  if (!existsSync(SKILLS_DIR)) return [];
  return readdirSync(SKILLS_DIR)
    .filter((d) => d.startsWith("reel-"))
    .map((d) => parse(d.slice(5)))
    .filter((s): s is StyleRecipe => !!s);
}

/** The full recipe for a style, with the shared first steps it builds on. */
export function styleGuide(id: string): string | null {
  const key = id.trim().toLowerCase().replace(/^reel-/, "").replace(/\s+/g, "-");
  const style = parse(key);
  if (!style) return null;
  const base = key !== "captions" && /reel-captions skill/.test(style.body) ? parse("captions") : null;
  return [
    base ? `<recipe name="captions" note="the first steps every style builds on">\n${base.body}\n</recipe>` : null,
    `<recipe name="${key}">\n${style.body}\n</recipe>`,
  ]
    .filter(Boolean)
    .join("\n\n");
}
