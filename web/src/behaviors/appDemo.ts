// @ts-nocheck -- page script; DOM-driven, runs once after hydration.
// Animated app demo: types the prompt, runs the steps, then plays the reel.

export function init() {
  var e = `Turn this podcast clip into a reel. Cut the dead air, word-by-word captions, put my b-roll on every herb she names, and labels for the key ideas.`,
    t = `Turn this podcast clip into a reel...`,
    n = `Ask ReelGen to cut, caption or make something`;
  for (let r of document.querySelectorAll(`[data-app-demo]`)) {
    let i = r.querySelector(`.ad`),
      a = (e) => i.querySelector(e),
      o = a(`[data-input]`),
      s = a(`[data-bubble]`),
      c = a(`[data-tab-title]`),
      l = a(`[data-chat-title]`),
      u = a(`[data-worked-text]`),
      d = a(`[data-time]`),
      f = a(`[data-total]`),
      p = a(`[data-tc]`),
      m = a(`[data-ph]`),
      h = a(`[data-reel]`),
      g = a(`[data-sound]`),
      _ = [...i.querySelectorAll(`.ad-steps li`)],
      v = { vid: a(`.r-vid`), cap: a(`.r-cap`), gfx: a(`.r-gfx`), mus: a(`.r-mus`) };
    (new ResizeObserver(() => {
      let e = r.clientWidth / 1440,
        t = r.clientWidth < 700;
      (i.classList.toggle(`ad-small`, t), i.style.setProperty(`--k`, String(e)));
    }).observe(r),
      g.addEventListener(`click`, () => {
        ((h.muted = !h.muted),
          g.classList.toggle(`unmuted`, !h.muted),
          g.setAttribute(`aria-label`, h.muted ? `Turn the sound on` : `Turn the sound off`),
          !h.muted && h.paused && i.dataset.stage === `5` && h.play());
      }));
    let y = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
      b = 3.9,
      x = (e) => String(e).padStart(2, `0`),
      S = (e) => `${Math.floor(e / 60)}:${x(Math.floor(e % 60))}`,
      C = (e) => {
        ((m.style.transform = `translateX(${e * 16.6}px)`), (d.textContent = S(e)));
        let t = Math.floor((e % 1) * 1e3);
        p.textContent = `00:00:${x(Math.floor(e))}.${String(t).padStart(3, `0`)}`;
      },
      w = 0,
      T = !1,
      E = (r) => {
        let a = 0;
        if (r < 3.4) {
          a = r < 0.4 ? 0 : 1;
          let t = Math.floor(Math.max(0, (r - 0.4) / 3) * 145);
          ((o.textContent = t ? e.slice(0, t) : n), o.classList.toggle(`typing`, t > 0));
        } else
          r < b
            ? ((a = 1), (o.textContent = e))
            : ((o.textContent = n),
              o.classList.remove(`typing`),
              (a = r < 8.3 ? 2 : r < 8.9 ? 3 : r < 9.700000000000001 ? 4 : 5));
        i.dataset.stage = String(a);
        let d = a >= 2;
        ((s.textContent = d ? e : ``),
          (c.textContent = d ? t : `Podcast clip`),
          (l.textContent = d ? t : `New chat`),
          (f.textContent = `0:51`),
          v.vid.classList.toggle(`in`, a >= 3),
          v.cap.classList.toggle(`in`, a >= 4),
          v.gfx.classList.toggle(`in`, a >= 4),
          v.mus.classList.toggle(`in`, a >= 4));
        let p = Math.max(0, r - b),
          m = a >= 5 ? _.length : Math.min(_.length, Math.floor(p / 0.6) + 1);
        return (
          _.forEach((e, t) => e.classList.toggle(`on`, a >= 2 && t < m)),
          (u.textContent = a >= 5 ? `Worked for 4m 12s` : `Working ${Math.floor(p * 50)}s`),
          C(0),
          a
        );
      };
    if (
      (h.addEventListener(`ended`, () => {
        ((T = !1), h.pause(), (h.currentTime = 0), (w = performance.now()));
      }),
      y)
    )
      E(9.8);
    else {
      let e = !0;
      (new IntersectionObserver(([t]) => {
        ((e = t.isIntersecting), e ? T && h.play().catch(() => void 0) : h.pause());
      }).observe(r),
        (w = performance.now() - 7900));
      let t = performance.now(),
        n = (r) => {
          (e
            ? T
              ? C(h.currentTime)
              : E((r - w) / 1e3) === 5 && ((T = !0), (h.currentTime = 0), h.play().catch(() => void 0))
            : (w += r - t),
            (t = r),
            requestAnimationFrame(n));
        };
      requestAnimationFrame(n);
    }
  }
}
