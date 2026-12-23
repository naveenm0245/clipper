import { m } from "@/lib/media";

export default function Tokens() {
  return (
    <section className="k-wrap k-sec" id="tokens" data-astro-cid-els44oxb="">
      <div className="k-head center" data-astro-cid-els44oxb="">
        <span className="k-label" data-astro-cid-els44oxb="">
          <span className="k-ico" data-astro-cid-els44oxb="">
            <img src={m("/k/echo.webp")} alt="" loading="lazy" data-astro-cid-els44oxb="" />
          </span>
          Light on your limits
        </span>
        <h2 data-astro-cid-els44oxb="">
          More editing, fewer Claude tokens.
        </h2>
        <p data-astro-cid-els44oxb="">
          ReelGen does the heavy lifting on your computer, so Claude spends its tokens on decisions, not on watching your video.
        </p>
      </div>
      <div className="tk" data-astro-cid-els44oxb="">
        <article className="tk-card" data-astro-cid-els44oxb="">
          <header data-astro-cid-els44oxb="">
            <span className="tk-who" data-astro-cid-els44oxb="">
              Claude on its own
            </span>
            <span className="tk-tag heavy" data-astro-cid-els44oxb="">
              Heavy
            </span>
          </header>
          <div className="tk-meter" aria-hidden="true" data-astro-cid-els44oxb="">
            <i style={{ "--fill": "100%" }} data-astro-cid-els44oxb=""></i>
          </div>
          <ul data-astro-cid-els44oxb="">
            <li data-astro-cid-els44oxb="">
              <span className="tk-x" data-astro-cid-els44oxb="">
                ×
              </span>
              Watches your video frame after frame
            </li>
            <li data-astro-cid-els44oxb="">
              <span className="tk-x" data-astro-cid-els44oxb="">
                ×
              </span>
              Writes FFmpeg by trial and error
            </li>
            <li data-astro-cid-els44oxb="">
              <span className="tk-x" data-astro-cid-els44oxb="">
                ×
              </span>
              Renders again and again to check its work
            </li>
            <li data-astro-cid-els44oxb="">
              <span className="tk-x" data-astro-cid-els44oxb="">
                ×
              </span>
              Rebuilds captions and timing by hand
            </li>
          </ul>
        </article>
        <article className="tk-card brand" data-astro-cid-els44oxb="">
          <header data-astro-cid-els44oxb="">
            <span className="tk-name" data-astro-cid-els44oxb="">
              <img className="tk-mascot" src={m("/logo.webp")} alt="" aria-hidden="true" width="72" height="72" loading="lazy" data-astro-cid-els44oxb="" />
              <span className="tk-who" data-astro-cid-els44oxb="">
                Claude with ReelGen
              </span>
            </span>
            <span className="tk-tag light" data-astro-cid-els44oxb="">
              Light
            </span>
          </header>
          <div className="tk-meter" aria-hidden="true" data-astro-cid-els44oxb="">
            <i style={{ "--fill": "24%" }} data-astro-cid-els44oxb=""></i>
          </div>
          <ul data-astro-cid-els44oxb="">
            <li data-astro-cid-els44oxb="">
              <span className="tk-ok" data-astro-cid-els44oxb="">
                ✓
              </span>
              Reads your video as a text transcript
            </li>
            <li data-astro-cid-els44oxb="">
              <span className="tk-ok" data-astro-cid-els44oxb="">
                ✓
              </span>
              Looks at a few stills, not every frame
            </li>
            <li data-astro-cid-els44oxb="">
              <span className="tk-ok" data-astro-cid-els44oxb="">
                ✓
              </span>
              One short command per job
            </li>
            <li data-astro-cid-els44oxb="">
              <span className="tk-ok" data-astro-cid-els44oxb="">
                ✓
              </span>
              Renders and measures on your computer
            </li>
          </ul>
        </article>
      </div>
      <p className="tk-note" data-astro-cid-els44oxb="">
        Your Claude plan lasts longer, and a short is done before you hit the limit. Claude does the thinking; ReelGen does the heavy video work on your computer.
      </p>
    </section>
  );
}
