// Calls one engine tool against an existing data dir. Usage:
//   bun scripts/call.ts <dataDir> <outDir> <tool> '<json args>' [imageOut.jpg]
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const [dataDir, outDir, name, json, imgOut] = process.argv.slice(2);
const client = new Client({ name: "call", version: "0" });
await client.connect(
  new StdioClientTransport({
    command: "bun",
    args: [join(import.meta.dir, "../src/server.ts")],
    env: { ...process.env, REEL_DATA_DIR: dataDir, REEL_OUTPUT_DIR: outDir } as Record<string, string>,
    stderr: "inherit",
  }),
);
const r = (await client.callTool({ name, arguments: JSON.parse(json) }, undefined, { timeout: 600_000 })) as any;
for (const c of r.content) {
  if (c.type === "text") console.log(c.text);
  if (c.type === "image" && imgOut) writeFileSync(imgOut, Buffer.from(c.data, "base64"));
}
await client.close();
process.exit(r.isError ? 1 : 0);
