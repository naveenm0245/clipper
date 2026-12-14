// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Fills prices, slots, deal bar and countdowns from GET /pricing.
import { MEDIA_BASE } from "@/lib/media";

import { formatLeft } from "./countdown";

export function init() {
  var e = document.querySelector(`[data-pricing]`)?.dataset.api,
    t = (e) => document.querySelector(e),
    n = (e, n) => {
      let r = t(e);
      r && (r.textContent = n);
    };
  function r(e) {
    let t = Date.now();
    if (e - t <= 0) return `Ended`;
    // Counts down to the real launch end (endsAt from the API).
    return `Ends in ${formatLeft(e - t)}`;
  }
  var i = 1 / 0,
    a = () => {
      (n(`[data-ends]`, r(i)), n(`[data-plan-ends]`, r(i)));
    };
  (a(), setInterval(a, 1e3));
  function o(e) {
    let r = Date.parse(e.endsAt),
      o = e.tiers.findIndex((e) => e.current),
      s = e.tiers[o],
      c = e.tiers[o + 1],
      l = e.launch && o > 0 && e.tiers[o - 1]?.soldOut ? e.tiers[o - 1] : null,
      u = t(`[data-plan-was]`);
    u &&
      ((u.hidden = !l), l && (u.innerHTML = `<s>$${l.usd}</s> sold out to the first ${e.sold - (s?.sold ?? 0)} buyers`));
    let d = e.region?.discounted ? (e.region?.name ?? null) : null,
      f = d ? d.replace(/^the /, ``) : null,
      p = /^[A-Z]{2}$/.test(e.region?.country ?? ``) ? (e.region?.country ?? ``).toLowerCase() : ``,
      m = d && p ? `<img class="k-flag" src="${MEDIA_BASE}/flags/${p}.svg" alt="${d} flag" width="20" height="15" />` : ``;
    for (let t of document.querySelectorAll(`[data-region]`))
      ((t.hidden = !d),
        d &&
          (t.innerHTML = `${m}<span>You're in ${d}, so you get Lifetime for ${e.current.usdLabel} instead of ${e.full.usdLabel}.</span>`));
    let h = t(`.k-deal .k-deal-dot`);
    h && (h.hidden = !!m);
    let g = t(`[data-menu-price]`);
    (g &&
      (g.innerHTML = d
        ? `${m}${f} price ${e.current.usdLabel} · Mac and Windows`
        : `${e.current.usdLabel} once · Mac and Windows`),
      n(
        `[data-final-text]`,
        d
          ? `Because you're in ${d}, Lifetime is ${e.current.usdLabel} once instead of ${e.full.usdLabel}. Download right after you buy.`
          : `Lifetime is ${e.current.usdLabel} once. Download right after you buy.`,
      ),
      n(`[data-price]`, String(e.current.usd)));
    for (let t of document.querySelectorAll(`[data-buy-now]`)) t.textContent = `Buy now · ${e.current.usdLabel}`;
    let _ = t(`[data-claim]`);
    (_ && (_.textContent = `Claim Lifetime for ${e.current.usdLabel}`),
      n(`[data-plan-price]`, String(e.current.usd)),
      n(`[data-plan-claim]`, `Claim Lifetime for ${e.current.usdLabel}`));
    let v = e.plans?.monthly.usd ?? 29;
    (n(`[data-plan-math]`, e.launch ? `Launch price. It goes up as spots sell.` : `One payment. Every update, for good.`),
      n(`[data-plan-save]`, `Save $${(v * 12 - e.current.usd).toLocaleString(`en-US`)} in year one`),
      n(
        `.k-plan.best .k-plan-sub`,
        e.current.usd <= v
          ? `Same as one month. Yours forever.`
          : `Less than ${Math.ceil(e.current.usd / v)} months of Monthly. Yours forever.`,
      ));
    let y = t(`[data-plan-full]`);
    y && (y.hidden = !e.launch);
    for (let [n, r] of Object.entries(e.plans ?? {})) {
      let e = t(`[data-plan-buy="${n}"]`);
      e &&
        !r.available &&
        (e.removeAttribute(`href`), e.setAttribute(`aria-disabled`, `true`), (e.textContent = `Opening soon`));
    }
    for (let t of document.querySelectorAll(
      `[data-full], [data-launch-tag], [data-spots], [data-deal-bar], [data-plan-spots], [data-launch-only]`,
    ))
      t.hidden = !e.launch;
    let b = t(`[data-launch-tag]`);
    if ((b && (b.innerHTML = d ? `${m}${f} price` : `Launch deal`), !e.launch)) {
      let n = e.plans?.monthly.usd ?? 29,
        r = `$${(n * 12).toLocaleString(`en-US`)}`,
        i = t(`[data-deal-bar]`);
      i && (i.hidden = !1);
      let a = t(`[data-deal-text]`);
      (a &&
        (a.innerHTML = d
          ? `${m}${f} price: Lifetime for <b>${e.current.usdLabel}</b> <s>${e.full.usdLabel}</s><span class="k-deal-more">, pay once</span>`
          : `Lifetime deal: pay <b>${e.current.usdLabel}</b> once<span class="k-deal-more">, not $${n} every month</span>`),
        b && ((b.hidden = !1), d || (b.textContent = `Lifetime deal`)));
      let o = t(`[data-full]`);
      if ((o && (o.hidden = !d), !d))
        for (let t of document.querySelectorAll(`[data-region]`))
          ((t.hidden = !!t.closest(`.k-plan`)),
            (t.innerHTML = `<span>Monthly costs ${r} a year. Lifetime is ${e.current.usdLabel} once, with every update.</span>`));
    }
    if (e.launch && s && s.spots !== null) {
      let r = s.spots,
        i = s.left ?? 0,
        a = s.sold ?? r - i,
        o = r > 0 ? Math.round((a / r) * 100) : 0,
        l = `slot${i === 1 ? `` : `s`}`,
        u = `${a} of ${r} taken · ${i === 1 ? `Final slot left` : `${i} ${l} left`}`;
      (n(`[data-left]`, u), n(`[data-plan-spots-left]`, u), n(`[data-plan-left]`, `Best deal · ${i} ${l} left`));
      let f = t(`.k-spots-bar [data-bar]`);
      f && (f.style.width = `${o}%`);
      let p = t(`[data-plan-spots-bar]`);
      p && (p.style.width = `${o}%`);
      let h = t(`[data-deal-text]`);
      (h &&
        (h.innerHTML = d
          ? `${m}${d} price: Lifetime for <b>$${s.usd}</b> <s>${e.full.usdLabel}</s>, ${i} ${l} left<span class="k-deal-more"> (${a}/${r} claimed)</span>`
          : `<span class="k-deal-more">Launch deal: </span>Lifetime for <b>$${s.usd}</b>, ${i} ${l} left (${a}/${r} claimed)<span class="k-deal-more"> at this price</span>`),
        n(
          `[data-next]`,
          s.batch && s.batch.n < s.batch.of
            ? `When these fill, a few more open at $${s.usd}. Then $${c?.usd ?? 39}.`
            : c
              ? `Then $${c.usd}${c.spots ? ` for the next ${c.spots} buyers` : ` for everyone`}.`
              : ``,
        ),
        n(`[data-plan-next]`, t(`[data-next]`)?.textContent ?? ``));
    }
    ((i = r), a());
    for (let [t, n] of e.tiers.entries()) {
      let r = document.querySelector(`[data-tier="${t}"]`);
      if (!r) continue;
      (r.classList.toggle(`on`, n.current),
        r.classList.toggle(`gone`, n.soldOut || (!e.launch && t < e.tiers.length - 1)));
      let i = r.querySelector(`b`);
      i && (i.textContent = `$${n.usd}`);
      let a = r.querySelector(`span`);
      a && (a.textContent = n.spots === null ? `Everyone after` : `${t === 0 ? `First` : `Next`} ${n.spots} buyers`);
      let o = r.querySelector(`em`);
      o && (o.textContent = n.soldOut ? `Sold out` : n.left === null ? `Full price` : `${n.left} left`);
    }
  }
  e &&
    fetch(`${e}/pricing`, { cache: `no-store` })
      .then((e) => (e.ok ? e.json() : null))
      .then((e) => e && o(e))
      .catch(() => {});
}
