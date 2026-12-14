import { useEffect, useRef, useState } from "react";
import { STYLES, styleById } from "../../shared/styles";
import type { ProjectInfo, StyleMedia } from "../../shared/types";
import { Chat } from "./Chat";
import { StyleCard } from "./Home";
import * as I from "./icons";
import { clock, fileName, mediaUrl, posterUrl, type Question, type Tab } from "./state";
import { Timeline } from "./Timeline";

type Panel = "library" | "styles" | "projects";

export function Editor(p: {
  tab: Tab;
  media: StyleMedia;
  projects: ProjectInfo[];
  send: (text: string) => void;
  answer: (q: Question, text: string) => void;
  stop: () => void;
  restyle: (styleId: string) => void;
  openProject: (pr: ProjectInfo) => void;
  openSettings: () => void;
}) {
  const t = p.tab;
  const [panel, setPanel] = useState<Panel>("library");
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLVideoElement>(null);
  const source = useRef<HTMLVideoElement>(null);
  const style = styleById(t.styleId);

  // Before export, scrubbing shows the source frame at that moment of the edit.
  useEffect(() => {
    const v = source.current;
    const seg = t.view?.video.find((c) => time >= c.t0 && time <= c.t1);
    if (v && seg && t.view?.kind === "footage") v.currentTime = seg.src0 + (time - seg.t0);
  }, [time, t.view]);

  const seek = (s: number) => {
    setTime(s);
    if (player.current) player.current.currentTime = s;
  };
  const toggle = () => {
    const v = player.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };

  return (
    <div className="editor">
      <div className="ed-main">
        <div className="ed-top">
          <nav className="rail">
            <RailBtn on={panel === "library"} title="Library" click={() => setPanel("library")}>
              <I.Folder />
            </RailBtn>
            <RailBtn on={panel === "styles"} title="Styles" click={() => setPanel("styles")}>
              <I.Palette />
            </RailBtn>
            <RailBtn on={panel === "projects"} title="Projects" click={() => setPanel("projects")}>
              <I.Clock />
            </RailBtn>
            <span className="grow" />
            <RailBtn on={false} title="Settings" click={p.openSettings}>
              <I.Gear />
            </RailBtn>
          </nav>

          <section className="panel">
            {panel === "library" && <Library tab={t} send={p.send} />}
            {panel === "styles" && (
              <>
                <header className="panel-head">
                  <h2>Styles</h2>
                </header>
                <p className="panel-note">Pick a look and the editor redoes this video in it.</p>
                <div className="style-grid">
                  {STYLES.filter((s) => (t.view?.kind === "collage" ? s.input === "topic" : s.input === "clip")).map((s) => (
                    <StyleCard
                      key={s.id}
                      small
                      style={s}
                      media={p.media[s.id]}
                      on={s.id === t.styleId}
                      pick={() => !t.busy && s.id !== t.styleId && p.restyle(s.id)}
                    />
                  ))}
                </div>
              </>
            )}
            {panel === "projects" && (
              <>
                <header className="panel-head">
                  <h2>Projects</h2>
                </header>
                <div className="plist">
                  {p.projects.length === 0 && <p className="panel-note">Nothing made yet.</p>}
                  {p.projects.map((pr) => (
                    <button key={pr.id} className={pr.id === t.view?.id ? "on" : ""} onClick={() => p.openProject(pr)}>
                      <b>{pr.name}</b>
                      <small>
                        {clock(pr.duration)} · {new Date(pr.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                      </small>
                    </button>
                  ))}
                </div>
              </>
            )}
          </section>

          <section className="preview">
            {t.busy && (
              <span className="working-pill">
                <I.Spinner size={13} /> Working
              </span>
            )}
            {t.video ? (
              <video
                key={t.video}
                ref={player}
                className="frame"
                src={mediaUrl(t.video)}
                playsInline
                onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onClick={toggle}
              />
            ) : t.still ? (
              <img className="sheet-still" src={t.still} alt="Stills from your video" />
            ) : t.view?.kind === "footage" ? (
              <video ref={source} className="frame cover" src={mediaUrl(t.view.source)} muted playsInline preload="auto" />
            ) : (
              <div className="frame placeholder" style={style ? { background: `linear-gradient(160deg, ${style.colors[0]}, ${style.colors[1]})` } : undefined}>
                <span style={{ color: style?.ink }}>{t.busy ? "Making your video…" : "Your video shows up here"}</span>
              </div>
            )}
          </section>
        </div>

        <Timeline view={t.view} time={time} playing={playing} canPlay={!!t.video} seek={seek} toggle={toggle} />
      </div>

      <Chat tab={t} send={p.send} answer={p.answer} stop={p.stop} />
    </div>
  );
}

function RailBtn(p: { on: boolean; title: string; click: () => void; children: React.ReactNode }) {
  return (
    <button className={`rail-btn ${p.on ? "on" : ""}`} title={p.title} onClick={p.click}>
      {p.children}
    </button>
  );
}

function Library({ tab: t, send }: { tab: Tab; send: (text: string) => void }) {
  const source = t.view?.kind === "footage" ? t.view.source : t.clipPath;
  return (
    <>
      <header className="panel-head">
        <h2>Library</h2>
        <button
          className="btn outline sm"
          disabled={t.busy}
          onClick={async () => {
            const f = await window.clipper.pickFile();
            if (f) send(`Use this file: ${f}`);
          }}
        >
          <I.Plus size={15} /> Add
        </button>
      </header>
      <div className="media-grid">
        {source ? (
          <figure>
            <div className="thumb">
              <video src={posterUrl(source, t.view?.duration)} muted preload="metadata" />
              {t.view && <span className="badge l">{clock(t.view.duration)}</span>}
              <span className="badge r">Added</span>
            </div>
            <figcaption>{fileName(source)}</figcaption>
          </figure>
        ) : t.topic || t.view?.kind === "collage" ? (
          <figure>
            <div className="thumb topic">
              <p>{t.topic ?? t.view?.name}</p>
              <span className="badge r">Story film</span>
            </div>
            <figcaption>No footage needed</figcaption>
          </figure>
        ) : null}
      </div>
      {(t.view?.exports.length ?? 0) > 0 && (
        <>
          <h3 className="panel-sub">Exports</h3>
          <div className="exports">
            {t.view!.exports
              .slice()
              .reverse()
              .map((f) => (
                <button key={f} onClick={() => void window.clipper.reveal(f)} title="Show in Finder">
                  <I.Download size={15} />
                  <span>{fileName(f)}</span>
                </button>
              ))}
          </div>
        </>
      )}
    </>
  );
}
