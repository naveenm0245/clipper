import Anthropic from "@anthropic-ai/sdk";
import { app, safeStorage, shell } from "electron";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * How the app reaches Claude:
 * - "included": through our API (/ai), signed in with a ReelGen account. The Anthropic key
 *   stays on our server; the app holds only its own sign-in token.
 * - "own": the person's own Claude app (Claude Desktop or Claude Code) does the editing, on their
 *   own Claude plan. This app then hands requests over to it (see connect.ts).
 */

export type Mode = "included" | "code" | "own";
export type Me = { email: string; name: string | null; plan: string | null; aiIncluded: boolean };

export const API_URL = (process.env.CLIPPER_API_URL ?? "http://localhost:8790").replace(/\/$/, "");

type Saved = { mode?: Mode; token?: string };
const file = () => join(app.getPath("userData"), "settings.json");

function load(): Saved {
  try {
    return JSON.parse(readFileSync(file(), "utf8"));
  } catch {
    return {};
  }
}
function save(s: Saved) {
  writeFileSync(file(), JSON.stringify(s, null, 2));
}

/** The sign-in token, kept encrypted with the Mac keychain. */
function token(): string | null {
  const t = load().token;
  if (!t) return null;
  try {
    return safeStorage.decryptString(Buffer.from(t, "base64"));
  } catch {
    return null;
  }
}
function setToken(t: string | null) {
  const s = load();
  if (t) s.token = safeStorage.encryptString(t).toString("base64");
  else delete s.token;
  save(s);
}

/** The chosen way to run the AI, or undefined until the person picks one. */
export const getMode = (): Mode | undefined => load().mode;
export function setMode(mode: Mode) {
  save({ ...load(), mode });
}

let meCache: { me: Me | null; at: number } | null = null;
export async function me(fresh = false): Promise<Me | null> {
  const t = token();
  if (!t) return null;
  if (!fresh && meCache && Date.now() - meCache.at < 60_000) return meCache.me;
  try {
    const r = await fetch(`${API_URL}/app/me`, { headers: { authorization: `Bearer ${t}` } });
    if (r.status === 401) {
      setToken(null);
      meCache = { me: null, at: Date.now() };
      return null;
    }
    const value = r.ok ? ((await r.json()) as Me) : (meCache?.me ?? null);
    meCache = { me: value, at: Date.now() };
    return value;
  } catch {
    // Offline: keep what we knew.
    return meCache?.me ?? null;
  }
}

let signingIn: AbortController | null = null;

/**
 * Sign-in like a TV app: get a code, open the browser on the approve page, and poll until the
 * person approves. onCode lets the window show the code so they can match it.
 */
export async function signIn(onCode: (code: string) => void): Promise<Me | null> {
  signingIn?.abort();
  const ctl = new AbortController();
  signingIn = ctl;
  const start = await fetch(`${API_URL}/device/start`, { method: "POST", signal: ctl.signal });
  if (!start.ok) throw new Error("Couldn't reach ReelGen. Check your internet connection.");
  const d = (await start.json()) as { code: string; pollSecret: string; approveUrl: string; interval: number; expiresIn: number };
  onCode(d.code);
  if (process.env.CLIPPER_NO_BROWSER !== "1") await shell.openExternal(d.approveUrl);
  else console.log("[sign-in] approve at", d.approveUrl);
  const until = Date.now() + d.expiresIn * 1000;
  while (Date.now() < until && !ctl.signal.aborted) {
    await new Promise((r) => setTimeout(r, d.interval * 1000));
    if (ctl.signal.aborted) break;
    const r = await fetch(`${API_URL}/device/poll?secret=${encodeURIComponent(d.pollSecret)}`, { signal: ctl.signal }).catch(() => null);
    if (!r || r.status === 202) continue;
    if (r.ok) {
      const { token: t } = (await r.json()) as { token: string };
      setToken(t);
      signingIn = null;
      return me(true);
    }
    break;
  }
  signingIn = null;
  if (ctl.signal.aborted) return null;
  throw new Error("The sign-in code expired. Try again.");
}

export function cancelSignIn() {
  signingIn?.abort();
  signingIn = null;
}

export async function signOut() {
  const t = token();
  setToken(null);
  meCache = null;
  if (t) await fetch(`${API_URL}/app/logout`, { method: "POST", headers: { authorization: `Bearer ${t}` } }).catch(() => {});
}

/**
 * The Claude client for a job. Through our API when signed in. CLIPPER_DIRECT_CLAUDE=1 is for us
 * while developing: it uses this Mac's own Anthropic sign-in (ant auth login) instead.
 */
export function claudeClient(): Anthropic {
  if (process.env.CLIPPER_DIRECT_CLAUDE === "1") return new Anthropic();
  const t = token();
  if (!t) throw new SignInNeeded();
  return new Anthropic({ baseURL: `${API_URL}/ai`, authToken: t, apiKey: null });
}

export class SignInNeeded extends Error {
  constructor() {
    super("Sign in to ReelGen to use the included AI, or connect your own Claude in Settings.");
  }
}

export const hasSavedSettings = () => existsSync(file());
