// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Style pages: tap a wall card to hear it (one at a time).

export function init() {
  var e = [...document.querySelectorAll(`[data-wall-card]`)];
  for (let t of e)
    t.addEventListener(`click`, () => {
      let n = t.getAttribute(`aria-pressed`) !== `true`;
      for (let t of e) {
        t.setAttribute(`aria-pressed`, `false`);
        let e = t.querySelector(`.wl-after`);
        e && (e.muted = !0);
      }
      let r = t.querySelector(`.wl-after`);
      r &&
        (t.setAttribute(`aria-pressed`, String(n)), (r.muted = !n), n && ((r.currentTime = 0), r.play().catch(() => {})));
    });
}
