import { useCallback, useEffect, useRef, useState } from "react";
import { styleById } from "../../shared/styles";
import type { AccountState, JobEvent, JobRequest, ProjectInfo, StyleMedia } from "../../shared/types";
import { Editor } from "./Editor";
import { Home } from "./Home";
import * as I from "./icons";
import { Handoff, Settings } from "./Settings";
import { applyEvent, fileName, newTab, type Question, type Tab } from "./state";

type Theme = "dark" | "light";

export default function App() {
  const [tabs, setTabs] = useState<Tab[]>([]);
  const [active, setActive] = useState<string | null>(null); // null: Home
  const [account, setAccount] = useState<AccountState | null>(null);
  const [projects, setProjects] = useState<ProjectInfo[]>([]);
  const [media, setMedia] = useState<StyleMedia>({});
  const [settings, setSettings] = useState(false);
  const [handoff, setHandoff] = useState<{ text: string; opened: "desktop" | "none" } | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem("theme") as Theme) ?? "dark");
  // Events for a job whose tab isn't made yet (they can beat the reply that names the job).
  const early = useRef(new Map<string, JobEvent[]>());

  const refreshAccount = useCallback(() => window.clipper.account().then(setAccount), []);
  const refreshProjects = useCallback(() => window.clipper.projects().then(setProjects), []);

  useEffect(() => {
    void refreshAccount();
    void refreshProjects();
    void window.clipper.styleMedia().then(setMedia);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(
    () =>
      window.clipper.onEvent((job, e) => {
        setTabs((ts) => {
          if (!ts.some((t) => t.jobId === job)) {
            early.current.set(job, [...(early.current.get(job) ?? []), e]);
            return ts;
          }
          return ts.map((t) => (t.jobId === job ? applyEvent(t, e) : t));
        });
        if (e.type === "project" || (e.type === "busy" && !e.busy)) void refreshProjects();
      }),
    [],
  );

  const tab = tabs.find((t) => t.key === active) ?? null;
  const update = (key: string, f: (t: Tab) => Tab) => setTabs((ts) => ts.map((t) => (t.key === key ? f(t) : t)));

  /** Starts a job for a tab, replaying any events that arrived first. */
  async function startFor(key: string, req: JobRequest) {
    const jobId = await window.clipper.startJob(req);
    const pending = early.current.get(jobId) ?? [];
    early.current.delete(jobId);
    update(key, (t) => pending.reduce(applyEvent, { ...t, jobId, styleId: req.styleId }));
  }

  function aiReady(): boolean {
    if (!account) return false;
    if (account.mode === "own") return account.apps.desktop.connected || account.apps.code.connected;
    if (account.mode === "code") return account.claudeCode.signedIn;
    return account.direct || !!account.me;
  }

  async function make(req: JobRequest) {
    if (account?.mode === "own") {
      if (!aiReady()) return setSettings(true);
      return setHandoff(await window.clipper.handoff(req));
    }
    if (!aiReady()) return setSettings(true);
    const style = styleById(req.styleId)!;
    const key = crypto.randomUUID();
    const said = [req.topic, req.notes].filter((s) => s?.trim()).join("\n");
    const title = req.topic?.split("\n")[0].slice(0, 60) || (req.clipPath ? fileName(req.clipPath) : style.name);
    setTabs((ts) => [
      ...ts,
      newTab({
        key,
        title,
        styleId: style.id,
        clipPath: req.clipPath,
        topic: req.topic,
        items: [{ kind: "user", text: said || `Make a ${style.name} video from ${req.clipPath ? fileName(req.clipPath) : "this"}.` }],
      }),
    ]);
    setActive(key);
    await startFor(key, req);
  }

  function openProject(pr: ProjectInfo) {
    const open = tabs.find((t) => t.view?.id === pr.id);
    if (open) return setActive(open.key);
    const key = crypto.randomUUID();
    setTabs((ts) => [
      ...ts,
      newTab({
        key,
        title: pr.name,
        styleId: pr.styleId ?? (pr.kind === "collage" ? "vox-collage" : "captions"),
        view: pr,
        video: pr.exports[pr.exports.length - 1] ?? null,
      }),
    ]);
    setActive(key);
  }

  /** A message from the chat: to the running job, or a new job on this project. */
  async function send(t: Tab, text: string) {
    if (!aiReady()) return setSettings(true);
    update(t.key, (x) => ({ ...x, items: [...x.items, { kind: "user", text }] }));
    if (t.jobId) return window.clipper.followUp(t.jobId, text);
    await startFor(t.key, { styleId: t.styleId, projectId: t.view?.id, clipPath: t.clipPath, topic: t.topic, notes: text });
  }

  async function restyle(t: Tab, styleId: string) {
    if (!aiReady()) return setSettings(true);
    const style = styleById(styleId)!;
    if (t.jobId) void window.clipper.close(t.jobId);
    update(t.key, (x) => ({ ...x, jobId: null, question: null, items: [...x.items, { kind: "user", text: `Redo this in the ${style.name} style.` }] }));
    await startFor(t.key, {
      styleId,
      projectId: t.view?.id,
      clipPath: t.view?.kind === "footage" ? t.view.source : t.clipPath,
      topic: t.topic,
      notes: `Redo this video in the ${style.name} style.`,
    });
  }

  function answer(t: Tab, q: Question, text: string) {
    if (!t.jobId) return;
    update(t.key, (x) => ({ ...x, question: null, items: [...x.items, { kind: "user", text }] }));
    void window.clipper.answer(t.jobId, q.id, text);
  }

  function closeTab(key: string) {
    const t = tabs.find((x) => x.key === key);
    if (t?.jobId) void window.clipper.close(t.jobId);
    const rest = tabs.filter((x) => x.key !== key);
    setTabs(rest);
    if (active === key) setActive(rest[rest.length - 1]?.key ?? null);
  }

  function exportNow(t: Tab) {
    setExportOpen(false);
    void send(t, t.video ? "Export it again with the latest changes." : "Export the video now.");
  }

  // ⌘E opens the export menu, like the button.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey && e.key.toLowerCase() === "e" && tab?.view && !tab.busy) {
        e.preventDefault();
        setExportOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tab]);

  return (
    <div className="app">
      <header className="topbar">
        <span className="tb-mark">
          <I.Mark size={22} />
        </span>
        <button className={`tab home-tab ${active === null ? "on" : ""}`} onClick={() => setActive(null)}>
          <I.Grid size={16} /> Home
        </button>
        {tabs.map((t) => (
          <div key={t.key} className={`tab ${t.key === active ? "on" : ""}`} onClick={() => setActive(t.key)}>
            {t.busy ? <I.Spinner size={13} /> : <I.Film size={15} />}
            <span className="tab-title">{t.title}</span>
            <button
              className="tab-x"
              onClick={(e) => {
                e.stopPropagation();
                closeTab(t.key);
              }}
              title="Close"
            >
              <I.Close size={13} />
            </button>
          </div>
        ))}
        <button className="tab-plus" onClick={() => setActive(null)} title="New video">
          <I.Plus size={16} />
        </button>
        <span className="grow" />
        {tab && (
          <>
            <span className="aspect" title="Vertical video, 1080×1920">
              <I.Phone size={15} /> 9:16
            </span>
            <div className="export-wrap">
              <button className="export-btn" disabled={tab.busy || !tab.view} title={tab.view ? undefined : "Nothing to export yet"} onClick={() => setExportOpen((o) => !o)}>
                Export <kbd>⌘E</kbd>
              </button>
              {exportOpen && (
                <div className="popover" onMouseLeave={() => setExportOpen(false)}>
                  <h4>Export</h4>
                  <div className="pop-row">
                    <span>Format</span>
                    <b>MP4 · 1080×1920 · 30 fps</b>
                  </div>
                  {tab.video && (
                    <button className="btn outline full" onClick={() => void window.clipper.reveal(tab.video!)}>
                      Show in Finder
                    </button>
                  )}
                  <button className="btn primary full" onClick={() => exportNow(tab)}>
                    <I.Download size={16} /> {tab.video ? "Export again" : "Export"}
                  </button>
                </div>
              )}
            </div>
          </>
        )}
        <button className="icon-btn theme" title={theme === "dark" ? "Light mode" : "Dark mode"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? <I.Sun /> : <I.Moon />}
        </button>
      </header>

      <div className="stage">
        {tab ? (
          <Editor
            key={tab.key}
            tab={tab}
            media={media}
            projects={projects}
            send={(text) => void send(tab, text)}
            answer={(q, text) => answer(tab, q, text)}
            stop={() => tab.jobId && void window.clipper.stop(tab.jobId)}
            restyle={(id) => void restyle(tab, id)}
            openProject={openProject}
            openSettings={() => setSettings(true)}
          />
        ) : (
          <Home account={account} projects={projects} media={media} openSettings={() => setSettings(true)} openProject={openProject} make={(r) => void make(r)} />
        )}
      </div>

      {settings && account && (
        <Settings
          account={account}
          refresh={refreshAccount}
          close={() => {
            setSettings(false);
            void refreshAccount();
          }}
        />
      )}
      {handoff && <Handoff {...handoff} close={() => setHandoff(null)} />}
    </div>
  );
}
