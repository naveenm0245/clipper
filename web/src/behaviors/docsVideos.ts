// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Docs: before/after videos play in view, tap to toggle sound.

export function init() {
  var e = new IntersectionObserver(
    (e) => {
      for (let t of e) {
        let e = t.target;
        t.isIntersecting ? e.play().catch(() => {}) : e.pause();
      }
    },
    { threshold: 0.35 },
  );
  for (let t of document.querySelectorAll(`video[data-dba]`))
    (e.observe(t),
      t.addEventListener(`click`, () => {
        ((t.muted = !t.muted), t.paused && t.play().catch(() => {}));
      }));
}
