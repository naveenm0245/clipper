/** What the person starts a job with. */
export type JobRequest = {
  styleId: string;
  /** A clip on this Mac, for footage styles. */
  clipPath?: string;
  /** A topic or a script, for story styles (Vox Collage). */
  topic?: string;
  /** Anything extra they typed ("make it punchy", "my name is Sam"). */
  notes?: string;
  /** Carry on with a project made earlier (restyle it, change it). */
  projectId?: string;
};

/** One piece on a timeline track, in seconds of the edited video. */
export type Clip = { t0: number; t1: number; label: string };

/** A project as the engine lays it out (engine/src/view.ts writes it as timeline.json). */
export type TimelineView = {
  id: string;
  name: string;
  updatedAt: string;
  duration: number;
  source: string;
  kind: "footage" | "collage";
  captions: Clip[];
  graphics: Clip[];
  video: (Clip & { src0: number; src1: number })[];
  music: Clip | null;
  exports: string[];
};

/** A project in the list, with the style it was made in when this app made it. */
export type ProjectInfo = TimelineView & { styleId?: string };

/** Everything the window shows while a job runs, sent from the main process in order. */
export type JobEvent =
  | { type: "step"; text: string }
  | { type: "message"; text: string }
  | { type: "question"; id: string; question: string; options: string[]; allowOther: boolean }
  | { type: "stills"; image: string }
  | { type: "video"; path: string }
  | { type: "project"; view: TimelineView }
  | { type: "busy"; busy: boolean }
  | { type: "error"; text: string };

/** Where the AI runs, and the state of each way in. */
export type AccountState = {
  mode: "included" | "code" | "own";
  me: { email: string; name: string | null; plan: string | null; aiIncluded: boolean } | null;
  apps: { desktop: { installed: boolean; connected: boolean }; code: { installed: boolean; connected: boolean } };
  /** The person's own Claude Code: on this Mac, signed in, and on which plan. */
  claudeCode: { installed: boolean; signedIn: boolean; plan: string | null };
  /** Development only: Claude through this Mac's own Anthropic sign-in, no account needed. */
  direct: boolean;
};

export type AccountEvent = { type: "code"; code: string } | { type: "signed-in" } | { type: "error"; text: string };

/** Preview media for a style card, when this copy of the app has it. */
export type StyleMedia = Record<string, { image?: string; video?: string }>;

export type DesktopApi = {
  pickClip(): Promise<string | null>;
  /** Any file to hand to the editor (a picture, a song, another clip). */
  pickFile(): Promise<string | null>;
  pathForFile(file: File): string;
  /** Starts a job and returns its id; its events come with that id. */
  startJob(req: JobRequest): Promise<string>;
  answer(job: string, id: string, answer: string): Promise<void>;
  followUp(job: string, text: string): Promise<void>;
  stop(job: string): Promise<void>;
  /** Stops a job and forgets it (its tab was closed). */
  close(job: string): Promise<void>;
  reveal(path: string): Promise<void>;
  onEvent(cb: (job: string, e: JobEvent) => void): () => void;
  projects(): Promise<ProjectInfo[]>;
  styleMedia(): Promise<StyleMedia>;

  account(): Promise<AccountState>;
  setMode(mode: AccountState["mode"]): Promise<void>;
  signIn(): Promise<void>;
  cancelSignIn(): Promise<void>;
  signOut(): Promise<void>;
  connect(app: "desktop" | "code"): Promise<{ ok: boolean; text: string }>;
  disconnect(app: "desktop" | "code"): Promise<void>;
  /** Own-Claude mode: copies the request and opens Claude. Returns the text that was copied. */
  handoff(req: JobRequest): Promise<{ text: string; opened: "desktop" | "none" }>;
  onAccount(cb: (e: AccountEvent) => void): () => void;
};
