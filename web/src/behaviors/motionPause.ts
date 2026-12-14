// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Honors prefers-reduced-motion: pauses every video and blocks autoplay.

export function init() {
  var e = window,
    t = HTMLMediaElement.prototype.play;
  ((HTMLMediaElement.prototype.play = function () {
    return e.__motionPaused && !navigator.userActivation?.isActive ? Promise.resolve() : t.call(this);
  }),
    matchMedia(`(prefers-reduced-motion: reduce)`).matches &&
      ((t) => {
        e.__motionPaused = t;
        for (let e of document.querySelectorAll(`video`)) e.pause();
      })(!0));
}
