// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Copy buttons on /desktop/ and /mcp/.

export function init() {
  for (let e of document.querySelectorAll(`[data-copy]`))
    e.addEventListener(`click`, async () => {
      (await navigator.clipboard.writeText(e.dataset.copy),
        (e.textContent = `Copied`),
        window.setTimeout(() => (e.textContent = `Copy`), 2e3));
    });
}
