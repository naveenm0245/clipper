import api from "../../api/src/index";

type Env = { ASSETS: Fetcher; ACCESS_KEY: string } & Parameters<typeof api.fetch>[1];

const COOKIE = "reelgen_preview";
const hidden = { "x-robots-tag": "noindex, nofollow, noarchive", "referrer-policy": "same-origin" };

// Hash of the key, kept per isolate: the cookie holds this, never the key itself.
let known: { key: string; hash: string } | null = null;
async function keyHash(key: string) {
  if (known?.key !== key) {
    const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
    known = { key, hash: [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("") };
  }
  return known.hash;
}

export default {
  async fetch(req: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(req.url);
    // No key set up means nobody gets in.
    if (!env.ACCESS_KEY) return new Response("Not found", { status: 404, headers: hidden });
    const hash = await keyHash(env.ACCESS_KEY);

    // The shared link carries ?k=…: swap it for a cookie and drop it from the address bar.
    if (url.searchParams.get("k") === env.ACCESS_KEY) {
      url.searchParams.delete("k");
      return new Response(null, {
        status: 302,
        headers: {
          ...hidden,
          location: url.pathname + url.search,
          "cache-control": "no-store",
          "set-cookie": `${COOKIE}=${hash}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`,
        },
      });
    }
    const cookies = (req.headers.get("cookie") ?? "").split(/;\s*/);
    if (!cookies.includes(`${COOKIE}=${hash}`)) return new Response("Not found", { status: 404, headers: hidden });

    let res: Response;
    if (url.pathname.startsWith("/api/")) {
      url.pathname = url.pathname.slice(4);
      res = await api.fetch(new Request(url, req), env, ctx);
    } else if (url.pathname.startsWith("/media/")) {
      res = await api.fetch(req, env, ctx);
    } else {
      res = await env.ASSETS.fetch(req);
    }
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(hidden)) out.headers.set(k, v);
    return out;
  },
};
