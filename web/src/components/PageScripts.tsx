"use client";

// Runs the named DOM scripts once after hydration. Each page lists the ones it needs.
import { useEffect } from "react";
import { init as accountPage } from "@/behaviors/accountPage";
import { init as autoplayVideos } from "@/behaviors/autoplayVideos";
import { init as copyButtons } from "@/behaviors/copyButtons";
import { init as docsOs } from "@/behaviors/docsOs";
import { init as docsVideos } from "@/behaviors/docsVideos";
import { init as downloadLink } from "@/behaviors/downloadLink";
import { init as downloadPage } from "@/behaviors/downloadPage";
import { init as login } from "@/behaviors/login";
import { init as skillPage } from "@/behaviors/skillPage";
import { init as wallCards } from "@/behaviors/wallCards";
import { muteMarkedVideos } from "@/lib/video";

const registry = { accountPage, autoplayVideos, copyButtons, docsOs, docsVideos, downloadLink, downloadPage, login, skillPage, wallCards };
export type ScriptName = keyof typeof registry;

let started = false;

export default function PageScripts({ names }: { names: ScriptName[] }) {
  useEffect(() => {
    if (started) return; // StrictMode runs effects twice in dev
    started = true;
    muteMarkedVideos();
    for (const name of names) {
      try {
        Promise.resolve(registry[name]()).catch((error) => console.error(name, error));
      } catch (error) {
        console.error(name, error);
      }
    }
  }, [names]);
  return null;
}
