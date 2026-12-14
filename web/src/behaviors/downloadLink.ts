// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Download links: owners go to /download/, everyone else to pricing.
import { API } from "@/lib/config";

export function init() {
  (function () {
    const api = API;

    const owner = fetch(`${api}/me`, { credentials: "include", cache: "no-store" })
      .then(async (response) => (response.ok ? ((me) => Boolean(me.lifetime || me.plan))(await response.json()) : false))
      .catch(() => false);
    document.addEventListener("click", async (event) => {
      const link = event.target instanceof Element ? event.target.closest("[data-dl-link]") : null;
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      if (await owner) location.href = "/download/";
      else if (location.pathname === "/") location.hash = "pricing";
      else location.href = "/#pricing";
    });
  })();
}
