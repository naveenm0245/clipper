// Puts the exported site and the /share/ page in preview/dist.
//   bun preview/scripts/build.ts      (then: wrangler deploy, from preview/)
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { STYLES } from "../../desktop/src/shared/styles";

const root = join(import.meta.dir, "../..");
const dist = join(root, "preview/dist");
const skills = join(root, "engine/skills");
const version = JSON.parse(readFileSync(join(root, "desktop/package.json"), "utf8")).version as string;

const web = Bun.spawnSync(["node_modules/.bin/next", "build"], {
  cwd: join(root, "web"),
  env: { ...process.env, PREVIEW_EXPORT: "1", NEXT_PUBLIC_SITE_URL: "https://reelgenai.com", NEXT_PUBLIC_API_URL: "/api" },
  stdout: "ignore",
  stderr: "inherit",
});
if (web.exitCode !== 0) throw new Error("The site build failed.");
rmSync(dist, { recursive: true, force: true });
cpSync(join(root, "web/out"), dist, { recursive: true });
mkdirSync(join(dist, "share"), { recursive: true });
writeFileSync(join(dist, "robots.txt"), "User-agent: *\nDisallow: /\n");

const zip = Bun.spawnSync(["zip", "-qr", join(dist, "share/reelgen-skills.zip"), ".", "-x", "*.DS_Store"], { cwd: skills });
if (zip.exitCode !== 0) throw new Error("Could not zip the skills.");

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cards = STYLES.map((s) => {
  const text = readFileSync(join(skills, s.skill, "SKILL.md"), "utf8").replace(/^---\n[\s\S]*?\n---\n+/, "");
  const has = (ext: string) => existsSync(join(root, "media/styles", `${s.id}.${ext}`));
  const poster = has("jpg") ? ` poster="https://reelgen-media.fdrop.cc/styles/${s.id}.jpg"` : "";
  const pic = has("mp4")
    ? `<video src="https://reelgen-media.fdrop.cc/styles/${s.id}.mp4"${poster} muted loop playsinline controls preload="none"></video>`
    : has("jpg") ? `<img src="https://reelgen-media.fdrop.cc/styles/${s.id}.jpg" alt="" loading="lazy">` : "";
  return `<article>${pic}<h3>${esc(s.name)}</h3><p>${esc(s.tagline)}</p><details><summary>Read the skill</summary><pre>${esc(text)}</pre></details></article>`;
}).join("\n");
if (readdirSync(skills).filter((d) => d.startsWith("reel-")).length !== STYLES.length) console.warn("Some skills have no style card.");

const page = readFileSync(join(root, "preview/src/share.html"), "utf8")
  .replaceAll("{{version}}", version)
  .replaceAll("{{count}}", String(STYLES.length))
  .replace("{{cards}}", () => cards);
writeFileSync(join(dist, "share/index.html"), page);
console.log("preview/dist is ready");
