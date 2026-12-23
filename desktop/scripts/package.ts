// Builds desktop/dist/ReelGen-<version>-arm64.dmg: the app with the engine, Bun, ffmpeg and whisper
// inside, signed with the Developer ID in the keychain and notarized by Apple. Run scripts/build-tools.sh once first.
// Notarizing uses the keychain profile "clipr" (xcrun notarytool store-credentials clipr).
import { cpSync, existsSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const desktop = join(import.meta.dir, "..");
const engine = join(desktop, "../engine");
const tools = join(desktop, "build/tools");
const stage = join(desktop, "build/stage");
const run = (cmd: string[], cwd = desktop) => {
  const p = Bun.spawnSync(cmd, { cwd, stdout: "inherit", stderr: "inherit" });
  if (p.exitCode !== 0) throw new Error(`Failed: ${cmd.slice(0, 3).join(" ")}`);
};
const TOOLS = ["ffmpeg", "ffprobe", "whisper-cli", "segment", "faces", "cutout"];
for (const t of TOOLS) if (!existsSync(join(tools, t))) throw new Error(`${t} is missing: run scripts/build-tools.sh first.`);

run(["bun", "run", "build"]);
rmSync(stage, { recursive: true, force: true });

// The app: everything is bundled into out/, so it has no dependencies to install.
const pkg = JSON.parse(readFileSync(join(desktop, "package.json"), "utf8"));
mkdirSync(join(stage, "app"), { recursive: true });
cpSync(join(desktop, "out"), join(stage, "app/out"), { recursive: true });
const { version, description, main } = pkg;
writeFileSync(join(stage, "app/package.json"), JSON.stringify({ name: "reelgen", version, description, main, type: "module", author: "ReelGen" }, null, 2));

// The engine: one bundled file in src/ (it finds assets/, skills/ and bin/ next to src/), plus the
// canvas library, which is native.
const e = join(stage, "engine");
for (const d of ["assets", "skills"]) cpSync(join(engine, d), join(e, d), { recursive: true });
run(["bun", "build", join(engine, "src/server.ts"), "--target=bun", "--external=@napi-rs/canvas", `--outfile=${join(e, "src/server.ts")}`]);
const canvas = realpathSync(join(engine, "node_modules/@napi-rs/canvas"));
cpSync(canvas, join(e, "node_modules/@napi-rs/canvas"), { recursive: true });
cpSync(realpathSync(join(canvas, "../canvas-darwin-arm64")), join(e, "node_modules/@napi-rs/canvas-darwin-arm64"), { recursive: true });
mkdirSync(join(e, "bin"), { recursive: true });
for (const t of TOOLS) cpSync(join(tools, t), join(e, "bin", t));
cpSync(realpathSync(process.execPath), join(e, "bin/bun"));

run(["sips", "-s", "format", "png", "-z", "1024", "1024", join(desktop, "../media/logo.webp"), "--out", join(stage, "icon.png")]);
const electron = realpathSync(join(desktop, "node_modules/electron"));
const electronVersion = JSON.parse(readFileSync(join(electron, "package.json"), "utf8")).version;
run(["bunx", "electron-builder@26.18.0", "--mac", "--arm64", "--publish", "never", `-c.electronVersion=${electronVersion}`, `-c.electronDist=${join(electron, "dist")}`]);

// Apple checks the DMG and the app in it; stapling attaches the approval.
const dmg = join(desktop, "dist", `ReelGen-${version}-arm64.dmg`);
run(["xcrun", "notarytool", "submit", dmg, "--keychain-profile", "clipr", "--wait"]);
run(["xcrun", "stapler", "staple", dmg]); // fails if Apple rejected it
