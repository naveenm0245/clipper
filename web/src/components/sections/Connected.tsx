import { m } from "@/lib/media";

export default function Connected() {
  return (
    <section className="k-wrap k-sec k-connected" hidden>
      <div className="k-orbit" aria-hidden="true">
        <img src={m("/k/cut.webp")} alt="" style={{ "--i": "0" }} />
        <img src={m("/k/hue.webp")} alt="" style={{ "--i": "1" }} />
        <img src={m("/k/nova.webp")} alt="" style={{ "--i": "2" }} />
        <img src={m("/k/echo.webp")} alt="" style={{ "--i": "3" }} />
        <img src={m("/k/flow.webp")} alt="" style={{ "--i": "4" }} />
        <img className="k-orbit-logo" src={m("/logo.webp")} alt="" />
      </div>
      <div className="k-head center">
        <span className="k-label">
          <span className="k-ico">
            <img src={m("/logo.webp")} alt="" loading="lazy" />
          </span>
          One timeline, one agent
        </span>
        <h2>
          Your agent, connected.
        </h2>
        <p>
          ReelGen plugs into the Claude Code, Codex, Antigravity or OpenCode on your computer. It reads the transcript, edits the timeline and checks the frames, one step after another.
        </p>
      </div>
      <div className="k-mini">
        <div>
          <span className="k-ico">
            <img src={m("/k/hue.webp")} alt="" loading="lazy" />
          </span>
          Saves your taste and follows it on every edit.
        </div>
        <div>
          <span className="k-ico">
            <img src={m("/k/flow.webp")} alt="" loading="lazy" />
          </span>
          Every change is one undo step you can take back.
        </div>
        <div>
          <span className="k-ico">
            <img src={m("/k/echo.webp")} alt="" loading="lazy" />
          </span>
          Checks its own frames before it says done.
        </div>
      </div>
    </section>
  );
}
