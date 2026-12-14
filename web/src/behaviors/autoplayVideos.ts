// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Plays [data-autoplay] videos only while they are on screen.

export function init() {
  var e = new IntersectionObserver((e) => {
    for (let t of e) {
      let e = t.target;
      t.isIntersecting ? e.play().catch(() => {}) : e.pause();
    }
  });
  for (let t of document.querySelectorAll(`video[data-autoplay]`)) e.observe(t);
}
