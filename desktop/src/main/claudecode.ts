import { type ChildProcessWithoutNullStreams, execFile, spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { promisify } from "node:util";
import type { Style } from "../shared/styles";
import type { JobEvent, JobRequest, TimelineView } from "../shared/types";
import { STEPS, firstMessage, systemPrompt } from "./agent";
import { askUrl } from "./askserver";
import { claudeBinary } from "./connect";
import type { EngineCommand } from "./connect";

/**
 * "Claude Code on this Mac": the job runs on the person's own Claude Code, signed in with their
 * own Claude plan. This app never sees or stores that sign-in; it starts `claude` in print mode
 * with our engine as its only tools, follows the same recipe as the included AI, and turns
 * Claude Code's event stream into the same steps, stills, questions and video in the window.
 */

const run = promisify(execFile);
type Emit = (e: JobEvent) => void;

// Engine tools the window already covers: the recipe is in the prompt and the clip is given.
const HIDDEN_TOOLS = ["mcp__reelgen__style_guide", "mcp__reelgen__choose_file"];
// Claude Code's own variables would make the child think it is nested, or pull in a key we hold.
const STRIP_ENV = ["CLAUDECODE", "CLAUDE_CODE_ENTRYPOINT", "CLAUDE_CODE_SSE_PORT", "ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "ANTHROPIC_BASE_URL"];

export type ClaudeCodeStatus = { installed: boolean; signedIn: boolean; plan: string | null };

/** Whether Claude Code is on this Mac and signed in, from `claude auth status`. */
export async function claudeCodeStatus(): Promise<ClaudeCodeStatus> {
  const bin = claudeBinary();
  if (!bin) return { installed: false, signedIn: false, plan: null };
  try {
    const { stdout } = await run(bin, ["auth", "status", "--json"], { env: childEnv(), timeout: 15_000 });
    const s = JSON.parse(stdout) as { loggedIn?: boolean; subscriptionType?: string; authMethod?: string };
    return { installed: true, signedIn: s.loggedIn === true, plan: s.subscriptionType ?? (s.authMethod === "claude.ai" ? "claude.ai" : null) };
  } catch {
    return { installed: true, signedIn: false, plan: null };
  }
}

function childEnv(): NodeJS.ProcessEnv {
  const env = { ...process.env };
  for (const k of STRIP_ENV) delete env[k];
  env.PATH = ["/opt/homebrew/bin", "/usr/local/bin", env.PATH ?? "/usr/bin:/bin"].join(":");
  // Exports take minutes and questions wait for a person.
  env.MCP_TOOL_TIMEOUT = String(60 * 60 * 1000);
  return env;
}

type Block = { type: string; text?: string; name?: string; input?: unknown; content?: unknown; source?: { data?: string; media_type?: string }; data?: string; mimeType?: string };

export class ClaudeCodeJob {
  running = false;
  projectId: string | null;
  private proc: ChildProcessWithoutNullStreams | null = null;
  private session: string | null = null;
  private waiting = new Map<string, (answer: string) => void>();
  private release: (() => void) | null = null;
  private stopped = false;
  private failed: string | null = null;

  constructor(
    private req: JobRequest,
    private style: Style,
    private skillsDir: string,
    private engine: EngineCommand,
    private workDir: string,
    private emit: Emit,
    private projectsDir: string,
  ) {
    this.projectId = req.projectId ?? null;
  }

  showProject() {
    if (!this.projectId) return;
    const file = join(this.projectsDir, this.projectId, "timeline.json");
    if (!existsSync(file)) return;
    try {
      this.emit({ type: "project", view: JSON.parse(readFileSync(file, "utf8")) as TimelineView });
    } catch {
      // Being rewritten right now: the next step sends it.
    }
  }

  async run() {
    await this.turn(firstMessage(this.req, this.style));
  }

  async followUp(text: string) {
    if (this.running) return;
    await this.turn(text);
  }

  answer(id: string, text: string) {
    this.waiting.get(id)?.(text);
    this.waiting.delete(id);
  }

  stop() {
    this.stopped = true;
    for (const resolve of this.waiting.values()) resolve("(The person stopped the job.)");
    this.waiting.clear();
    this.proc?.kill("SIGTERM");
  }

  /** Sends one message to Claude Code and waits until it has finished with it. */
  private async turn(text: string) {
    this.running = true;
    this.stopped = false;
    this.failed = null;
    this.emit({ type: "busy", busy: true });
    try {
      const proc = await this.ensure();
      const done = new Promise<void>((resolve) => {
        this.onResult = resolve;
        proc.once("exit", () => resolve());
      });
      proc.stdin.write(`${JSON.stringify({ type: "user", message: { role: "user", content: text } })}\n`);
      await done;
      if (this.failed) this.emit({ type: "error", text: this.failed });
    } catch (e) {
      this.emit({ type: "error", text: (e as Error).message });
    } finally {
      this.running = false;
      this.emit({ type: "busy", busy: false });
    }
  }

  private onResult: (() => void) | null = null;

  /** The Claude Code process, started (or resumed after a stop) when needed. */
  private async ensure(): Promise<ChildProcessWithoutNullStreams> {
    if (this.proc && this.proc.exitCode === null) return this.proc;
    const bin = claudeBinary();
    if (!bin) throw new Error("Claude Code isn't on this Mac anymore. Pick another way to run the AI in Settings.");
    if (!this.release) {
      const ask = await askUrl(async (q) => {
        const id = crypto.randomUUID();
        const answer = new Promise<string>((resolve) => this.waiting.set(id, resolve));
        this.emit({ type: "question", id, ...q });
        return answer;
      });
      this.release = ask.release;
      this.askAt = ask.url;
    }
    const mcp = {
      mcpServers: {
        reelgen: { command: this.engine.command, args: this.engine.args, env: { PATH: "/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin" } },
        clipperapp: { type: "http", url: this.askAt },
      },
    };
    mkdirSync(this.workDir, { recursive: true });
    const args = [
      "-p",
      "--input-format", "stream-json",
      "--output-format", "stream-json",
      "--verbose",
      // Only our tools: no shell, no file edits, none of the person's other MCP servers or settings.
      "--tools", "",
      "--strict-mcp-config",
      "--mcp-config", JSON.stringify(mcp),
      "--allowedTools", "mcp__reelgen", "mcp__clipperapp",
      "--disallowedTools", ...HIDDEN_TOOLS,
      "--setting-sources", "project",
      "--append-system-prompt", systemPrompt(this.skillsDir, this.style),
      ...(this.session ? ["--resume", this.session] : []),
    ];
    const proc = spawn(bin, args, { cwd: this.workDir, env: childEnv() });
    this.proc = proc;
    let errText = "";
    proc.stderr.on("data", (d) => (errText = (errText + d.toString()).slice(-2000)));
    proc.on("exit", (code) => {
      if (code && !this.stopped && !this.failed) this.failed = plain(errText) ?? "The editor stopped unexpectedly. Try again.";
      if (this.proc === proc) this.proc = null;
    });
    createInterface({ input: proc.stdout }).on("line", (line) => {
      try {
        this.handle(JSON.parse(line));
      } catch {
        // Not an event line.
      }
    });
    return proc;
  }

  private askAt = "";

  private handle(e: { type: string; subtype?: string; session_id?: string; message?: { content?: Block[] }; is_error?: boolean; result?: string }) {
    if (e.session_id) this.session = e.session_id;
    if (e.type === "assistant") {
      for (const b of e.message?.content ?? []) {
        if (b.type === "text" && b.text?.trim()) this.emit({ type: "message", text: b.text.trim() });
        if (b.type === "tool_use" && b.name?.startsWith("mcp__reelgen__")) {
          const tool = b.name.slice("mcp__reelgen__".length);
          this.emit({ type: "step", text: STEPS[tool] ?? "Working" });
          const input = (b.input ?? {}) as { project?: unknown };
          if (typeof input.project === "string") this.track(input.project);
        }
      }
    } else if (e.type === "user") {
      for (const b of e.message?.content ?? []) if (b.type === "tool_result") this.toolResult(b.content);
      this.showProject();
    } else if (e.type === "result") {
      if (e.is_error || (e.subtype && e.subtype !== "success")) this.failed = plain(e.result ?? "") ?? "The editor hit a problem. Try again.";
      this.onResult?.();
      this.onResult = null;
    }
  }

  private toolResult(content: unknown) {
    const parts: Block[] = typeof content === "string" ? [{ type: "text", text: content }] : Array.isArray(content) ? (content as Block[]) : [];
    for (const c of parts) {
      if (c.type === "text" && c.text) {
        const exported = /^Exported (.+\.mp4)$/m.exec(c.text);
        if (exported) this.emit({ type: "video", path: exported[1] });
        // One project named: the one this step made or changed (a list names many).
        const named = [...c.text.matchAll(/\bProject ([a-z0-9-]+-[0-9a-f]{6})\b/g)].map((m) => m[1]);
        if (named.length === 1) this.track(named[0]);
      } else if (c.type === "image") {
        const data = c.source?.data ?? c.data;
        const mime = c.source?.media_type ?? c.mimeType ?? "image/jpeg";
        if (data) this.emit({ type: "stills", image: `data:${mime};base64,${data}` });
      }
    }
  }

  private track(id: string) {
    if (existsSync(join(this.projectsDir, id))) this.projectId = id;
  }

  dispose() {
    this.stop();
    this.release?.();
  }
}

/** Claude Code's own messages, in words for someone who never opened it. */
function plain(text: string): string | null {
  if (!text.trim()) return null;
  if (/log ?in|logged out|sign in|authenticat|api key|oauth|credentials/i.test(text))
    return "Claude Code on this Mac isn't signed in. Open Claude Code, sign in, then try again.";
  if (/usage limit|limit reached|rate limit|out of (extra )?usage|quota/i.test(text))
    return "Your Claude plan's usage limit is reached for now. Try again when it resets, or use ReelGen AI in Settings.";
  if (/overloaded|529|503/i.test(text)) return "Claude is busy right now. Wait a minute and try again.";
  console.error("[claude code]", text);
  return null;
}
