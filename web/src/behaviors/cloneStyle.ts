// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Clone-a-creator scroll story (pinned stage driven by scroll position).

export function init() {
  var e = document.querySelector(`[data-cs]`);
  if (e) {
    let t = e.querySelector(`[data-cs-stage]`),
      n = e.querySelector(`[data-cs-track]`),
      r = [...e.querySelectorAll(`[data-cs-node]`)],
      i = [...e.querySelectorAll(`[data-cs-step]`)],
      a = [...e.querySelectorAll(`[data-cs-chip]`)],
      o = [...e.querySelectorAll(`[data-cs-row]`)],
      s = [...e.querySelectorAll(`[data-cs-pin]`)],
      c = [...e.querySelectorAll(`[data-cs-wire]`)],
      l = e.querySelector(`[data-cs-wire-in]`),
      u = e.querySelector(`[data-cs-scan]`),
      d = [...e.querySelectorAll(`[data-cs-dev]`)],
      f = e.querySelector(`[data-cs-result]`),
      p = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)),
      m = (e, t, n) => p((e - t) / (n - t)),
      h = (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
      g = (e, t) => {
        let n = d[e],
          r = n.querySelector(`[data-cs-pct]`);
        r.textContent = `${Math.round(p(t / 0.55) * 100)}%`;
        let i = h(m(t, 0.55, 1));
        (n.style.setProperty(`--r`, i.toFixed(3)),
          n.classList.toggle(`wiping`, i > 0 && i < 1),
          n.classList.toggle(`ready`, i >= 1));
      },
      _ = (e) => t.clientWidth / 2 - (e.offsetLeft + e.offsetWidth / 2),
      v = !1,
      y = () => {
        let t = e.getBoundingClientRect(),
          d = e.offsetHeight - window.innerHeight,
          y = p(-t.top / d),
          b = p((window.innerHeight - t.top) / window.innerHeight);
        e.classList.toggle(`in`, b > 0.35);
        let x = Math.min(0, _(r[0])),
          S = _(r[1]),
          C = _(r[2]),
          w = h(m(y, 0.28, 0.4)),
          T = h(m(y, 0.66, 0.78)),
          E = x + (S - x) * w + (C - S) * T;
        n.style.transform = `translate3d(${E}px, 0, 0)`;
        let D = y < 0.34 ? 0 : y < 0.72 ? 1 : 2;
        for (let [e, t] of r.entries()) t.classList.toggle(`on`, e === D);
        let O = y < 0.3 ? 0 : y < 0.68 ? 1 : 2;
        for (let [e, t] of i.entries()) (t.classList.toggle(`on`, e === O), t.classList.toggle(`done`, e < O));
        (e.style.setProperty(`--line`, (O / 2).toFixed(3)), (l.style.strokeDashoffset = `${1 - h(m(b, 0.5, 1))}`));
        let k = m(y, 0.04, 0.26);
        (u.style.setProperty(`--s`, k.toFixed(3)), u.classList.toggle(`on`, k > 0 && k < 1));
        for (let [e, t] of s.entries()) t.classList.toggle(`on`, k > (e + 0.6) / (s.length + 0.6) && y < 0.36);
        (c[0].style.setProperty(`--w`, m(y, 0.24, 0.34).toFixed(3)),
          c[1].style.setProperty(`--w`, m(y, 0.62, 0.72).toFixed(3)),
          g(0, m(y, 0.3, 0.44)));
        let A = Math.floor(m(y, 0.44, 0.64) * o.length + 0.001);
        for (let [e, t] of o.entries()) t.classList.toggle(`done`, e < A);
        for (let [e, t] of a.entries()) t.classList.toggle(`on`, e < A);
        e.classList.toggle(`cuts-on`, A >= 1);
        let j = m(y, 0.7, 0.88);
        (g(1, j), e.classList.toggle(`made`, j >= 1));
        let M = j >= 1 && t.bottom > 0 && t.top < window.innerHeight;
        M !== v && ((v = M), v ? f.play().catch(() => {}) : f.pause());
      },
      b = !1,
      x = () => {
        b ||
          ((b = !0),
          requestAnimationFrame(() => {
            ((b = !1), y());
          }));
      };
    (window.addEventListener(`scroll`, x, { passive: !0 }), window.addEventListener(`resize`, x), y());
  }
}
