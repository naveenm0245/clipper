// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Before/after player: tabs, auto-advance, sound toggles, progress bars.
import { MEDIA_BASE } from "@/lib/media";

export function init() {
  for (let e of document.querySelectorAll(`[data-ba]`)) {
    let t = JSON.parse(e.dataset.pairs ?? `[]`),
      n = [...e.querySelectorAll(`[data-tab]`)],
      r = e.querySelector(`video[data-side="before"]`),
      i = e.querySelector(`video[data-side="after"]`),
      a = { before: r, after: i },
      o = { before: e.querySelector(`[data-bar="before"]`), after: e.querySelector(`[data-bar="after"]`) },
      s = [...e.querySelectorAll(`[data-sound]`)],
      c = e.querySelector(`[data-meta="before"]`),
      l = e.querySelector(`[data-meta="after"]`),
      u = e.querySelector(`[data-desc]`),
      d = matchMedia(`(prefers-reduced-motion: reduce)`).matches,
      f = !1,
      p = null,
      m = 8e3,
      h = e.querySelector(`.ba-stage`),
      g = !d,
      _ = !1,
      v = 0,
      y = performance.now(),
      b = () => {
        g = !1;
        for (let e of n) e.style.removeProperty(`--p`);
      },
      x = () => {
        if (!(!f || (d && !p))) for (let e of [r, i]) e.play().catch(() => {});
      },
      S = () => {
        for (let e of [r, i]) e.pause();
      },
      C = (e) => {
        p = e;
        for (let t of s) {
          let n = t.dataset.sound === e;
          t.setAttribute(`aria-pressed`, String(n));
          let r = t.dataset.sound === `before` ? `the raw clip` : `the edit`;
          t.setAttribute(`aria-label`, n ? `Mute ${r}` : `Play ${r} with sound`);
        }
        ((r.muted = e !== `before`), (i.muted = e !== `after`), x());
      },
      w = (e, a = !0) => {
        let s = t[e];
        ((v = 0), a && (h.classList.remove(`swap`), h.offsetWidth, h.classList.add(`swap`), u.classList.add(`out`)));
        for (let e of n) e.style.removeProperty(`--p`);
        for (let t of n) {
          let n = Number(t.dataset.tab) === e;
          (t.classList.toggle(`on`, n), t.setAttribute(`aria-selected`, String(n)));
        }
        ((r.poster = `${MEDIA_BASE}/compare/before-${s.before}.jpg?v=${s.v}`),
          (r.src = `${MEDIA_BASE}/compare/before-${s.before}.mp4?v=${s.v}`),
          (i.poster = `${MEDIA_BASE}/compare/after-${s.id}.jpg?v=${s.v}`),
          (i.src = `${MEDIA_BASE}/compare/after-${s.id}.mp4?v=${s.v}`),
          i.setAttribute(`aria-label`, `The ${s.name} edit`),
          (c.textContent = s.beforeText),
          (l.textContent = `${s.name} edit · ${s.afterLen}`),
          (u.innerHTML = `<b>${s.name}.</b> ${s.text}`),
          requestAnimationFrame(() => u.classList.remove(`out`)));
        for (let e of Object.values(o)) e.style.width = `0`;
        C(p);
      };
    for (let e of n)
      e.addEventListener(`click`, () => {
        (b(), w(Number(e.dataset.tab)));
      });
    (e.addEventListener(`pointerenter`, () => (_ = !0)),
      e.addEventListener(`pointerleave`, () => (_ = !1)),
      e.addEventListener(`focusin`, () => (_ = !0)),
      e.addEventListener(`focusout`, () => (_ = !1)),
      e.querySelector(`.ba-tabs`)?.addEventListener(`keydown`, (e) => {
        let t = e.key;
        if (t !== `ArrowRight` && t !== `ArrowLeft`) return;
        let r = (n.findIndex((e) => e.classList.contains(`on`)) + (t === `ArrowRight` ? 1 : -1) + n.length) % n.length;
        (b(), w(r), n[r].focus());
      }));
    for (let e of s)
      e.addEventListener(`click`, () => {
        let t = e.dataset.sound;
        C(p === t ? null : t);
      });
    new IntersectionObserver(
      ([e]) => {
        ((f = e.isIntersecting), f ? x() : S());
      },
      { threshold: 0.3 },
    ).observe(e);
    let T = (e) => {
      let t = Math.min(e - y, 100);
      y = e;
      let r = window.__motionPaused;
      if (g && f && !_ && !p && !r) {
        v += t;
        let e = n.findIndex((e) => e.classList.contains(`on`));
        (n[e]?.style.setProperty(`--p`, `${Math.min(v / m, 1) * 100}%`), v >= m && w((e + 1) % n.length));
      }
      for (let e of [`before`, `after`]) {
        let t = a[e];
        t.duration && (o[e].style.width = `${(t.currentTime / t.duration) * 100}%`);
      }
      requestAnimationFrame(T);
    };
    requestAnimationFrame(T);
  }
}
