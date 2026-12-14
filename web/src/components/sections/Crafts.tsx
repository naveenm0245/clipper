import { m } from "@/lib/media";

export default function Crafts() {
  return (
    <section className="k-wrap k-sec" id="crafts" hidden>
      <div className="k-head split">
        <div>
          <span className="k-label">
            <span className="k-ico">
              <img src={m("/k/hue.webp")} alt="" loading="lazy" />
            </span>
            Inside the editor
          </span>
          <h2>
            Five specialists, each with one craft.
          </h2>
        </div>
        <div className="k-head-side">
          <p>
            Five specialists that share one timeline and one brief, so nothing gets lost between cut, grade and mix.
          </p>
        </div>
      </div>
      <div className="k-grid">
        <article className="k-card">
          <img className="k-card-av" src={m("/k/cut.webp")} alt="" loading="lazy" />
          <h4>
            Cut
          </h4>
          <p>
            Cuts the dead air. Pauses, fillers and repeated takes come out, and your best take of each line stays.
          </p>
        </article>
        <article className="k-card">
          <img className="k-card-av" src={m("/k/hue.webp")} alt="" loading="lazy" />
          <h4>
            Type
          </h4>
          <p>
            Premium typography. A big word behind your head, captions on every word and one accent word per line.
          </p>
        </article>
        <article className="k-card">
          <img className="k-card-av" src={m("/k/nova.webp")} alt="" loading="lazy" />
          <h4>
            Motion
          </h4>
          <p>
            Motion graphics. Plates, cards, charts and whole scenes, each landing on the word it belongs to.
          </p>
        </article>
        <article className="k-card">
          <img className="k-card-av" src={m("/k/echo.webp")} alt="" loading="lazy" />
          <h4>
            Sound
          </h4>
          <p>
            Sound effects and music. A sound on every pop-in and scene change, music ducked under your voice.
          </p>
        </article>
        <article className="k-card">
          <img className="k-card-av" src={m("/k/flow.webp")} alt="" loading="lazy" />
          <h4>
            Camera
          </h4>
          <p>
            Zooms and shakes. A zoom-out to open, punch-ins on key words and shakes on the cuts.
          </p>
        </article>
        <article className="k-card">
          <span className="k-ico big">
            <img src={m("/logo.webp")} alt="" loading="lazy" />
          </span>
          <h4>
            You
          </h4>
          <p>
            The final say. Trim, move or undo anything the agent made, like any editor.
          </p>
        </article>
      </div>
    </section>
  );
}
