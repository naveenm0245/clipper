"use client";

import { useEffect, useState } from "react";
import { API } from "@/lib/config";

type State = "loading" | "signed-out" | "ready" | "working" | "done" | "error";

/** The desktop app opens this page with ?code=; the signed-in person approves the code it shows. */
export default function DeviceApprove() {
  const [state, setState] = useState<State>("loading");
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setCode(new URLSearchParams(location.search).get("code")?.toUpperCase() ?? "");
    fetch(`${API}/me`, { credentials: "include" })
      .then(async (r) => {
        if (!r.ok) return setState("signed-out");
        const me = (await r.json()) as { user: { email: string } };
        setEmail(me.user.email);
        setState("ready");
      })
      .catch(() => setState("signed-out"));
  }, []);

  async function approve() {
    setState("working");
    const r = await fetch(`${API}/device/approve`, {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code }),
    });
    if (r.ok) return setState("done");
    setError(r.status === 401 ? "You were signed out. Sign in and try again." : "That code has expired. Start the sign-in again from the app.");
    setState("error");
  }

  const back = typeof window === "undefined" ? "/device/" : `${location.pathname}${location.search}`;

  return (
    <div className="k-acct-card" style={{ textAlign: "center", display: "grid", gap: 18 }}>
      <h1 style={{ fontSize: 26 }}>Connect the ReelGen app</h1>
      {code && (
        <p className="mono" style={{ fontSize: 30, letterSpacing: "0.12em", fontWeight: 600 }}>
          {code}
        </p>
      )}
      {state === "loading" && <p>One moment…</p>}
      {state === "signed-out" && (
        <>
          <p>Sign in first, then approve the app on this page.</p>
          <a className="k-btn dark full" href={`${API}/auth/google/start?next=${encodeURIComponent(back)}`}>
            Sign in with Google
          </a>
        </>
      )}
      {(state === "ready" || state === "working") && (
        <>
          <p>
            Check that this code matches the one in the app, then approve it. The app will use your account ({email}).
          </p>
          <button className="k-btn dark full" disabled={!code || state === "working"} onClick={approve}>
            {state === "working" ? "Approving…" : "Approve"}
          </button>
        </>
      )}
      {state === "done" && <p>Done. Go back to the app: it's signed in.</p>}
      {state === "error" && <p style={{ color: "#b3362b" }}>{error}</p>}
    </div>
  );
}
