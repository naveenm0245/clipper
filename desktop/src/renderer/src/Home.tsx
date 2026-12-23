import { useRef, useState } from "react";
import { STYLES, styleById, type Style } from "../../shared/styles";
import type { AccountState, JobRequest, ProjectInfo, StyleMedia } from "../../shared/types";
import * as I from "./icons";
import { clock, fileName, mediaUrl, posterUrl } from "./state";

const QUICK = ["Cut the pauses", "Word-by-word captions", "Keep it under 30 seconds", "Add calm music under my voice", "My name is "];

export function Home(p: {
  account: AccountState | null;
  projects: ProjectInfo[];
  media: StyleMedia;
  openSettings: () => void;
  openProject: (pr: ProjectInfo) => void;
  make: (req: JobRequest) => void;
}) {
  const [view, setView] = useState<"dashboard" | "projects">("dashboard");
  const [query, setQuery] = useState("");
  const shown = p.projects.filter((pr) => pr.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="home">
      <aside className="side">
        <div className="brand">
          <I.Mark />
          <span>ReelGen</span>
        </div>
        <label className="side-search">
          <I.Search size={16} />
          <input
            placeholder="Search projects"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value) setView("projects");
            }}
          />
        </label>
        <nav>
          <button className={view === "dashboard" ? "on" : ""} onClick={() => setView("dashboard")}>
            <I.Grid /> Dashboard
          </button>
          <button className={view === "projects" ? "on" : ""} onClick={() => setView("projects")}>
            <I.Folder /> Projects
            {p.projects.length > 0 && <span className="count">{p.projects.length}</span>}
          </button>
        </nav>
        <div className="side-fill" />
        <button className="ai-card" onClick={p.openSettings}>
          <span className={`ai-dot ${aiReady(p.account) ? "ok" : ""}`} />
          <span>
            <b>{aiTitle(p.account)}</b>
            <small>{aiNote(p.account)}</small>
          </span>
        </button>
        <nav>
          <button onClick={p.openSettings}>
            <I.Gear /> Settings
          </button>
        </nav>
        <p className="version">v0.1.0</p>
        {(p.account?.me || p.account?.mode !== "code") && (
        <button className="who" onClick={p.openSettings}>
          <span className="avatar">{(p.account?.me?.name ?? p.account?.me?.email ?? "?").slice(0, 1).toUpperCase()}</span>
          <span>
            <b>{p.account?.me?.name ?? (p.account?.me ? "Signed in" : "Not signed in")}</b>
            <small>{p.account?.me?.email ?? "Sign in for the included AI"}</small>
          </span>
        </button>
        )}
      </aside>

      <main className="home-main">
        {view === "dashboard" ? (
          <Dashboard {...p} showAll={() => setView("projects")} />
        ) : (
          <section className="projects-page">
            <h1>Projects</h1>
            {shown.length ? (
              <ProjectGrid projects={shown} media={p.media} open={p.openProject} />
            ) : (
              <p className="empty">{query ? "No project matches." : "Nothing made yet. Your videos show up here."}</p>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

function Dashboard(p: Parameters<typeof Home>[0] & { showAll: () => void }) {
  const [text, setText] = useState("");
  const [clip, setClip] = useState<string | null>(null);
  const [style, setStyle] = useState<Style>(STYLES[0]);
  const [over, setOver] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);

  const topicStyle = style.input === "topic";
  const ready = topicStyle ? text.trim().length > 3 : !!clip;
  const hint = !ready && text.trim() && !topicStyle && !clip ? "Drop the clip to edit, or pick Vox Collage to make a film from this topic." : null;

  function send() {
    if (!ready) return;
    p.make({
      styleId: style.id,
      clipPath: topicStyle ? undefined : clip!,
      topic: topicStyle ? text.trim() : undefined,
      notes: topicStyle ? undefined : text.trim(),
    });
    setText("");
    setClip(null);
  }

  function drop(e: React.DragEvent) {
    e.preventDefault();
    setOver(false);
    const f = e.dataTransfer.files[0];
    if (f) setClip(window.clipper.pathForFile(f));
  }

  return (
    <div className="dash">
      <header className="dash-head">
        <h1>What video are we making today?</h1>
        <p>Describe your video, or bring in your clip to get started.</p>
      </header>

      <div
        className={`composer big ${over ? "over" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={drop}
      >
        <textarea
          ref={box}
          rows={3}
          placeholder={topicStyle ? "Type a topic or paste a script: How the Empire State Building went up in 410 days" : "Describe your video, or drop footage…"}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
        />
        {!topicStyle && (
          <div className={`dropzone ${clip ? "has" : ""}`}>
            <span className="dz-ico">
              <I.Film />
            </span>
            {clip ? (
              <span className="dz-text">
                <b>{fileName(clip)}</b>
                <small>Ready to edit</small>
              </span>
            ) : (
              <span className="dz-text">
                <b>Drop your footage here</b>
                <small>Video · MP4, MOV, M4V</small>
              </span>
            )}
            {clip ? (
              <button className="btn ghost" onClick={() => setClip(null)}>
                <I.Close size={15} /> Remove
              </button>
            ) : (
              <button className="btn outline" onClick={async () => setClip((await window.clipper.pickClip()) ?? clip)}>
                <I.Upload size={16} /> Browse
              </button>
            )}
          </div>
        )}
        <div className="composer-bar">
          <button className="style-pill" onClick={() => rail.current?.scrollIntoView({ behavior: "smooth", block: "center" })}>
            <span className="swatch-dot" style={{ background: `linear-gradient(135deg, ${style.colors[0]}, ${style.colors[1]})` }} />
            {style.name}
            <I.Chevron dir="down" size={14} />
          </button>
          <span className="grow" />
          <button className="send" disabled={!ready} onClick={send} title="Make it">
            <I.ArrowUp />
          </button>
        </div>
      </div>
      {hint && <p className="hint">{hint}</p>}

      <div className="chips">
        {QUICK.map((q) => (
          <button
            key={q}
            onClick={() => {
              setText((t) => (t.trim() ? `${t.trim()}. ${q}` : q));
              box.current?.focus();
            }}
          >
            {q.trim()}
            {q.endsWith(" ") ? "…" : ""}
          </button>
        ))}
        <button onClick={() => setStyle(styleById("highlight")!)}>Best moment from a long video</button>
        <button onClick={() => setStyle(styleById("tidy")!)}>Remove the ums and uhs</button>
        <button onClick={() => setStyle(styleById("vox-collage")!)}>Story film from a topic</button>
      </div>

      <section className="shelf" ref={rail}>
        <header>
          <span className="shelf-tag">Styles: make your video in this style</span>
          <span className="grow" />
          <button className="round" onClick={() => rail.current?.querySelector(".cards")?.scrollBy({ left: -660, behavior: "smooth" })}>
            <I.Chevron dir="left" />
          </button>
          <button className="round" onClick={() => rail.current?.querySelector(".cards")?.scrollBy({ left: 660, behavior: "smooth" })}>
            <I.Chevron />
          </button>
        </header>
        <div className="cards">
          {STYLES.map((s) => (
            <StyleCard key={s.id} style={s} media={p.media[s.id]} on={s.id === style.id} pick={() => setStyle(s)} />
          ))}
        </div>
      </section>

      {p.projects.length > 0 && (
        <section className="recent">
          <header>
            <h2>Recent projects</h2>
            <button className="link" onClick={p.showAll}>
              See all
            </button>
          </header>
          <ProjectGrid projects={p.projects.slice(0, 4)} media={p.media} open={p.openProject} />
        </section>
      )}
    </div>
  );
}

export function StyleCard(p: { style: Style; media?: { image?: string; video?: string }; on: boolean; pick: () => void; small?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const s = p.style;
  return (
    <button
      className={`style-card ${p.on ? "on" : ""} ${p.small ? "small" : ""}`}
      onClick={p.pick}
      onMouseEnter={() => void video.current?.play().catch(() => {})}
      onMouseLeave={() => {
        if (!video.current) return;
        video.current.pause();
        video.current.currentTime = 0;
      }}
    >
      <div className="sc-art" style={{ background: `linear-gradient(160deg, ${s.colors[0]}, ${s.colors[1]})` }}>
        {p.media?.image && <img src={mediaUrl(p.media.image)} alt="" />}
        {p.media?.video && <video ref={video} src={mediaUrl(p.media.video)} muted loop playsInline preload="none" />}
        {!p.media?.image && <span className="sc-name-art" style={{ color: s.ink }}>{s.name}</span>}
        <span className="sc-kind">{s.input === "topic" ? "From a topic" : "From a clip"}</span>
      </div>
      <div className="sc-meta">
        <b>{s.name}</b>
        {!p.small && <small>{s.tagline}</small>}
      </div>
    </button>
  );
}

function ProjectGrid(p: { projects: ProjectInfo[]; media: StyleMedia; open: (pr: ProjectInfo) => void }) {
  return (
    <div className="project-grid">
      {p.projects.map((pr) => {
        const video = pr.exports[pr.exports.length - 1] ?? (pr.kind === "footage" ? pr.source : null);
        const style = pr.styleId ? styleById(pr.styleId) : undefined;
        return (
          <button key={pr.id} className="project-card" onClick={() => p.open(pr)}>
            <div className="pc-art" style={style ? { background: `linear-gradient(160deg, ${style.colors[0]}, ${style.colors[1]})` } : undefined}>
              {video && <video src={posterUrl(video, pr.duration)} muted preload="metadata" />}
              <span className="pc-time">{clock(pr.duration)}</span>
              {pr.exports.length > 0 && <span className="pc-done">Exported</span>}
            </div>
            <b>{pr.name}</b>
            <small>
              {style?.name ?? (pr.kind === "collage" ? "Story film" : "Video")} · {new Date(pr.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
            </small>
          </button>
        );
      })}
    </div>
  );
}

const aiReady = (a: AccountState | null) =>
  !!a &&
  (a.mode === "own" ? a.apps.desktop.connected || a.apps.code.connected : a.mode === "code" ? a.claudeCode.signedIn : a.direct || !!a.me);
const aiTitle = (a: AccountState | null) =>
  !a ? "AI" : a.mode === "code" ? "Your Claude plan" : a.mode === "own" ? (a.apps.desktop.connected ? "Claude Desktop" : a.apps.code.connected ? "Claude Code" : "Your own Claude") : "ReelGen AI";
const aiNote = (a: AccountState | null) =>
  !a
    ? ""
    : aiReady(a)
      ? a.mode === "code"
        ? `Claude Code${a.claudeCode.plan && a.claudeCode.plan !== "claude.ai" ? ` · ${a.claudeCode.plan[0].toUpperCase()}${a.claudeCode.plan.slice(1)}` : ""}`
        : a.mode === "own"
          ? "Connected"
          : a.direct
            ? "Developer mode"
            : "Ready"
      : a.mode === "code"
        ? "Sign in to Claude Code"
        : a.mode === "own"
          ? "Connect it in Settings"
          : "Sign in to start";
