export default {
  fetch(req: Request, env: { ACCESS_KEY?: string }): Response {
    const url = new URL(req.url);
    const headers = { "x-robots-tag": "noindex", "referrer-policy": "no-referrer", "cache-control": "no-store" };
    if (!env.ACCESS_KEY || url.searchParams.get("k") !== env.ACCESS_KEY) return new Response("Not found", { status: 404, headers });
    url.hostname = url.hostname.replace("clipr-preview", "reelgen-preview");
    return new Response(null, { status: 302, headers: { ...headers, location: url.toString() } });
  },
};
