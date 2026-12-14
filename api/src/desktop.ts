import { Hono } from "hono";
import { getCookie } from "hono/cookie";

/**
 * The desktop app's side of the API:
 * - sign-in by device code (the app shows a code, the person approves it on the site),
 * - /app/me for who is signed in,
 * - /ai/v1/messages: Claude with our key, for people whose plan includes the AI. The app points
 *   the Anthropic SDK here; the key never leaves the Worker.
 */

export type DesktopBindings = {
  DB: D1Database;
  SITE_URL: string;
  ANTHROPIC_API_KEY?: string;
  AI_DAILY_INPUT_TOKENS: string;
  AI_DAILY_OUTPUT_TOKENS: string;
};

const desktop = new Hono<{ Bindings: DesktopBindings }>();

const CODE_TTL_S = 10 * 60;
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0/O, 1/I/L

function randomCode(): string {
  const b = crypto.getRandomValues(new Uint8Array(8));
  const s = [...b].map((x) => ALPHABET[x % ALPHABET.length]).join("");
  return `${s.slice(0, 4)}-${s.slice(4)}`;
}
function randomSecret(prefix = ""): string {
  const b = crypto.getRandomValues(new Uint8Array(32));
  return prefix + btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function sha256(s: string): Promise<string> {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
const today = () => new Date().toISOString().slice(0, 10);

// ── Device sign-in ───────────────────────────────────────────────────────────
desktop.post("/device/start", async (c) => {
  const code = randomCode();
  const secret = randomSecret();
  await c.env.DB.prepare(`INSERT INTO device_codes (code, poll_secret, expires_at) VALUES (?, ?, unixepoch() + ?)`)
    .bind(code, secret, CODE_TTL_S)
    .run();
  return c.json({
    code,
    pollSecret: secret,
    approveUrl: `${c.env.SITE_URL.replace(/\/$/, "")}/device/?code=${code}`,
    interval: 3,
    expiresIn: CODE_TTL_S,
  });
});

/** The app polls with its secret: 202 until approved, then the token exactly once. */
desktop.get("/device/poll", async (c) => {
  const secret = c.req.query("secret") ?? "";
  const row = await c.env.DB.prepare(
    `SELECT code, status, token, expires_at < unixepoch() AS expired FROM device_codes WHERE poll_secret = ?`,
  )
    .bind(secret)
    .first<{ code: string; status: string; token: string | null; expired: number }>();
  if (!row) return c.json({ error: "unknown" }, 404);
  if (row.status === "approved" && row.token) {
    await c.env.DB.prepare(`UPDATE device_codes SET status = 'claimed', token = NULL WHERE code = ?`).bind(row.code).run();
    return c.json({ token: row.token });
  }
  if (row.expired || row.status === "claimed") return c.json({ error: "expired" }, 410);
  return c.json({ status: "pending" }, 202);
});

/** The website calls this when the signed-in person clicks Approve. */
desktop.post("/device/approve", async (c) => {
  const sid = getCookie(c, "oe_session");
  const body = await c.req.json<{ code?: string }>().catch(() => ({}) as { code?: string });
  const code = (body.code ?? "").trim().toUpperCase();
  if (!sid) return c.json({ error: "signed_out" }, 401);
  const user = await c.env.DB.prepare(`SELECT user_id FROM sessions WHERE id = ? AND expires_at > unixepoch()`)
    .bind(sid)
    .first<{ user_id: string }>();
  if (!user) return c.json({ error: "signed_out" }, 401);
  const token = randomSecret("oe_");
  const res = await c.env.DB.batch([
    c.env.DB.prepare(
      `UPDATE device_codes SET status = 'approved', user_id = ?, token = ? WHERE code = ? AND status = 'pending' AND expires_at > unixepoch()`,
    ).bind(user.user_id, token, code),
    c.env.DB.prepare(
      `INSERT INTO app_tokens (hash, user_id) SELECT ?, ? WHERE EXISTS (SELECT 1 FROM device_codes WHERE code = ? AND token = ?)`,
    ).bind(await sha256(token), user.user_id, code, token),
  ]);
  if (!res[0]?.meta.changes) return c.json({ error: "invalid_or_expired" }, 400);
  return c.json({ ok: true });
});

// ── Who is signed in (bearer token) ──────────────────────────────────────────
type AppUser = { userId: string; email: string; name: string | null; plan: string | null };

// Token checks are cached per isolate for a minute: every AI request carries one.
const authCache = new Map<string, { user: AppUser | null; until: number }>();

async function appUser(db: D1Database, auth: string | undefined): Promise<AppUser | null> {
  const token = /^Bearer (oe_[\w-]+)$/.exec(auth ?? "")?.[1];
  if (!token) return null;
  const hash = await sha256(token);
  const hit = authCache.get(hash);
  if (hit && hit.until > Date.now()) return hit.user;
  const row = await db
    .prepare(
      `SELECT u.id, u.email, u.name,
              (SELECT o.plan FROM orders o WHERE o.user_id = u.id AND o.status = 'paid'
                 AND (o.plan = 'lifetime'
                      OR (o.plan = 'monthly' AND o.created_at > unixepoch() - 32 * 86400)
                      OR (o.plan = 'yearly' AND o.created_at > unixepoch() - 367 * 86400))
                ORDER BY o.plan = 'lifetime' DESC, o.created_at DESC LIMIT 1) AS plan
         FROM app_tokens t JOIN users u ON u.id = t.user_id WHERE t.hash = ?`,
    )
    .bind(hash)
    .first<{ id: string; email: string; name: string | null; plan: string | null }>();
  const user = row ? { userId: row.id, email: row.email, name: row.name, plan: row.plan } : null;
  if (authCache.size > 5000) authCache.clear();
  authCache.set(hash, { user, until: Date.now() + 60_000 });
  return user;
}

desktop.get("/app/me", async (c) => {
  const u = await appUser(c.env.DB, c.req.header("authorization"));
  if (!u) return c.json({ error: "signed_out" }, 401);
  return c.json({ email: u.email, name: u.name, plan: u.plan, aiIncluded: !!u.plan });
});

desktop.post("/app/logout", async (c) => {
  const token = /^Bearer (oe_[\w-]+)$/.exec(c.req.header("authorization") ?? "")?.[1];
  if (token) {
    const hash = await sha256(token);
    authCache.delete(hash);
    await c.env.DB.prepare(`DELETE FROM app_tokens WHERE hash = ?`).bind(hash).run();
  }
  return c.json({ ok: true });
});

// ── Included AI ──────────────────────────────────────────────────────────────
const MODELS = new Set(["claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"]);
const MAX_BODY = 12 * 1024 * 1024;

/** Errors in the Anthropic error shape, so the app's SDK reads them like any API error. */
const apiError = (status: number, type: string, message: string) =>
  new Response(JSON.stringify({ type: "error", error: { type, message } }), {
    status,
    headers: { "content-type": "application/json" },
  });

desktop.post("/ai/v1/messages", async (c) => {
  if (!c.env.ANTHROPIC_API_KEY) return apiError(503, "api_error", "ai_not_configured");
  const user = await appUser(c.env.DB, c.req.header("authorization"));
  if (!user) return apiError(401, "authentication_error", "signed_out");
  if (!user.plan) return apiError(403, "permission_error", "no_plan");
  if (Number(c.req.header("content-length") ?? 0) > MAX_BODY) return apiError(413, "request_too_large", "too_large");

  const raw = await c.req.text();
  if (raw.length > MAX_BODY) return apiError(413, "request_too_large", "too_large");
  let body: { model?: string; max_tokens?: number };
  try {
    body = JSON.parse(raw);
  } catch {
    return apiError(400, "invalid_request_error", "bad_json");
  }
  if (!body.model || !MODELS.has(body.model)) return apiError(400, "invalid_request_error", "model_not_allowed");
  if (!body.max_tokens || body.max_tokens > 64000) return apiError(400, "invalid_request_error", "max_tokens_too_high");

  // Count the request and read today's use in one statement.
  const day = today();
  const used = await c.env.DB.prepare(
    `INSERT INTO ai_usage (user_id, day, requests) VALUES (?, ?, 1)
     ON CONFLICT (user_id, day) DO UPDATE SET requests = requests + 1
     RETURNING input_tokens, output_tokens`,
  )
    .bind(user.userId, day)
    .first<{ input_tokens: number; output_tokens: number }>();
  if (
    used &&
    (used.input_tokens >= Number(c.env.AI_DAILY_INPUT_TOKENS) || used.output_tokens >= Number(c.env.AI_DAILY_OUTPUT_TOKENS))
  )
    return apiError(403, "permission_error", "daily_limit");

  const headers = new Headers({ "content-type": "application/json", "x-api-key": c.env.ANTHROPIC_API_KEY });
  for (const h of ["anthropic-version", "anthropic-beta"]) {
    const v = c.req.header(h);
    if (v) headers.set(h, v);
  }
  const query = new URL(c.req.url).search;
  const upstream = await fetch(`https://api.anthropic.com/v1/messages${query}`, { method: "POST", headers, body: raw });

  const out = new Headers();
  for (const h of ["content-type", "request-id", "retry-after", "anthropic-ratelimit-requests-remaining"]) {
    const v = upstream.headers.get(h);
    if (v) out.set(h, v);
  }
  // Our key was refused: that's ours to fix, not the person's sign-in.
  if (upstream.status === 401 || upstream.status === 403) {
    console.error("anthropic refused the key", upstream.status, await upstream.text());
    return apiError(503, "api_error", "ai_unavailable");
  }
  if (!upstream.body || !upstream.ok) return new Response(upstream.body, { status: upstream.status, headers: out });

  // Pass the stream straight through; a copy is read in the background for the token counts.
  const [toClient, toMeter] = upstream.body.tee();
  c.executionCtx.waitUntil(meter(c.env.DB, user.userId, day, toMeter));
  return new Response(toClient, { status: upstream.status, headers: out });
});

/**
 * Reads the usage blocks (message_start, message_delta, or a plain JSON reply) and adds them to
 * today's row. Input is counted at its billed weight: cache writes 1.25x, cache reads 0.1x.
 */
export async function meter(db: D1Database, userId: string, day: string, stream: ReadableStream<Uint8Array>) {
  const dec = new TextDecoder();
  let carry = "";
  let input = 0;
  let output = 0;
  const take = (u: Record<string, number> | undefined) => {
    if (!u) return;
    const i = (u.input_tokens ?? 0) + 1.25 * (u.cache_creation_input_tokens ?? 0) + 0.1 * (u.cache_read_input_tokens ?? 0);
    input = Math.max(input, Math.round(i));
    output = Math.max(output, u.output_tokens ?? 0);
  };
  const reader = stream.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    const lines = (carry + dec.decode(value, { stream: true })).split("\n");
    carry = lines.pop() ?? "";
    for (const line of lines) {
      if (!line.includes('"usage"')) continue;
      try {
        const ev = JSON.parse(line.replace(/^data:\s*/, ""));
        take(ev.usage ?? ev.message?.usage);
      } catch {
        // Not a JSON line.
      }
    }
  }
  if (carry.includes('"usage"')) {
    try {
      const ev = JSON.parse(carry.replace(/^data:\s*/, ""));
      take(ev.usage ?? ev.message?.usage);
    } catch {
      // Ignore.
    }
  }
  if (input || output)
    await db
      .prepare(`UPDATE ai_usage SET input_tokens = input_tokens + ?, output_tokens = output_tokens + ? WHERE user_id = ? AND day = ?`)
      .bind(input, output, userId, day)
      .run();
}

export default desktop;
