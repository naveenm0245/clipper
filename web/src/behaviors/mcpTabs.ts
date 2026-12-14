// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Install section: Mac/Windows tabs and copy buttons.

export function init() {
  var e = document.querySelector(`[data-mcp]`);
  if (e) {
    let t = e.querySelectorAll(`.mc-tab`),
      n = (n) => {
        for (let e of t) e.setAttribute(`aria-selected`, String(e.dataset.os === n));
        for (let t of e.querySelectorAll(`[data-os-only]`)) t.hidden = t.dataset.osOnly !== n;
      };
    for (let e of t) e.addEventListener(`click`, () => n(e.dataset.os ?? `mac`));
    /Windows/i.test(navigator.userAgent) && n(`win`);
    for (let t of e.querySelectorAll(`.mc-copy`))
      t.addEventListener(`click`, async () => {
        let e = t.dataset.copy ?? ``;
        try {
          (await navigator.clipboard.writeText(e), (t.textContent = `Copied`));
        } catch {
          let e = t.previousElementSibling;
          (e && getSelection()?.selectAllChildren(e), (t.textContent = `Select`));
        }
        setTimeout(() => (t.textContent = `Copy`), 1800);
      });
  }
}
