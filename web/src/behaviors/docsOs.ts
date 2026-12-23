// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Docs: Mac/Windows switch (remembered) and copy buttons.

export function init() {
  var e = document.documentElement,
    t = document.querySelectorAll(`[data-set-os]`),
    n = () => t.forEach((t) => t.setAttribute(`aria-pressed`, String(t.dataset.setOs === e.dataset.os)));
  n();
  for (let r of t)
    r.addEventListener(`click`, () => {
      e.dataset.os = r.dataset.setOs;
      try {
        localStorage.setItem(`reelgen-docs-os`, r.dataset.setOs ?? `mac`);
      } catch {}
      n();
    });
  for (let e of document.querySelectorAll(`.dc-copy`))
    e.addEventListener(`click`, async () => {
      try {
        (await navigator.clipboard.writeText(e.dataset.copy ?? ``), (e.textContent = `Copied`));
      } catch {
        let t = e.previousElementSibling;
        (t && getSelection()?.selectAllChildren(t), (e.textContent = `Select`));
      }
      setTimeout(() => (e.textContent = `Copy`), 1800);
    });
}
