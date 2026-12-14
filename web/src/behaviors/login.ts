// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Log-in dialog (Google).

export function init() {
  var e = document.querySelector(`[data-login-dialog]`),
    t = e.dataset.api,
    n = e.querySelector(`[data-login-google]`),
    r = e.querySelector(`[data-login-error]`),
    i = {
      cancelled: `Sign-in was cancelled. Try again when you're ready.`,
      expired: `That sign-in took too long. Try again.`,
      google: `Google could not sign you in. Try again.`,
    };
  function a(e) {
    let n = `${location.origin}/account`;
    if (!e) return n;
    try {
      let r = new URL(e, location.origin);
      return r.origin === location.origin || r.origin === new URL(t, location.origin).origin ? r.toString() : n;
    } catch {
      return n;
    }
  }
  async function o(o, s) {
    let c = a(o);
    ((n.href = `${t}/auth/google/start?next=${encodeURIComponent(c)}`),
      (r.hidden = !s),
      s && (r.textContent = i[s] ?? i.google),
      !s &&
      (await fetch(`${t}/me`, { credentials: `include` })
        .then((e) => e.ok)
        .catch(() => !1))
        ? location.assign(c)
        : e.open || e.showModal());
  }
  (document.addEventListener(`click`, (e) => {
    let t = e.target?.closest(`[data-open-login]`);
    t && (e.preventDefault(), o(t.dataset.next ?? null, null));
  }),
    e.querySelector(`[data-login-close]`).addEventListener(`click`, () => e.close()),
    e.addEventListener(`click`, (t) => {
      t.target === e && e.close();
    }));
  var s = [...document.querySelectorAll(`[data-account-link]`)];
  s.length &&
    fetch(`${t}/me`, { credentials: `include`, cache: `no-store` })
      .then((e) => (e.ok ? e.json() : null))
      .then((e) => {
        if (e?.user) {
          for (let t of s)
            if (
              (t.removeAttribute(`data-open-login`),
              (t.href = `/account/`),
              (t.textContent = `Account`),
              t.classList.add(`is-account`),
              e.user.picture && t.classList.contains(`k-nav-login`))
            ) {
              let n = document.createElement(`img`);
              ((n.src = e.user.picture), (n.alt = ``), (n.referrerPolicy = `no-referrer`), t.prepend(n));
            }
        }
      })
      .catch(() => {});
  var c = new URLSearchParams(location.search);
  if (c.has(`login`) || c.has(`login_error`)) {
    (o(c.get(`next`), c.get(`login_error`)), c.delete(`login`), c.delete(`login_error`), c.delete(`next`));
    let e = c.toString();
    history.replaceState(null, ``, `${location.pathname}${e ? `?${e}` : ``}${location.hash}`);
  }
}
