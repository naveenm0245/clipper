import { contextBridge, ipcRenderer, webUtils } from "electron";
import type { AccountEvent, DesktopApi, JobEvent } from "../shared/types";

const api: DesktopApi = {
  pickClip: () => ipcRenderer.invoke("pick-clip"),
  pickFile: () => ipcRenderer.invoke("pick-file"),
  pathForFile: (file) => webUtils.getPathForFile(file),
  startJob: (req) => ipcRenderer.invoke("start-job", req),
  answer: (job, id, answer) => ipcRenderer.invoke("answer", job, id, answer),
  followUp: (job, text) => ipcRenderer.invoke("follow-up", job, text),
  stop: (job) => ipcRenderer.invoke("stop", job),
  close: (job) => ipcRenderer.invoke("close", job),
  reveal: (path) => ipcRenderer.invoke("reveal", path),
  onEvent: (cb) => {
    const listener = (_: unknown, job: string, e: JobEvent) => cb(job, e);
    ipcRenderer.on("job-event", listener);
    return () => ipcRenderer.removeListener("job-event", listener);
  },
  projects: () => ipcRenderer.invoke("projects"),
  styleMedia: () => ipcRenderer.invoke("style-media"),
  account: () => ipcRenderer.invoke("account"),
  setMode: (mode) => ipcRenderer.invoke("set-mode", mode),
  signIn: () => ipcRenderer.invoke("sign-in"),
  cancelSignIn: () => ipcRenderer.invoke("cancel-sign-in"),
  signOut: () => ipcRenderer.invoke("sign-out"),
  connect: (app) => ipcRenderer.invoke("connect", app),
  disconnect: (app) => ipcRenderer.invoke("disconnect", app),
  handoff: (req) => ipcRenderer.invoke("handoff", req),
  onAccount: (cb) => {
    const listener = (_: unknown, e: AccountEvent) => cb(e);
    ipcRenderer.on("account-event", listener);
    return () => ipcRenderer.removeListener("account-event", listener);
  },
};

contextBridge.exposeInMainWorld("clipper", api);
