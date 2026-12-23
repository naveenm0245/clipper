import { useEffect, useState } from "react";
import type { AccountState } from "../../shared/types";

/** Where the AI runs: the person's own Claude Code, included with a ReelGen plan, or handed to their Claude app. */
export function Settings(p: { account: AccountState; refresh: () => Promise<void>; close: () => void }) {
  const a = p.account;
  const [code, setCode] = useState<string | null>(null);
  const [note, setNote] = useState<{ text: string; bad?: boolean } | null>(null);
  const [working, setWorking] = useState<string | null>(null);

  useEffect(
    () =>
      window.clipper.onAccount((e) => {
        if (e.type === "code") setCode(e.code);
        else if (e.type === "signed-in") {
          setCode(null);
          setNote({ text: "Signed in." });
          void p.refresh();
        } else {
          setCode(null);
          setNote({ text: e.text, bad: true });
        }
      }),
    [],
  );

  async function choose(mode: AccountState["mode"]) {
    await window.clipper.setMode(mode);
    setNote(null);
    await p.refresh();
  }

  async function connect(app: "desktop" | "code") {
    setWorking(app);
    setNote(null);
    const r = await window.clipper.connect(app);
    setWorking(null);
    setNote({ text: r.text, bad: !r.ok });
    await p.refresh();
  }

  return (
    <div className="sheet-back" onClick={p.close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <header>
          <h2>How the editing runs</h2>
          <button className="ghost" onClick={p.close}>
            Done
          </button>
        </header>

        <label className={`mode ${a.mode === "code" ? "on" : ""}`}>
          <input type="radio" checked={a.mode === "code"} onChange={() => void choose("code")} />
          <div>
            <strong>My Claude plan</strong>
            <span>Runs on the Claude Code already signed in on this Mac. Everything stays in this window.</span>
            {a.mode === "code" && (
              <div className="mode-body">
                {a.claudeCode.signedIn ? (
                  <p>
                    <span className="dot ok" /> Ready{a.claudeCode.plan ? `, using your Claude ${planName(a.claudeCode.plan)} plan` : ""}. Videos count toward
                    your plan's usage.
                  </p>
                ) : a.claudeCode.installed ? (
                  <>
                    <p>Claude Code is on this Mac but not signed in. Open Claude Code once, sign in there, then check again.</p>
                    <button className="secondary" onClick={() => void p.refresh()}>
                      Check again
                    </button>
                  </>
                ) : (
                  <>
                    <p>Claude Code isn't on this Mac. Install it from claude.com/code and sign in once, then check again.</p>
                    <button className="secondary" onClick={() => void p.refresh()}>
                      Check again
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </label>

        <label className={`mode ${a.mode === "included" ? "on" : ""}`}>
          <input type="radio" checked={a.mode === "included"} onChange={() => void choose("included")} />
          <div>
            <strong>ReelGen AI</strong>
            <span>Included with your plan. Nothing to set up.</span>
            {a.mode === "included" && (
              <div className="mode-body">
                {a.direct ? (
                  <p>Developer mode: using this Mac's own Anthropic sign-in.</p>
                ) : a.me ? (
                  <>
                    <p>
                      Signed in as <b>{a.me.email}</b>.{" "}
                      {a.me.aiIncluded ? "AI included." : "Your account has no plan yet, so the AI isn't included."}
                    </p>
                    <button className="secondary" onClick={() => void window.clipper.signOut().then(p.refresh)}>
                      Sign out
                    </button>
                  </>
                ) : code ? (
                  <>
                    <p>Your browser has opened. Check it shows this code, then click Approve:</p>
                    <p className="code">{code}</p>
                    <button className="ghost" onClick={() => void window.clipper.cancelSignIn().then(() => setCode(null))}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <button className="primary" onClick={() => void window.clipper.signIn()}>
                    Sign in
                  </button>
                )}
              </div>
            )}
          </div>
        </label>

        <label className={`mode ${a.mode === "own" ? "on" : ""}`}>
          <input type="radio" checked={a.mode === "own"} onChange={() => void choose("own")} />
          <div>
            <strong>Open in my Claude app</strong>
            <span>Hands each video over to Claude Desktop or Claude Code, and the editing happens there.</span>
            {a.mode === "own" && (
              <div className="mode-body">
                <ClaudeApp
                  name="Claude Desktop"
                  state={a.apps.desktop}
                  working={working === "desktop"}
                  connect={() => void connect("desktop")}
                  disconnect={() => void window.clipper.disconnect("desktop").then(p.refresh)}
                  missing="Install Claude for Mac from claude.ai/download, then come back."
                />
                <ClaudeApp
                  name="Claude Code"
                  state={a.apps.code}
                  working={working === "code"}
                  connect={() => void connect("code")}
                  disconnect={() => void window.clipper.disconnect("code").then(p.refresh)}
                  missing="Not installed on this Mac."
                />
              </div>
            )}
          </div>
        </label>

        {note && <p className={`note ${note.bad ? "bad" : ""}`}>{note.text}</p>}
      </div>
    </div>
  );
}

const planName = (plan: string) => (plan === "claude.ai" ? "" : plan.charAt(0).toUpperCase() + plan.slice(1));

function ClaudeApp(p: {
  name: string;
  state: { installed: boolean; connected: boolean };
  working: boolean;
  connect: () => void;
  disconnect: () => void;
  missing: string;
}) {
  return (
    <div className="app-row">
      <div>
        <b>{p.name}</b>
        <span>{p.state.connected ? "Connected" : p.state.installed ? "Not connected yet" : p.missing}</span>
      </div>
      {p.state.connected ? (
        <button className="ghost" onClick={p.disconnect}>
          Disconnect
        </button>
      ) : (
        <button className="primary" disabled={!p.state.installed || p.working} onClick={p.connect}>
          {p.working ? "Connecting…" : "Connect"}
        </button>
      )}
    </div>
  );
}

/** Own-Claude mode: the request is on the clipboard, ready to paste into Claude. */
export function Handoff(p: { text: string; opened: "desktop" | "none"; close: () => void }) {
  return (
    <div className="sheet-back" onClick={p.close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <header>
          <h2>{p.opened === "desktop" ? "Over to Claude" : "Ready for Claude Code"}</h2>
          <button className="ghost" onClick={p.close}>
            Done
          </button>
        </header>
        <p>
          {p.opened === "desktop"
            ? "Claude has opened. Start a new chat and paste (⌘V): your request is already copied."
            : "Your request is copied. In Claude Code, paste it (⌘V) and press Enter."}
        </p>
        <pre className="handoff">{p.text}</pre>
        <p className="note">Claude asks its questions in the chat and tells you where the finished video is saved (in your Movies folder).</p>
      </div>
    </div>
  );
}
