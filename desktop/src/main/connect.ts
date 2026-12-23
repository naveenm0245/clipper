import { execFile } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { promisify } from "node:util";

/**
 * "Use my own Claude": one click puts the video engine and the style recipes into the person's
 * own Claude app, so the editing runs on their Claude plan inside Anthropic's app.
 * - Claude Desktop: an mcpServers entry in claude_desktop_config.json. Desktop has no skill
 *   folder, so the engine serves the recipes itself (style_guide tool, style prompts).
 * - Claude Code: `claude mcp add`, the recipes as skills in ~/.claude/skills, and the engine's
 *   tools allowed so it doesn't ask before every step.
 * Every file is backed up before it is changed. No Electron imports, so it can be tested alone.
 */

const run = promisify(execFile);
const NAME = "reelgen";
// Overridable so tests never touch the real Claude settings on this Mac.
const HOME = () => process.env.CLIPPER_CONNECT_HOME ?? homedir();

export type EngineCommand = { command: string; args: string[] };
export type ClaudeApps = {
  desktop: { installed: boolean; connected: boolean };
  code: { installed: boolean; connected: boolean };
};

// Apps opened from Finder (and Claude Desktop's servers) get only the system PATH; the engine
// needs ffmpeg from Homebrew.
const ENGINE_PATH = "/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin";

const desktopConfig = () => join(HOME(), "Library", "Application Support", "Claude", "claude_desktop_config.json");
const codeConfig = () => join(HOME(), ".claude.json");
const codeSettings = () => join(HOME(), ".claude", "settings.json");
const codeSkills = () => join(HOME(), ".claude", "skills");

function readJson(path: string): Record<string, any> {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return {};
  }
}
function writeJson(path: string, value: unknown) {
  mkdirSync(dirname(path), { recursive: true });
  if (existsSync(path)) copyFileSync(path, `${path}.reelgen-backup`);
  writeFileSync(path, JSON.stringify(value, null, 2) + "\n");
}

export function claudeBinary(): string | null {
  const h = HOME();
  const found = [process.env.CLIPPER_CLAUDE_BIN, join(h, ".local", "bin", "claude"), join(h, ".claude", "local", "claude"), "/opt/homebrew/bin/claude", "/usr/local/bin/claude"].find(
    (p): p is string => !!p && existsSync(p),
  );
  return found ?? null;
}

export function detect(): ClaudeApps {
  const h = HOME();
  const desktopInstalled =
    existsSync("/Applications/Claude.app") || existsSync(join(h, "Applications", "Claude.app")) || existsSync(dirname(desktopConfig()));
  return {
    desktop: { installed: desktopInstalled, connected: !!readJson(desktopConfig()).mcpServers?.[NAME] },
    code: { installed: !!claudeBinary(), connected: !!readJson(codeConfig()).mcpServers?.[NAME] },
  };
}

// ── Claude Desktop ───────────────────────────────────────────────────────────
export function connectDesktop(engine: EngineCommand) {
  const cfg = readJson(desktopConfig());
  cfg.mcpServers = { ...(cfg.mcpServers ?? {}), [NAME]: { command: engine.command, args: engine.args, env: { PATH: ENGINE_PATH } } };
  writeJson(desktopConfig(), cfg);
}

export function disconnectDesktop() {
  const cfg = readJson(desktopConfig());
  if (!cfg.mcpServers?.[NAME]) return;
  delete cfg.mcpServers[NAME];
  writeJson(desktopConfig(), cfg);
}

/** Claude Desktop reads its servers at launch, so it has to restart to see the engine. */
export async function restartDesktop() {
  if (process.env.CLIPPER_CONNECT_HOME) return; // tests
  await run("osascript", ["-e", 'quit app "Claude"']).catch(() => {});
  await new Promise((r) => setTimeout(r, 1500));
  await run("open", ["-a", "Claude"]).catch(() => {});
}

/** Brings Claude Desktop to the front for the handoff. */
export async function openDesktop() {
  if (process.env.CLIPPER_CONNECT_HOME) return; // tests
  await run("open", ["-a", "Claude"]).catch(() => {});
}

// ── Claude Code ──────────────────────────────────────────────────────────────
export async function connectCode(engine: EngineCommand, skillsDir: string) {
  const claude = claudeBinary();
  if (!claude) throw new Error("Claude Code isn't installed on this Mac.");
  const env = { ...process.env, HOME: HOME() };
  await run(claude, ["mcp", "remove", NAME, "-s", "user"], { env }).catch(() => {});
  await run(claude, ["mcp", "add", NAME, "-s", "user", "-e", `PATH=${ENGINE_PATH}`, "--", engine.command, ...engine.args], { env });

  // The recipes as skills: /reelgen-wine and so on.
  for (const dir of readdirSync(skillsDir).filter((d) => d.startsWith("reel-"))) {
    const id = dir.slice(5);
    const text = readFileSync(join(skillsDir, dir, "SKILL.md"), "utf8")
      .replace(/^name: .+$/m, `name: ${NAME}-${id}`)
      .replace(/reel-engine/g, NAME)
      .replace(/reel-captions skill/g, `${NAME}-captions skill`);
    const out = join(codeSkills(), `${NAME}-${id}`);
    mkdirSync(out, { recursive: true });
    writeFileSync(join(out, "SKILL.md"), text);
  }

  // Let the engine's tools run without a prompt each time.
  const settings = readJson(codeSettings());
  const allow: string[] = settings.permissions?.allow ?? [];
  if (!allow.includes(`mcp__${NAME}`)) {
    settings.permissions = { ...(settings.permissions ?? {}), allow: [...allow, `mcp__${NAME}`] };
    writeJson(codeSettings(), settings);
  }
}

export async function disconnectCode() {
  const claude = claudeBinary();
  if (claude) await run(claude, ["mcp", "remove", NAME, "-s", "user"], { env: { ...process.env, HOME: HOME() } }).catch(() => {});
  if (existsSync(codeSkills()))
    for (const d of readdirSync(codeSkills()).filter((d) => d.startsWith(`${NAME}-`))) rmSync(join(codeSkills(), d), { recursive: true });
  const settings = readJson(codeSettings());
  const allow: string[] = settings.permissions?.allow ?? [];
  if (allow.includes(`mcp__${NAME}`)) {
    settings.permissions.allow = allow.filter((a) => a !== `mcp__${NAME}`);
    writeJson(codeSettings(), settings);
  }
}

/** What the person pastes into their Claude app to start the same job. */
export function handoffPrompt(styleName: string, input: { clipPath?: string; topic?: string; notes?: string }): string {
  const parts = [
    input.topic
      ? `Make a ${styleName} video with ReelGen about this:\n${input.topic}`
      : `Make a ${styleName} video with ReelGen from my clip: ${input.clipPath}`,
  ];
  if (input.notes?.trim()) parts.push(input.notes.trim());
  return parts.join("\n\n");
}
