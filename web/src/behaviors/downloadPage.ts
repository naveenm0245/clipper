// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Download page: picks the right installer from the latest release, gates by ownership.

export async function init() {
  var e = document.querySelector(`[data-dl]`),
    t = [...e.querySelectorAll(`[data-os]`)],
    n = e.querySelector(`[data-meta]`),
    r = { "mac-arm64": `Download for Mac`, "mac-x64": `Download for Intel Mac`, windows: `Download for Windows` },
    i = (e, t) =>
      e.find((e) =>
        t === `windows`
          ? /windows.*\.exe$/i.test(e.name) || /setup.*\.exe$/i.test(e.name)
          : RegExp(`${t}\\.dmg$`, `i`).test(e.name),
      );
  async function a() {
    let t = await fetch(e.dataset.latest, { cache: `no-store` });
    if (!t.ok) throw Error(`none`);
    let n = await t.json();
    if (!n.files?.length) throw Error(`none`);
    return {
      tag_name: n.tag,
      name: null,
      published_at: n.published ?? ``,
      assets: n.files.map((e) => ({ name: e.name, size: e.size, browser_download_url: e.url })),
    };
  }
  for (let e of document.querySelectorAll(`[data-copy]`))
    e.addEventListener(`click`, async () => {
      (await navigator.clipboard.writeText(e.dataset.copy),
        (e.textContent = `Copied`),
        window.setTimeout(() => (e.textContent = `Copy`), 2e3));
    });
  async function o() {
    try {
      let t = await fetch(`${e.dataset.api}/me`, { credentials: `include`, cache: `no-store` });
      if (!t.ok) return `signed-out`;
      let n = await t.json();
      return n.lifetime || n.plan ? `owner` : `buyer-needed`;
    } catch {
      return `signed-out`;
    }
  }
  var s = (e) => `${Math.round(e / 1048576)} MB`;
  function c(e, t) {
    ((e.href = t), e.removeAttribute(`aria-disabled`));
  }
  var l = t[0]?.getAttribute(`href`) ?? `/?login=1&next=%2Fdownload%2F`,
    [u, d] = await Promise.all([o(), a().catch(() => null)]),
    f = u === `signed-out` ? l : u === `buyer-needed` ? `/#pricing` : null,
    p = u === `signed-out` ? `Log in to download` : `Get ReelGen to download`;
  if (!d) ((n.textContent = `Coming soon`), (e.querySelector(`[data-soon]`).hidden = !1), e.classList.add(`is-soon`));
  else {
    let a = d.tag_name.replace(/^v/, ``),
      o = d.published_at
        ? new Date(d.published_at).toLocaleDateString(void 0, { day: `numeric`, month: `short`, year: `numeric` })
        : ``;
    for (let e of t) {
      let t = e.dataset.os,
        n = i(d.assets, t),
        a = e.querySelector(`[data-label]`);
      !f && !n
        ? (e.closest(`.k-dl-intel`) ?? e).setAttribute(`hidden`, ``)
        : (c(e, f ?? n.browser_download_url),
          a && (a.textContent = f ? `${p} · ${t === `windows` ? `Windows` : `Mac`}` : r[t]),
          n && (e.title = `${n.name} · ${s(n.size)}`));
    }
    if (
      ((n.textContent = [`Version ${a}`, o, `macOS 12+ · Windows 10+`].filter(Boolean).join(` · `)), u === `signed-out`)
    )
      for (let e of t) ((e.dataset.openLogin = ``), (e.dataset.next = `/download/`));
    u === `buyer-needed` &&
      (e.querySelector(`[data-sub]`).textContent =
        `Downloads are for ReelGen owners. Get ReelGen, then download right here.`);
  }
}
