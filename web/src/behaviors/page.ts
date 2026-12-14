// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Way picker, lazy autoplay for videos in view, and the header menu.

export function init() {
  var e = [...document.querySelectorAll(`[data-way]`)];
  e.forEach((t) => t.addEventListener(`click`, () => e.forEach((e) => e.classList.toggle(`on`, e === t))));
  var t = [...document.querySelectorAll(`video[data-autoplay]`)];
  if (t.length && !matchMedia(`(prefers-reduced-motion: reduce)`).matches) {
    let e = new IntersectionObserver(
      (e) => {
        for (let t of e) {
          let e = t.target;
          t.isIntersecting ? e.play().catch(() => {}) : e.pause();
        }
      },
      { rootMargin: `0px 200px` },
    );
    for (let n of t) e.observe(n);
  }
  var n = document.querySelector(`[data-menu]`);
  if (n) {
    let e = n.querySelector(`[data-menu-toggle]`),
      t = (t) => {
        (n.classList.toggle(`open`, t), e?.setAttribute(`aria-expanded`, String(t)));
      };
    e?.addEventListener(`click`, () => t(!n.classList.contains(`open`)));
    for (let e of n.querySelectorAll(`a`)) e.addEventListener(`click`, () => t(!1));
    (document.addEventListener(`keydown`, (e) => {
      e.key === `Escape` && t(!1);
    }),
      document.addEventListener(`click`, (e) => {
        n.contains(e.target) || t(!1);
      }));
  }
}
