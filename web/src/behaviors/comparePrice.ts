// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Copies the live price from the pricing card into the comparison table.

export function init() {
  var e = document.querySelector(`.k-price`),
    t = () => {
      let t = e?.querySelector(`[data-price]`)?.textContent?.trim(),
        n = e?.querySelector(`[data-full]`);
      if (t) {
        for (let e of document.querySelectorAll(`[data-cmp-price]`)) e.textContent = `$` + t;
        for (let e of document.querySelectorAll(`[data-cmp-full]`)) e.hidden = !!n?.hidden;
        for (let e of document.querySelectorAll(`[data-cmp-claim]`)) e.textContent = `Get it for $` + t;
      }
    };
  e &&
    (t(),
    new MutationObserver(t).observe(e, {
      subtree: !0,
      childList: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: [`hidden`],
    }));
}
