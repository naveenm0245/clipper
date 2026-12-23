// Uploads every file under a folder to an R2 bucket, keeping paths as keys.
//   bun scripts/upload-media.ts ../media --remote   (real bucket)
//   bun scripts/upload-media.ts ../media --local    (wrangler dev's local bucket)
// The bucket is reelgen-media (public, behind reelgen-media.fdrop.cc); MEDIA_BUCKET=<name> picks another.
import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const dir = process.argv[2] ?? "../media";
const where = process.argv.includes("--local") ? "--local" : "--remote";
const bucket = process.env.MEDIA_BUCKET ?? "reelgen-media";
const types: Record<string, string> = {
  mp4: "video/mp4", webm: "video/webm", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png",
  webp: "image/webp", svg: "image/svg+xml", gif: "image/gif", ico: "image/x-icon",
};

const walk = (d: string): string[] => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(dir);
let done = 0;
const queue = [...files];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let file = queue.shift(); file; file = queue.shift()) {
      const key = relative(dir, file).split("\\").join("/");
      const type = types[key.split(".").pop()!.toLowerCase()] ?? "application/octet-stream";
      const p = Bun.spawn(["./node_modules/.bin/wrangler", "r2", "object", "put", `${bucket}/${key}`, "--file", file, "--content-type", type, "--cache-control", "public, max-age=604800", where], { stdout: "ignore", stderr: "pipe" });
      if ((await p.exited) !== 0) console.error(`failed ${key}: ${await new Response(p.stderr).text()}`);
      else console.log(`${++done}/${files.length} ${key}`);
    }
  }),
);
