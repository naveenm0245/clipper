import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { randomBytes } from "node:crypto";
import { createServer, type Server as HttpServer } from "node:http";
import type { AddressInfo } from "node:net";

/**
 * A tiny MCP server inside the app with one tool, ask_user, for Claude Code jobs: Claude Code
 * calls it, the window shows the question as buttons, and the answer goes back as the result.
 * Listens on localhost only; each job gets its own secret path.
 */

export type Ask = (q: { question: string; options: string[]; allowOther: boolean }) => Promise<string>;

const askers = new Map<string, Ask>();
let http: HttpServer | null = null;
let port = 0;

const ASK_TOOL = {
  name: "ask_user",
  description:
    "Ask the person a question. The app shows it with one button per option (and a text box if allow_other). Returns the answer they picked or typed. This is the only way to ask anything.",
  inputSchema: {
    type: "object" as const,
    properties: {
      question: { type: "string", description: "One short, plain question" },
      options: { description: "2-4 short answers, the likely one first, as a list of strings" },
      allow_other: { type: "boolean", description: "Also let them type their own answer" },
    },
    required: ["question", "options"],
  },
};

async function start(): Promise<number> {
  if (http) return port;
  http = createServer(async (req, res) => {
    const token = /^\/ask\/([\w-]+)$/.exec(req.url ?? "")?.[1];
    const ask = token ? askers.get(token) : undefined;
    if (!ask) {
      res.writeHead(404).end();
      return;
    }
    // Stateless: a fresh server per request, which is all one tool needs.
    const server = new Server({ name: "clipperapp", version: "0.1.0" }, { capabilities: { tools: {} } });
    server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: [ASK_TOOL] }));
    server.setRequestHandler(CallToolRequestSchema, async (r) => {
      const a = (r.params.arguments ?? {}) as { question?: unknown; options?: unknown; allow_other?: unknown };
      // Models sometimes send the list as a JSON string: accept both.
      let list: unknown = a.options;
      if (typeof list === "string") {
        try {
          list = JSON.parse(list);
        } catch {
          list = (list as string).split(/\s*[|\n]\s*/);
        }
      }
      const options = Array.isArray(list) ? list.map(String).filter(Boolean).slice(0, 4) : [];
      const answer = await ask({ question: String(a.question ?? ""), options, allowOther: a.allow_other === true });
      return { content: [{ type: "text", text: answer }] };
    });
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
    res.on("close", () => {
      void transport.close();
      void server.close();
    });
    await server.connect(transport);
    await transport.handleRequest(req, res);
  });
  await new Promise<void>((resolve) => http!.listen(0, "127.0.0.1", resolve));
  port = (http.address() as AddressInfo).port;
  return port;
}

/** Registers a job's question handler and returns the URL Claude Code should use. */
export async function askUrl(ask: Ask): Promise<{ url: string; release: () => void }> {
  const p = await start();
  const token = randomBytes(18).toString("hex");
  askers.set(token, ask);
  return { url: `http://127.0.0.1:${p}/ask/${token}`, release: () => askers.delete(token) };
}
