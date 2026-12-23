import { Hono } from "hono";
import { cors } from "hono/cors";
import { deleteCookie, getCookie } from "hono/cookie";
import { getPricing } from "./pricing";
import desktop, { type DesktopBindings } from "./desktop";

type Bindings = DesktopBindings & {
  MEDIA: R2Bucket;
  WEB_ORIGINS: string;
  DISCOUNT_COUNTRIES: string;
};

const app = new Hono<{ Bindings: Bindings }>();

const country = (req: Request) => (req as Request & { cf?: { country?: string } }).cf?.country ?? req.headers.get("cf-ipcountry") ?? undefined;

app.use("*", async (c, next) => {
  const origins = c.env.WEB_ORIGINS.split(",").map((o) => o.trim());
  return cors({ origin: (o) => (origins.includes(o) ? o : null), credentials: true })(c, next);
});

app.get("/", (c) => c.text("reelgen-api"));

// Desktop app: device sign-in, /app/me, and the included AI (/ai/v1/messages).
app.route("/", desktop);

// ── Pricing ──────────────────────────────────────────────────────────────────
app.get("/pricing", async (c) => {
  const pricing = await getPricing(c.env.DB, country(c.req.raw), c.env.DISCOUNT_COUNTRIES);
  return c.json(pricing, 200, { "cache-control": "no-store" });
});

// ── Session ──────────────────────────────────────────────────────────────────
// The site treats 401 as "logged out". Sessions are rows in D1 keyed by the `oe_session` cookie.
app.get("/me", async (c) => {
  const sid = getCookie(c, "oe_session");
  if (!sid) return c.json({ error: "unauthorized" }, 401);
  const row = await c.env.DB.prepare(
    `SELECT u.id, u.email, u.name, u.picture, u.country,
            EXISTS(SELECT 1 FROM orders o WHERE o.user_id = u.id AND o.status = 'paid' AND o.plan = 'lifetime') AS lifetime,
            (SELECT o.plan FROM orders o WHERE o.user_id = u.id AND o.status = 'paid' AND o.plan != 'lifetime' ORDER BY o.created_at DESC LIMIT 1) AS sub
       FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.id = ? AND s.expires_at > unixepoch()`,
  )
    .bind(sid)
    .first<{ id: string; email: string; name: string | null; picture: string | null; country: string | null; lifetime: number; sub: string | null }>();
  if (!row) return c.json({ error: "unauthorized" }, 401);
  return c.json({
    user: { id: row.id, email: row.email, name: row.name, picture: row.picture },
    lifetime: !!row.lifetime,
    plan: row.sub ? { plan: row.sub } : null,
    country: row.country ?? country(c.req.raw) ?? null,
    razorpay: true,
    dodo: true,
  });
});

// ── Auth + checkout (to be wired to your providers) ─────────────────────────
// The site links to these; they answer 501 until Google OAuth and the payment providers
// (Razorpay for India, Dodo elsewhere) are configured.
const notConfigured = (what: string) => ({ error: `${what} is not configured yet` });
app.get("/auth/google/start", (c) => c.json(notConfigured("Google sign-in"), 501));
app.get("/account/buy", (c) => c.json(notConfigured("Checkout"), 501));
app.post("/checkout", (c) => c.json(notConfigured("Checkout"), 501));
app.post("/checkout/razorpay/verify", (c) => c.json(notConfigured("Razorpay"), 501));

app.post("/auth/logout", async (c) => {
  const sid = getCookie(c, "oe_session");
  if (sid) await c.env.DB.prepare(`DELETE FROM sessions WHERE id = ?`).bind(sid).run();
  deleteCookie(c, "oe_session", { path: "/" });
  return c.json({ ok: true });
});

// ── Desktop/MCP release manifest ────────────────────────────────────────────
// The download page reads { tag, published, files: [{ name, size, url }] }. Upload it to
// R2 as releases/latest.json when you ship a build; until then the page says "Coming soon".
app.get("/releases/latest", async (c) => {
  const obj = await c.env.MEDIA.get("releases/latest.json");
  if (!obj) return c.json({ error: "no release yet" }, 404);
  return new Response(obj.body, { headers: { "content-type": "application/json", "cache-control": "no-store" } });
});

// ── Media from R2 ────────────────────────────────────────────────────────────
// Streams objects with Range support (needed for <video> seeking on Safari).
app.on(["GET", "HEAD"], "/media/*", async (c) => {
  const key = decodeURIComponent(c.req.path.slice("/media/".length));
  if (!key || key.includes("..")) return c.notFound();

  const rangeHeader = c.req.header("range");
  const obj = await c.env.MEDIA.get(key, { range: rangeHeader ? c.req.raw.headers : undefined, onlyIf: c.req.raw.headers });
  if (!obj) return c.notFound();

  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set("etag", obj.httpEtag);
  headers.set("accept-ranges", "bytes");
  headers.set("cache-control", "public, max-age=86400, stale-while-revalidate=604800");
  headers.set("access-control-allow-origin", "*");

  if (!("body" in obj)) return new Response(null, { status: 304, headers });

  let status = 200;
  if (rangeHeader && obj.range && "offset" in obj.range) {
    const offset = obj.range.offset ?? 0;
    const length = obj.range.length ?? obj.size - offset;
    headers.set("content-range", `bytes ${offset}-${offset + length - 1}/${obj.size}`);
    headers.set("content-length", String(length));
    status = 206;
  } else {
    headers.set("content-length", String(obj.size));
  }
  return new Response(c.req.method === "HEAD" ? null : obj.body, { status, headers });
});

export default app;
