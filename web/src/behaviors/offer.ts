// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Offer dialog shown to logged-out visitors.
import { MEDIA_BASE } from "@/lib/media";

import { formatLeft } from "./countdown";

export function init() {
  var e = document.querySelector(`[data-offer]`),
    t = e.dataset.api,
    n = (t) => e.querySelector(t),
    r = () => e.close();
  function i(t) {
    let r = t.tiers,
      i = r.findIndex((e) => e.current),
      a = r[i],
      o = r[i + 1],
      s = t.launch && i > 0 && r[i - 1]?.soldOut ? r[i - 1] : null,
      c = n(`[data-offer-was]`);
    ((c.hidden = !s),
      s &&
        (c.innerHTML = `<s>$${s.usd}</s> sold out to the first ${r.slice(0, i).reduce((e, t) => e + (t.spots ?? 0), 0)} buyers`));
    let l = t.region?.discounted ? (t.region?.name ?? null) : null,
      u = l ? l.replace(/^the /, ``) : null,
      d = /^[A-Z]{2}$/.test(t.region?.country ?? ``) ? (t.region?.country ?? ``).toLowerCase() : ``,
      f = l && d ? `<img class="k-flag" src="${MEDIA_BASE}/flags/${d}.svg" alt="${l} flag" width="20" height="15" />` : ``;
    n(`[data-offer-tag]`).innerHTML = l ? `${f}${u} price` : `Launch deal`;
    let p = e.querySelector(`.k-offer-tag .k-deal-dot`);
    p && (p.hidden = !!f);
    let m = n(`[data-offer-region]`);
    if (
      ((m.hidden = !l),
      l &&
        (m.innerHTML = `${f}<span>You're in ${l}, so you get Lifetime for ${t.current.usdLabel} instead of ${t.full.usdLabel}.</span>`),
      !t.launch)
    ) {
      let e = t.plans?.monthly.usd ?? 29;
      ((m.hidden = !1),
        l ||
          ((n(`[data-offer-tag]`).textContent = `Lifetime deal`),
          (m.innerHTML = `<span>Monthly costs $${(e * 12).toLocaleString(`en-US`)} a year. Lifetime is ${t.current.usdLabel} once, with every update.</span>`)),
        (n(`[data-offer-full]`).textContent = t.full.usdLabel),
        (n(`[data-offer-full]`).hidden = !l),
        (n(`[data-offer-was]`).hidden = !0),
        (n(`.k-offer-spots`).hidden = !0),
        (n(`[data-offer-ends]`).hidden = !0),
        (n(`[data-offer-price]`).textContent = t.current.usdLabel),
        (n(`[data-offer-claim]`).textContent = `Claim Lifetime for ${t.current.usdLabel}`));
      return;
    }
    ((n(`[data-offer-price]`).textContent = t.current.usdLabel),
      (n(`[data-offer-full]`).textContent = t.full.usdLabel),
      (n(`[data-offer-claim]`).textContent = `Claim Lifetime for ${t.current.usdLabel}`));
    let h = Date.parse(t.endsAt),
      g = ``;
    if (a?.spots && a.left !== null) {
      let e = a.left,
        r = a.sold ?? a.spots - e,
        i = `${e} ${e === 1 ? `slot` : `slots`}`;
      ((n(`[data-offer-left]`).textContent = e === 1 ? `Final slot left` : `${i} left`),
        (n(`[data-offer-at]`).textContent = t.current.usdLabel),
        (n(`[data-offer-of]`).textContent = `${r} of ${a.spots} taken`),
        (g = ` · ${i} at ${t.current.usdLabel}`),
        (n(`[data-offer-bar]`).style.width = `${Math.round((r / a.spots) * 100)}%`));
      let s = a.batch && a.batch.n < a.batch.of;
      n(`[data-offer-next]`).textContent = s ? `More open soon` : o ? `Then $${o.usd}` : ``;
    } else n(`.k-offer-spots`).hidden = !0;
    let _ = () => {
      // Counts down to the real launch end (endsAt from the API).
      let a = formatLeft(h - Date.now());
      n(`[data-offer-ends]`).textContent = `Offer ends in ${a}${g}`;
    };
    (_(), window.setInterval(_, 1e3));
  }
  var a = !1;
  function o() {
    a ||
      document.querySelector(`[data-login-dialog]`)?.open ||
      document.documentElement.dataset.paying ||
      ((a = !0), e.showModal());
  }
  async function s() {
    if (new URLSearchParams(location.search).has(`login`)) return;
    let [e, n] = await Promise.all([
      fetch(`${t}/pricing`, { cache: `no-store` })
        .then((e) => (e.ok ? e.json() : null))
        .catch(() => null),
      fetch(`${t}/me`, { credentials: `include`, cache: `no-store` })
        .then(async (e) => (e.ok ? !!(await e.json()).lifetime : !1))
        .catch(() => !1),
    ]);
    if (!e || n || (e.launch && Date.parse(e.endsAt) <= Date.now())) return;
    i(e);
    let r = window.setTimeout(o, Math.max(0, 3e3 - performance.now()));
    document.addEventListener(`mouseout`, (e) => {
      e.relatedTarget === null && e.clientY <= 0 && (window.clearTimeout(r), o());
    });
  }
  for (let t of e.querySelectorAll(`[data-offer-close]`)) t.addEventListener(`click`, r);
  (e.addEventListener(`click`, (t) => {
    t.target === e && r();
  }),
    e.addEventListener(`cancel`, (e) => {
      (e.preventDefault(), r());
    }),
    s());
}
