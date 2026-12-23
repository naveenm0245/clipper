import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

/**
 * The video engine: the same reel-engine MCP server the AI apps use, started once and kept
 * running. The app talks to it over stdio exactly like Claude Code does.
 */

export type EngineTool = { name: string; description: string; inputSchema: Record<string, unknown> };

let client: Client | null = null;
let tools: EngineTool[] = [];

/** Bun, found where installers put it: apps opened from Finder don't get the shell's PATH. */
function bunPath(): string {
  const candidates = [
    process.env.REEL_BUN,
    // The packaged app carries its own copy.
    join(process.resourcesPath, "engine", "bin", "bun"),
    join(homedir(), ".bun", "bin", "bun"),
    "/opt/homebrew/bin/bun",
    "/usr/local/bin/bun",
  ].filter((p): p is string => !!p);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error("The video engine needs Bun, which isn't installed on this Mac.");
  return found;
}

/**
 * Where the engine keeps its projects (engine/src/config.ts DATA_DIR): the engine runs with this
 * app's environment, so the same override applies to both.
 */
export const projectsDir = () =>
  join(process.env.REEL_DATA_DIR ?? join(homedir(), "Library", "Application Support", process.env.REEL_APP_NAME ?? "ReelGen"), "projects");

/** How to start the engine: also written into Claude Desktop / Claude Code by "Use my own Claude". */
export const engineCommand = (engineRoot: string) => ({ command: bunPath(), args: [join(engineRoot, "src", "server.ts")] });

export async function startEngine(engineRoot: string): Promise<EngineTool[]> {
  if (client) return tools;
  const c = new Client({ name: "reelgen-desktop", version: "0.1.0" });
  const env: Record<string, string> = {};
  for (const [k, v] of Object.entries(process.env)) if (v !== undefined) env[k] = v;
  // ffmpeg and friends live in Homebrew; a Finder launch has only the system PATH.
  env.PATH = ["/opt/homebrew/bin", "/usr/local/bin", env.PATH ?? "/usr/bin:/bin"].join(":");
  await c.connect(
    new StdioClientTransport({ command: bunPath(), args: [join(engineRoot, "src", "server.ts")], env, stderr: "inherit" }),
  );
  const listed = await c.listTools();
  tools = listed.tools.map((t) => {
    // The API takes a plain JSON schema; drop the $schema marker zod adds.
    const { $schema: _drop, ...schema } = t.inputSchema as Record<string, unknown>;
    return { name: t.name, description: t.description ?? "", inputSchema: schema };
  });
  client = c;
  return tools;
}

/** Runs one engine tool. Renders and cut-outs can take many minutes, so the timeout is long. */
export async function callEngine(name: string, args: Record<string, unknown>): Promise<CallToolResult> {
  if (!client) throw new Error("The video engine isn't running.");
  return (await client.callTool({ name, arguments: args }, undefined, {
    timeout: 30 * 60_000,
    resetTimeoutOnProgress: true,
  })) as CallToolResult;
}

export async function stopEngine() {
  await client?.close();
  client = null;
}
