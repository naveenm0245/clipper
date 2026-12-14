import { m } from "@/lib/media";

export default function Ways() {
  return (
    <section className="k-wrap k-sec" hidden>
      <div className="k-head split">
        <div>
          <span className="k-label">
            <span className="k-ico">
              <img src={m("/logo.webp")} alt="" loading="lazy" />
            </span>
            Create in 3 ways
          </span>
          <h2>
            Brief the agent with a prompt, a sentence or code.
          </h2>
        </div>
        <div className="k-head-side">
          <p>
            Three ways to brief the same agent. Switch between them at any point in a project.
          </p>
        </div>
      </div>
      <div className="k-ways" data-ways="">
        <article className="k-way on" data-way="">
          <div className="k-way-text">
            <span className="k-ico">
              <img src={m("/k/cut.webp")} alt="" loading="lazy" />
            </span>
            <span className="k-way-n mono">
              01
            </span>
            <span className="k-tag">
              <i></i>
              Prompts
            </span>
            <h4>
              Remix
            </h4>
            <p>
              Start from a published prompt and its video. The agent makes your version on your footage.
            </p>
            <ul>
              <li>
                235 prompts to remix
              </li>
              <li>
                Your brand and taste applied
              </li>
              <li>
                On your footage or from scratch
              </li>
            </ul>
          </div>
          <div className="k-way-art remix">
            <div className="k-fan">
              <img className="k-fan-side l" src={m("/prompts/029.jpg")} alt="" />
              <img className="k-fan-side r" src={m("/prompts/048.jpg")} alt="" />
              <article className="k-pcard tall">
                <div className="k-pcard-media">
                  <video src={m("/prompts/009.mp4")} poster={m("/prompts/009.jpg")} muted loop playsInline autoPlay preload="metadata" aria-label={"The video made by the prompt \"Engraving-style Claude ad\""} data-muted=""></video>
                </div>
                <a className="k-pcard-remix" href="#pricing" data-dl-link="">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
                  </svg>
                  Remix this prompt
                </a>
              </article>
            </div>
          </div>
        </article>
        <article className="k-way" data-way="">
          <div className="k-way-text">
            <span className="k-ico">
              <img src={m("/k/nova.webp")} alt="" loading="lazy" />
            </span>
            <span className="k-way-n mono">
              02
            </span>
            <span className="k-tag">
              <i></i>
              Chat
            </span>
            <h4>
              Describe
            </h4>
            <p>
              Tell the agent what you need in plain words. It builds the edit, you refine it.
            </p>
            <ul>
              <li>
                A first cut in minutes
              </li>
              <li>
                Edit by plain instruction
              </li>
              <li>
                Asks before it guesses
              </li>
            </ul>
          </div>
          <div className="k-way-art chat">
            <div className="k-msg">
              Cut my retakes and pauses, add bold captions and punch in on the lines that matter.
            </div>
            <div className="k-msg-meta">
              <span>
                0:42
              </span>
              <span>
                9:16
              </span>
              <span>
                Your taste
              </span>
            </div>
            <div className="k-msg-done">
              ✓ Edit ready · 3 changes
            </div>
          </div>
        </article>
        <article className="k-way" data-way="">
          <div className="k-way-text">
            <span className="k-ico">
              <img src={m("/k/echo.webp")} alt="" loading="lazy" />
            </span>
            <span className="k-way-n mono">
              03
            </span>
            <span className="k-tag">
              <i></i>
              Code
            </span>
            <h4>
              Code
            </h4>
            <p>
              The whole timeline as one text file. Read it, change it, apply it as one undo step.
            </p>
            <ul>
              <li>
                Every clip and attribute
              </li>
              <li>
                Checked before it applies
              </li>
              <li>
                Your agent's favourite way
              </li>
            </ul>
          </div>
          <div className="k-way-art code">
            <pre className="mono">
              <span className="c">
                $
              </span>
              {" "}{"eli source print > timeline.tsx"}{" "}
              <span className="c">
                {"<Track"}
              </span>
              {" "}name="Captions"
              <span className="c">
                {">"}
              </span>
              {" "}
              <span className="c">
                {"<Caption"}
              </span>
              {" "}{"at={2.4} style=\"bold\""}{" "}
              <span className="c">
                {"/>"}
              </span>
              {" "}
              <span className="c">
                {"</Track>"}
              </span>
              {" "}
              <span className="c">
                $
              </span>
              {" "}eli source apply --file timeline.tsx{" "}
              <span className="g">
                changed 3, added 1, removed 0
              </span>
            </pre>
          </div>
        </article>
      </div>
    </section>
  );
}
