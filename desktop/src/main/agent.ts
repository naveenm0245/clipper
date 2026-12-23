import Anthropic from "@anthropic-ai/sdk";
import { randomUUID } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { JobEvent, JobRequest, TimelineView } from "../shared/types";
import type { Style } from "../shared/styles";
import { callEngine, type EngineTool } from "./engine";

/**
 * The editor behind the window: Claude follows the style's recipe (the same skill files the AI
 * apps use) and drives the engine's tools. The person never sees any of it; they see steps,
 * stills, short notes, questions as buttons, and the finished video.
 */

type Emit = (e: JobEvent) => void;
type Msg = Anthropic.Beta.BetaMessageParam;

const MODEL = "claude-opus-5-5";

/** Plain-words names for what each engine tool is doing. */
export const STEPS: Record<string, string> = {
  open_clip: "Opening your clip",
  transcribe: "Listening to what you say",
  get_transcript: "Reading the words",
  cut: "Cutting pauses and repeated takes",
  set_captions: "Setting the captions",
  set_big_words: "Placing the big words",
  add_list: "Adding a checklist",
  add_graphics: "Adding graphics",
  set_theme: "Setting the colour",
  set_zooms: "Adding zooms",
  set_framing: "Framing the shot",
  set_sound: "Adding music and sound",
  find_images: "Finding pictures",
  make_collage: "Building the scenes",
  look: "Checking how it looks",
  export: "Rendering the final video",
  undo: "Undoing the last change",
};

const ASK_USER: Anthropic.Beta.BetaTool = {
  name: "ask_user",
  description:
    "Ask the person a question. The app shows it with one button per option (and a text box if allow_other). Returns the answer they picked or typed. This is the only way to ask anything.",
  input_schema: {
    type: "object",
    properties: {
      question: { type: "string", description: "One short, plain question" },
      options: { type: "array", items: { type: "string" }, minItems: 2, maxItems: 4, description: "2-4 short answers, the likely one first" },
      allow_other: { type: "boolean", description: "Also let them type their own answer" },
    },
    required: ["question", "options"],
  },
};

function recipe(skillsDir: string, skill: string): string {
  const text = readFileSync(join(skillsDir, skill, "SKILL.md"), "utf8");
  // Drop the front matter: it only matters to skill loaders.
  return text.replace(/^---[\s\S]*?---\s*/, "").trim();
}

export function systemPrompt(skillsDir: string, style: Style): string {
  // Styles that build on the captions recipe say so ("steps 1–4 of the reel-captions skill").
  const own = recipe(skillsDir, style.skill);
  const base = style.skill !== "reel-captions" && /reel-captions skill/.test(own) ? "reel-captions" : null;
  const recipes = [base, style.skill]
    .filter((s): s is string => !!s)
    .map((s) => `<recipe name="${s}">\n${recipe(skillsDir, s)}\n</recipe>`)
    .join("\n\n");
  return `You are the editor inside ReelGen, a Mac app that turns clips (or a topic) into finished vertical shorts. The person using it is not technical. In the app they dropped a clip or typed a topic and picked the "${style.name}" style. They never see your tools, recipes, project ids, word ids or internal file paths, and never hear technical terms.

How to talk to them:
- Write one or two short, plain sentences at a time, only when it helps: what you're about to do, or what you changed. No markdown, no lists, no ids.
- To ask anything, call ask_user with one short question and 2-4 short options. Never ask in plain text. Ask only what the recipe says to ask, or what you truly can't decide yourself.
- Every still you look at is shown to them automatically. Where the recipe says to show the stills and ask before exporting, call ask_user ("Happy with how it looks?" with options like "Export it" and "Change something", allow_other true).
- After the export, say in one sentence what you made. The app shows the video itself, so don't give the file path.
- If something fails, fix it yourself when you can. Otherwise explain in one plain sentence what they could do.
- Later they may ask for changes in their own words. Edit the same project and export again.
- If they name an earlier project, it already exists: change that project (its id is given) instead of starting a new one, unless the new style needs a fresh start.

Follow this recipe for the style. Its tools are the tools you have. Where it says to ask or tell the person, do it the way described above.

${recipes}`;
}

export function firstMessage(req: JobRequest, style: Style): string {
  const lines = [`Style: ${style.name}.`];
  if (req.projectId) lines.push(`Earlier project to work on: ${req.projectId}`);
  if (req.clipPath) lines.push(`Clip: ${req.clipPath}`);
  if (req.topic) lines.push(`Topic or script:\n${req.topic}`);
  if (req.notes?.trim()) lines.push(`What they asked for: ${req.notes.trim()}`);
  return lines.join("\n");
}

export class Job {
  private messages: Msg[] = [];
  private system: string;
  private tools: Anthropic.Beta.BetaToolUnion[];
  private waiting = new Map<string, (answer: string) => void>();
  private stopped = false;
  running = false;
  /** The engine project this job is editing, once known. */
  projectId: string | null = null;

  constructor(
    private client: Anthropic,
    private req: JobRequest,
    private style: Style,
    skillsDir: string,
    engineTools: EngineTool[],
    private emit: Emit,
    private projectsDir: string,
  ) {
    this.projectId = req.projectId ?? null;
    this.system = systemPrompt(skillsDir, style);
    this.tools = [
      ...engineTools
        // The recipe is already in the prompt and the clip path is given: these are for AI apps.
        .filter((t) => t.name !== "style_guide" && t.name !== "choose_file")
        .map(
        (t): Anthropic.Beta.BetaTool => ({
          name: t.name,
          description: t.description,
          input_schema: t.inputSchema as Anthropic.Beta.BetaTool.InputSchema,
        }),
      ),
      ASK_USER,
    ];
    this.messages.push({ role: "user", content: firstMessage(req, style) });
  }

  /** Sends the project's timeline (written by the engine on every change) to the window. */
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

  answer(id: string, text: string) {
    this.waiting.get(id)?.(text);
    this.waiting.delete(id);
  }

  stop() {
    this.stopped = true;
    for (const resolve of this.waiting.values()) resolve("(The person stopped the job.)");
    this.waiting.clear();
  }

  async followUp(text: string) {
    if (this.running) return;
    this.messages.push({ role: "user", content: text });
    await this.run();
  }

  async run() {
    this.running = true;
    this.stopped = false;
    this.emit({ type: "busy", busy: true });
    try {
      await this.loop();
    } catch (e) {
      this.emit({ type: "error", text: describeError(e) });
    } finally {
      this.running = false;
      this.emit({ type: "busy", busy: false });
    }
  }

  private async loop() {
    while (!this.stopped) {
      const stream = this.client.beta.messages.stream({
        model: MODEL,
        max_tokens: 64000,
        output_config: { effort: "medium" },
        // If a safety check declines, the API retries on a fallback model in the same call.
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        // Recipes and tools are the same every turn: cache them.
        cache_control: { type: "ephemeral" },
        system: this.system,
        tools: this.tools,
        messages: this.messages,
      });
      const message = await stream.finalMessage();
      this.messages.push({ role: "assistant", content: message.content });

      for (const b of message.content) if (b.type === "text" && b.text.trim()) this.emit({ type: "message", text: b.text.trim() });

      if (message.stop_reason === "refusal") throw new Error("This request couldn't be done. Try a different clip or topic.");
      if (message.stop_reason === "pause_turn") continue;
      const uses = message.content.filter((b): b is Anthropic.Beta.BetaToolUseBlock => b.type === "tool_use");
      if (!uses.length) return;
      if (message.stop_reason === "max_tokens") throw new Error("The editor ran out of room mid-step. Try again.");

      const results: Anthropic.Beta.BetaToolResultBlockParam[] = [];
      for (const use of uses) results.push(await this.runTool(use));
      this.messages.push({ role: "user", content: results });
    }
  }

  private async runTool(use: Anthropic.Beta.BetaToolUseBlock): Promise<Anthropic.Beta.BetaToolResultBlockParam> {
    const input = (use.input ?? {}) as Record<string, unknown>;
    if (this.stopped) return { type: "tool_result", tool_use_id: use.id, is_error: true, content: "The person stopped the job." };

    if (use.name === "ask_user") {
      const options = Array.isArray(input.options) ? input.options.map(String).slice(0, 4) : [];
      const id = randomUUID();
      const answer = new Promise<string>((resolve) => this.waiting.set(id, resolve));
      this.emit({ type: "question", id, question: String(input.question ?? ""), options, allowOther: input.allow_other === true });
      return { type: "tool_result", tool_use_id: use.id, content: await answer };
    }

    this.emit({ type: "step", text: STEPS[use.name] ?? "Working" });
    try {
      const r = await callEngine(use.name, input);
      // Which project: the one the tool was given, or the one it just made.
      const made = use.name === "list_projects" ? undefined : r.content.map((c) => (c.type === "text" ? /\bProject ([a-z0-9-]+-[0-9a-f]{6})\b/.exec(c.text)?.[1] : undefined)).find(Boolean);
      const id = typeof input.project === "string" ? input.project : made;
      if (id && existsSync(join(this.projectsDir, id))) this.projectId = id;
      this.showProject();
      const content: Anthropic.Beta.BetaToolResultBlockParam["content"] = [];
      for (const c of r.content) {
        if (c.type === "text") {
          content.push({ type: "text", text: c.text });
          const exported = /^Exported (.+\.mp4)$/m.exec(c.text);
          if (exported && !r.isError) this.emit({ type: "video", path: exported[1] });
        } else if (c.type === "image") {
          this.emit({ type: "stills", image: `data:${c.mimeType};base64,${c.data}` });
          content.push({
            type: "image",
            source: { type: "base64", media_type: c.mimeType as "image/jpeg", data: c.data },
          });
        }
      }
      return { type: "tool_result", tool_use_id: use.id, is_error: r.isError === true, content };
    } catch (e) {
      return { type: "tool_result", tool_use_id: use.id, is_error: true, content: (e as Error).message };
    }
  }
}

/** One plain sentence for the window; the technical detail goes to the log for us. */
function describeError(e: unknown): string {
  console.error("[job]", e);
  // Our API answers with a reason in the Anthropic error shape.
  const reason = e instanceof Anthropic.APIError ? (e.error as { error?: { message?: string } } | undefined)?.error?.message : undefined;
  if (reason === "daily_limit")
    return "You've used today's included AI. It resets at midnight (UTC), or connect your own Claude in Settings.";
  if (reason === "no_plan") return "The included AI comes with a ReelGen plan. Get one on the website, or connect your own Claude in Settings.";
  if (reason === "signed_out") return "You were signed out. Sign in again in Settings.";
  if (reason === "ai_unavailable" || reason === "ai_not_configured")
    return "The included AI isn't available right now. Try again in a few minutes, or connect your own Claude in Settings.";
  if (e instanceof Anthropic.RateLimitError) return "The editor is busy right now. Wait a minute and try again.";
  if (e instanceof Anthropic.APIConnectionError) return "Couldn't reach the editor. Check your internet connection and try again.";
  if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError)
    return "The editor couldn't sign in. Sign in again in Settings.";
  if (e instanceof Anthropic.APIError) return "The editor hit a problem. Try again.";
  if (e instanceof Anthropic.AnthropicError) return "The editor couldn't sign in. Sign in again in Settings.";
  return (e as Error).message;
}
