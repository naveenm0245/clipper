// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Account page: loads /me, shows plan, copy buttons, log out.

export function init() {
  for (let e of document.querySelectorAll(`[data-copy-cmd]`))
    e.addEventListener(`click`, async () => {
      try {
        (await navigator.clipboard.writeText(e.dataset.copyCmd ?? ``), (e.textContent = `Copied`));
      } catch {
        e.textContent = `Select it`;
      }
      setTimeout(() => (e.textContent = `Copy`), 1800);
    });
  var e = document.querySelector(`[data-account]`),
    t = e.dataset.api,
    n = (t) => e.querySelector(`[data-${t}]`),
    r = (e) => {
      n(`picture`).hidden = !0;
      let t = n(`initial`);
      ((t.textContent = (e.trim()[0] ?? `?`).toUpperCase()), (t.hidden = !1));
    };
  (fetch(`${t}/me`, { credentials: `include` })
    .then(async (t) => {
      if (t.status === 401) {
        location.replace(`/?login=1&next=${encodeURIComponent(location.pathname)}`);
        return;
      }
      if (!t.ok) throw Error(String(t.status));
      let i = await t.json();
      ((n(`name`).textContent = i.user.name), (n(`email`).textContent = i.user.email));
      let a = n(`picture`);
      i.user.picture
        ? (a.addEventListener(`error`, () => r(i.user.name || i.user.email)), (a.src = i.user.picture))
        : r(i.user.name || i.user.email);
      let o = i.lifetime ? null : (i.plan ?? null),
        s = i.lifetime || o !== null;
      if (((n(`owned`).hidden = !s), (n(`free`).hidden = s), o)) {
        let e = new Date(o.periodEnd).toLocaleDateString(void 0, { day: `numeric`, month: `short`, year: `numeric` });
        ((n(`plan-name`).textContent = `ReelGen ${o.plan === `yearly` ? `Yearly` : `Monthly`}`),
          (n(`plan-note`).textContent =
            o.status === `cancelled`
              ? `Cancelled. You can use the app until ${e}.`
              : `Renews on ${e}. Every update is included.`));
      }
      (i.prices && (n(`usd`).textContent = i.prices.dodo),
        (document.querySelector(`[data-loading]`).hidden = !0),
        (e.hidden = !1));
    })
    .catch(() => {
      document.querySelector(`[data-loading]`).textContent = `Could not load your account. Refresh to try again.`;
    }),
    n(`logout`).addEventListener(`click`, async () => {
      (await fetch(`${t}/auth/logout`, { method: `POST`, credentials: `include` }).catch(() => {}),
        location.replace(`/`));
    }));
}
