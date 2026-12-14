import type { JobEvent, TimelineView } from "../../shared/types";

/** What the chat shows, in order. Consecutive steps fold into one "Ran N steps" group. */
export type Item =
  | { kind: "user"; text: string }
  | { kind: "text"; text: string }
  | { kind: "steps"; steps: string[] }
  | { kind: "error"; text: string };

export type Question = Extract<JobEvent, { type: "question" }>;

/** One open project: its tab, chat, preview and timeline. */
export type Tab = {
  key: string;
  /** The job editing it now; null for a project opened from the list and not touched yet. */
  jobId: string | null;
  title: string;
  styleId: string;
  clipPath?: string;
  topic?: string;
  view: TimelineView | null;
  items: Item[];
  question: Question | null;
  still: string | null;
  video: string | null;
  busy: boolean;
  startedAt: number | null;
  workedMs: number | null;
  currentStep: string | null;
};

export function newTab(p: Partial<Tab> & Pick<Tab, "key" | "title" | "styleId">): Tab {
  return {
    jobId: null,
    view: null,
    items: [],
    question: null,
    still: null,
    video: null,
    busy: false,
    startedAt: null,
    workedMs: null,
    currentStep: null,
    ...p,
  };
}

export function applyEvent(t: Tab, e: JobEvent): Tab {
  switch (e.type) {
    case "step": {
      const items = [...t.items];
      const last = items[items.length - 1];
      if (last?.kind === "steps") {
        if (last.steps[last.steps.length - 1] !== e.text) items[items.length - 1] = { kind: "steps", steps: [...last.steps, e.text] };
      } else items.push({ kind: "steps", steps: [e.text] });
      return { ...t, items, currentStep: e.text };
    }
    case "message":
      return { ...t, items: [...t.items, { kind: "text", text: e.text }] };
    case "error":
      return { ...t, items: [...t.items, { kind: "error", text: e.text }] };
    case "question":
      return { ...t, question: e };
    case "stills":
      return { ...t, still: e.image };
    case "video":
      return { ...t, video: e.path };
    case "project":
      return { ...t, view: e.view, video: t.video ?? e.view.exports[e.view.exports.length - 1] ?? null };
    case "busy":
      return e.busy
        ? { ...t, busy: true, startedAt: t.busy ? t.startedAt : Date.now(), workedMs: null }
        : { ...t, busy: false, workedMs: t.startedAt ? Date.now() - t.startedAt : null, currentStep: null };
  }
}

export const fileName = (p: string) => p.split("/").pop() ?? p;
export const mediaUrl = (path: string) => `media://local${encodeURI(path)}`;
/** A frame a little way in: story films open on an empty page. */
export const posterUrl = (path: string, duration = 10) => `${mediaUrl(path)}#t=${Math.min(3, duration / 3).toFixed(1)}`;

export function clock(s: number): string {
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}

export function timecode(s: number): string {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${sec.toFixed(3).padStart(6, "0")}`;
}

export function took(ms: number): string {
  const s = Math.round(ms / 1000);
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`;
}
