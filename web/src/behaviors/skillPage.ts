// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Style pages: copy the prompt, autoplay in view, hero and before/after sound toggles.

export function init() {
  var e = document.querySelector(`.lc-cmd`);
  e?.addEventListener(`click`, async () => {
    let t = e.querySelector(`[data-copy-label]`);
    try {
      (await navigator.clipboard.writeText(e.dataset.copy ?? ``), t && (t.textContent = `Copied`));
    } catch {
      t && (t.textContent = `Select`);
    }
    setTimeout(() => t && (t.textContent = `Copy`), 1800);
  });
  var t = new IntersectionObserver((e) => {
    for (let t of e) {
      let e = t.target;
      t.isIntersecting ? e.play().catch(() => {}) : e.pause();
    }
  });
  for (let e of document.querySelectorAll(`video[data-autoplay]`)) t.observe(e);
  var n = document.querySelector(`[data-hero-video]`),
    r = document.querySelector(`[data-hero-sound]`),
    i = document.querySelector(`[data-hero-sound-label]`);
  r?.addEventListener(`click`, () => {
    if (!n) return;
    let e = r.getAttribute(`aria-pressed`) !== `true`;
    for (let e of document.querySelectorAll(`video`)) e !== n && (e.muted = !0);
    for (let e of document.querySelectorAll(`[data-ba-tap]`)) e.setAttribute(`aria-pressed`, `false`);
    (r.setAttribute(`aria-pressed`, String(e)),
      (n.muted = !e),
      i && (i.textContent = e ? `Sound on` : `Tap for sound`),
      e && ((n.currentTime = 0), n.play().catch(() => {})));
  });
  var a = [...document.querySelectorAll(`[data-ba-tap]`)];
  for (let e of a)
    e.addEventListener(`click`, () => {
      let t = e.getAttribute(`aria-pressed`) !== `true`;
      for (let e of a) {
        e.setAttribute(`aria-pressed`, `false`);
        let t = e.querySelector(`video`);
        t && (t.muted = !0);
      }
      let o = e.querySelector(`video`);
      o &&
        (n && r && ((n.muted = !0), r.setAttribute(`aria-pressed`, `false`), i && (i.textContent = `Tap for sound`)),
        e.setAttribute(`aria-pressed`, String(t)),
        (o.muted = !t),
        t && ((o.currentTime = 0), o.play().catch(() => {})));
    });
}
