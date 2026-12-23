// Drives the MCP server over stdio like an AI app would, on one clip.
// Usage: bun scripts/smoke.ts <clip> <outdir> [captionStyle]
// SMOKE_ENGINE=<ReelGen.app>/Contents/Resources/engine tests a packaged engine with only what it
// carries (its own Bun, the system PATH, nothing from Homebrew).
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const [clip, outDir, style = "bold"] = process.argv.slice(2);
const packaged = process.env.SMOKE_ENGINE;
const transport = new StdioClientTransport({
  command: packaged ? join(packaged, "bin/bun") : "bun",
  args: [join(packaged ?? join(import.meta.dir, ".."), "src/server.ts")],
  env: { ...process.env, ...(packaged ? { PATH: "/usr/bin:/bin" } : {}), REEL_DATA_DIR: join(outDir, "data"), REEL_OUTPUT_DIR: join(outDir, "out") } as Record<string, string>,
  stderr: "inherit",
});
const client = new Client({ name: "smoke", version: "0" });
await client.connect(transport);
console.log("tools:", (await client.listTools()).tools.map((t) => t.name).join(", "));

let imgN = 0;
async function call(name: string, args: Record<string, unknown>) {
  const t0 = Date.now();
  const r = (await client.callTool({ name, arguments: args }, undefined, { timeout: 600_000 })) as any;
  console.log(`\n=== ${name} (${((Date.now() - t0) / 1000).toFixed(1)}s)${r.isError ? " ERROR" : ""}`);
  for (const c of r.content) {
    if (c.type === "text") console.log(c.text);
    if (c.type === "image") {
      const f = join(outDir, `look-${++imgN}.jpg`);
      writeFileSync(f, Buffer.from(c.data, "base64"));
      console.log("[image saved]", f);
    }
  }
  if (r.isError) process.exit(1);
  return r.content.find((c: any) => c.type === "text")?.text as string;
}

const opened = await call("open_clip", { path: clip, name: "smoke test" });
const id = /Project (\S+) /.exec(opened)![1];
await call("transcribe", { project: id });
await call("cut", { project: id, remove_pauses: true });
if (process.env.BIG) {
  await call("set_big_words", { project: id, auto: true });
  await call("set_captions", { project: id, style, position: 0.8 });
} else await call("set_captions", { project: id, style });
await call("look", { project: id, count: 6 });
if (!process.env.SKIP_EXPORT) await call("export", { project: id });
await client.close();
