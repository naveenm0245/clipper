// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Skills grid: “Show all” button.

export function init() {
  var e = document.querySelector(`[data-sk-show-more]`);
  e?.addEventListener(`click`, () => {
    (document.querySelector(`.sk`)?.classList.add(`sk-all`),
      e.setAttribute(`aria-expanded`, `true`),
      e.parentElement?.remove());
  });
}
