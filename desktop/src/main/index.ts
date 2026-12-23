import { BrowserWindow, app, clipboard, dialog, ipcMain, net, protocol, shell } from "electron";
import { randomUUID } from "node:crypto";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { styleById } from "../shared/styles";
import type { AccountEvent, AccountState, JobEvent, JobRequest, ProjectInfo, StyleMedia, TimelineView } from "../shared/types";
import { cancelSignIn, claudeClient, getMode, me, setMode, signIn, signOut, type Mode } from "./account";
import { Job } from "./agent";
import { ClaudeCodeJob, claudeCodeStatus } from "./claudecode";
import {
  connectCode,
  connectDesktop,
  detect,
  disconnectCode,
  disconnectDesktop,
  handoffPrompt,
  openDesktop,
  restartDesktop,
} from "./connect";
import { engineCommand, projectsDir, startEngine, stopEngine } from "./engine";

// In development the engine sits next to this app in the repo. The packaged app carries it (and the
// style previews) in its resources folder; see scripts/package.ts.
const REPO = app.isPackaged ? process.resourcesPath : resolve(app.getAppPath(), "..");
const ENGINE = process.env.REEL_ENGINE_DIR ?? join(REPO, "engine");
const SKILLS = join(ENGINE, "skills");
// Style preview clips (repo media/styles), shown on the style cards when present.
const STYLE_MEDIA = process.env.CLIPPER_STYLE_MEDIA ?? join(REPO, "media", "styles");

let win: BrowserWindow | null = null;
/** One job per open project tab, by id. */
const jobs = new Map<string, Job | ClaudeCodeJob>();

const send = (job: string, e: JobEvent) => win?.webContents.send("job-event", job, e);

// Which style made each project, so reopening it uses the same recipe.
const styleFile = () => join(app.getPath("userData"), "project-styles.json");
function projectStyles(): Record<string, string> {
  try {
    return JSON.parse(readFileSync(styleFile(), "utf8"));
  } catch {
    return {};
  }
}
function rememberStyle(projectId: string, styleId: string) {
  const all = projectStyles();
  if (all[projectId] === styleId) return;
  all[projectId] = styleId;
  writeFileSync(styleFile(), JSON.stringify(all, null, 1));
}

function listProjects(): ProjectInfo[] {
  const dir = projectsDir();
  if (!existsSync(dir)) return [];
  const styles = projectStyles();
  const out: ProjectInfo[] = [];
  for (const id of readdirSync(dir)) {
    try {
      const v = JSON.parse(readFileSync(join(dir, id, "timeline.json"), "utf8")) as TimelineView;
      out.push({ ...v, styleId: styles[id] });
    } catch {
      // Made before the engine wrote timelines, or not finished: not listed.
    }
  }
  return out.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
const sendAccount = (e: AccountEvent) => win?.webContents.send("account-event", e);

async function accountState(fresh = false): Promise<AccountState> {
  const [who, claudeCode] = await Promise.all([me(fresh), claudeCodeStatus()]);
  // Until they choose: their own signed-in Claude Code if they have it, else the included AI.
  const mode = getMode() ?? (claudeCode.signedIn ? "code" : "included");
  return { mode, me: who, apps: detect(), claudeCode, direct: process.env.CLIPPER_DIRECT_CLAUDE === "1" };
}

// Finished videos play in the window from a private scheme, not file://.
// Tests and a second copy for development keep their settings apart.
if (process.env.CLIPPER_USER_DATA) app.setPath("userData", process.env.CLIPPER_USER_DATA);

protocol.registerSchemesAsPrivileged([
  { scheme: "media", privileges: { standard: true, secure: true, stream: true, supportFetchAPI: true } },
]);

function createWindow() {
  win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    titleBarStyle: "hiddenInset",
    trafficLightPosition: { x: 14, y: 14 },
    backgroundColor: "#111112",
    webPreferences: { preload: join(import.meta.dirname, "../preload/index.cjs"), sandbox: true, contextIsolation: true },
  });
  if (process.env.ELECTRON_RENDERER_URL) win.loadURL(process.env.ELECTRON_RENDERER_URL);
  else win.loadFile(join(import.meta.dirname, "../renderer/index.html"));
  win.on("closed", () => (win = null));
}

app.whenReady().then(() => {
  protocol.handle("media", (req) => {
    const path = decodeURIComponent(new URL(req.url).pathname);
    return net.fetch(pathToFileURL(path).toString(), { headers: req.headers });
  });

  ipcMain.handle("pick-clip", async () => {
    const r = await dialog.showOpenDialog(win!, {
      properties: ["openFile"],
      filters: [{ name: "Videos", extensions: ["mp4", "mov", "m4v", "webm", "mkv"] }],
    });
    return r.canceled ? null : r.filePaths[0];
  });

  ipcMain.handle("pick-file", async () => {
    const r = await dialog.showOpenDialog(win!, { properties: ["openFile"] });
    return r.canceled ? null : r.filePaths[0];
  });

  ipcMain.handle("start-job", (_e, req: JobRequest) => {
    const id = randomUUID();
    const style = styleById(req.styleId);
    // Reply first so the window has the id before the job's events arrive.
    setImmediate(async () => {
      if (!style) return send(id, { type: "error", text: "That style isn't available." });
      send(id, { type: "busy", busy: true });
      send(id, { type: "step", text: "Getting ready" });
      try {
        const emit = (e: JobEvent) => {
          if (e.type === "project") rememberStyle(e.view.id, style.id);
          send(id, e);
        };
        const mode = (await accountState()).mode;
        const job =
          mode === "code"
            ? new ClaudeCodeJob(req, style, SKILLS, engineCommand(ENGINE), join(app.getPath("userData"), "claude-work"), emit, projectsDir())
            : new Job(claudeClient(), req, style, SKILLS, await startEngine(ENGINE), emit, projectsDir());
        jobs.set(id, job);
        job.showProject();
        void job.run();
      } catch (e) {
        send(id, { type: "error", text: (e as Error).message });
        send(id, { type: "busy", busy: false });
      }
    });
    return id;
  });

  ipcMain.handle("answer", (_e, job: string, id: string, answer: string) => jobs.get(job)?.answer(id, answer));
  ipcMain.handle("follow-up", (_e, job: string, text: string) => jobs.get(job)?.followUp(text));
  ipcMain.handle("stop", (_e, job: string) => jobs.get(job)?.stop());
  ipcMain.handle("close", (_e, job: string) => {
    const j = jobs.get(job);
    if (j instanceof ClaudeCodeJob) j.dispose();
    else j?.stop();
    jobs.delete(job);
  });
  ipcMain.handle("projects", () => listProjects());
  ipcMain.handle("style-media", (): StyleMedia => {
    const out: StyleMedia = {};
    if (!existsSync(STYLE_MEDIA)) return out;
    for (const f of readdirSync(STYLE_MEDIA)) {
      const m = /^(.+)\.(jpg|mp4)$/.exec(f);
      if (!m) continue;
      out[m[1]] = { ...out[m[1]], [m[2] === "jpg" ? "image" : "video"]: join(STYLE_MEDIA, f) };
    }
    return out;
  });
  ipcMain.handle("reveal", (_e, path: string) => shell.showItemInFolder(path));

  // ── Where the AI runs ──
  ipcMain.handle("account", () => accountState());
  ipcMain.handle("set-mode", (_e, mode: Mode) => setMode(mode));
  ipcMain.handle("sign-in", async () => {
    try {
      const who = await signIn((code) => sendAccount({ type: "code", code }));
      if (who) sendAccount({ type: "signed-in" });
    } catch (e) {
      sendAccount({ type: "error", text: (e as Error).message });
    }
  });
  ipcMain.handle("cancel-sign-in", () => cancelSignIn());
  ipcMain.handle("sign-out", () => signOut());
  ipcMain.handle("connect", async (_e, which: "desktop" | "code") => {
    try {
      if (which === "desktop") {
        connectDesktop(engineCommand(ENGINE));
        await restartDesktop();
        return { ok: true, text: "Connected. Claude has restarted with ReelGen in it." };
      }
      await connectCode(engineCommand(ENGINE), SKILLS);
      return { ok: true, text: "Connected. In Claude Code, type /reelgen-wine (or any style) to start." };
    } catch (e) {
      console.error("[connect]", e);
      return { ok: false, text: (e as Error).message };
    }
  });
  ipcMain.handle("disconnect", async (_e, which: "desktop" | "code") => {
    if (which === "desktop") disconnectDesktop();
    else await disconnectCode();
  });
  ipcMain.handle("handoff", async (_e, req: JobRequest) => {
    const style = styleById(req.styleId);
    const text = handoffPrompt(style?.name ?? req.styleId, req);
    clipboard.writeText(text);
    if (detect().desktop.connected) {
      await openDesktop();
      return { text, opened: "desktop" as const };
    }
    return { text, opened: "none" as const };
  });

  createWindow();
  app.on("activate", () => {
    if (!BrowserWindow.getAllWindows().length) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
app.on("before-quit", () => {
  for (const j of jobs.values()) j.stop();
  void stopEngine();
});
