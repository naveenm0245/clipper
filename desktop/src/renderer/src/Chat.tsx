import { useEffect, useRef, useState } from "react";
import * as I from "./icons";
import { fileName, took, type Item, type Question, type Tab } from "./state";

const NEXT = [
  { icon: <I.Captions />, title: "Make the captions bigger", note: "Larger words, easier to read", ask: "Make the captions bigger." },
  { icon: <I.Scissors />, title: "Make it shorter", note: "Keep only the strongest moments", ask: "Make it shorter: keep only the strongest moments." },
  { icon: <I.Music />, title: "Change the music", note: "Try a different music bed", ask: "Try a different music bed under the voice." },
];

/** The conversation with the editor: what was asked, what it did, its questions. */
export function Chat(p: { tab: Tab; send: (text: string) => void; answer: (q: Question, text: string) => void; stop: () => void }) {
  const t = p.tab;
  const end = useRef<HTMLDivElement>(null);
  const [, tick] = useState(0);

  // The "Working 40s" clock.
  useEffect(() => {
    if (!t.busy) return;
    const iv = setInterval(() => tick((n) => n + 1), 1000);
    return () => clearInterval(iv);
  }, [t.busy]);

  useEffect(() => {
    // Braces matter: newer Chromium returns a Promise here, and React would take it as a cleanup.
    void end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [t.items.length, t.question, t.busy]);

  const lastError = t.items[t.items.length - 1]?.kind === "error";
  const firstUser = t.items.find((i) => i.kind === "user");

  return (
    <aside className="chat">
      <header className="chat-head">
        <span className="chat-title">{firstUser?.kind === "user" ? firstUser.text : t.title}</span>
      </header>

      <div className="chat-body">
        {t.items.length === 0 && !t.busy && (
          <div className="chat-empty">
            <I.Mark size={40} />
            <h3>What should we change?</h3>
            <p>Say it the way you would to an editor. ReelGen cuts, captions and restyles this video for you.</p>
            {["Tighten the pacing and cut the pauses", "Add captions", "Add music under my voice", "Make a 30 second version"].map((s) => (
              <button key={s} className="suggest" onClick={() => p.send(s)}>
                {s}
              </button>
            ))}
          </div>
        )}

        {t.items.map((it, k) => (
          <ChatItem key={k} item={it} open={t.busy && k === t.items.length - 1} />
        ))}

        {t.busy ? (
          <div className="working">
            <I.Spinner /> Working {took(Date.now() - (t.startedAt ?? Date.now()))}
            {t.currentStep && <span> · {t.currentStep}</span>}
          </div>
        ) : t.workedMs != null && !lastError ? (
          <div className="worked">Worked for {took(t.workedMs)}</div>
        ) : null}

        {t.question && <QuestionCard q={t.question} reply={(a) => p.answer(t.question!, a)} />}

        {lastError && !t.busy && (
          <button className="btn primary" onClick={() => p.send("Please carry on from where you stopped.")}>
            Try again
          </button>
        )}

        {!t.busy && !t.question && t.video && !lastError && t.items.length > 0 && (
          <div className="next">
            <p>
              <I.Sparkle size={16} /> Next steps
            </p>
            {NEXT.map((n) => (
              <button key={n.title} onClick={() => p.send(n.ask)}>
                <span className="next-ico">{n.icon}</span>
                <span>
                  <b>{n.title}</b>
                  <small>{n.note}</small>
                </span>
                <I.Chevron />
              </button>
            ))}
          </div>
        )}
        <div ref={end} />
      </div>

      <ChatBox busy={t.busy} send={p.send} stop={p.stop} />
    </aside>
  );
}

function ChatItem({ item, open }: { item: Item; open: boolean }) {
  const [expanded, setExpanded] = useState(false);
  if (item.kind === "user") return <div className="bubble">{item.text}</div>;
  if (item.kind === "text") return <p className="say">{item.text}</p>;
  if (item.kind === "error") return <p className="say error">{item.text}</p>;
  const show = expanded || open;
  return (
    <div className="ran">
      <button onClick={() => setExpanded(!show)}>
        <I.Steps size={16} /> Ran {item.steps.length} step{item.steps.length === 1 ? "" : "s"} <I.Chevron dir={show ? "down" : "right"} size={14} />
      </button>
      {show && (
        <ul>
          {item.steps.map((s, k) => (
            <li key={k}>{s}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function QuestionCard({ q, reply }: { q: Question; reply: (t: string) => void }) {
  const [other, setOther] = useState("");
  return (
    <div className="question">
      <p>{q.question}</p>
      <div className="options">
        {q.options.map((o, i) => (
          <button key={o} className={i === 0 ? "btn primary" : "btn outline"} onClick={() => reply(o)}>
            {o}
          </button>
        ))}
      </div>
      {q.allowOther && (
        <input
          placeholder="Or type your own answer and press Enter"
          value={other}
          onChange={(e) => setOther(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && other.trim() && reply(other.trim())}
        />
      )}
    </div>
  );
}

function ChatBox(p: { busy: boolean; send: (t: string) => void; stop: () => void }) {
  const [text, setText] = useState("");
  const [files, setFiles] = useState<string[]>([]);
  const go = () => {
    const body = [text.trim(), ...files.map((f) => `Use this file: ${f}`)].filter(Boolean).join("\n");
    if (!body || p.busy) return;
    p.send(body);
    setText("");
    setFiles([]);
  };
  return (
    <div
      className="composer chatbox"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const f = e.dataTransfer.files[0];
        if (f) setFiles((fs) => [...fs, window.clipper.pathForFile(f)]);
      }}
    >
      {files.length > 0 && (
        <div className="attached">
          {files.map((f) => (
            <span key={f}>
              {fileName(f)}
              <button onClick={() => setFiles((fs) => fs.filter((x) => x !== f))}>
                <I.Close size={12} />
              </button>
            </span>
          ))}
        </div>
      )}
      <textarea
        rows={2}
        placeholder="Ask ReelGen to change something"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            go();
          }
        }}
      />
      <div className="composer-bar">
        <button
          className="icon-btn"
          title="Add a file (a picture, a song, another clip)"
          onClick={async () => {
            const f = await window.clipper.pickFile();
            if (f) setFiles((fs) => [...fs, f]);
          }}
        >
          <I.Paperclip />
        </button>
        <span className="grow" />
        {p.busy ? (
          <button className="send stop" onClick={p.stop} title="Stop">
            <I.Square />
          </button>
        ) : (
          <button className="send" disabled={!text.trim() && !files.length} onClick={go} title="Send">
            <I.ArrowUp />
          </button>
        )}
      </div>
    </div>
  );
}
