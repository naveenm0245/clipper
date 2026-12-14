"use client";

// Runs the page's DOM scripts once after hydration, in the same order the page
// loaded them. Each module finds its own elements by data-* attributes.
import { useEffect } from "react";
import { init as appDemo } from "@/behaviors/appDemo";
import { init as beforeAfter } from "@/behaviors/beforeAfter";
import { init as cloneStyle } from "@/behaviors/cloneStyle";
import { init as comparePrice } from "@/behaviors/comparePrice";
import { init as downloadLink } from "@/behaviors/downloadLink";
import { init as login } from "@/behaviors/login";
import { init as mcpTabs } from "@/behaviors/mcpTabs";
import { init as motionPause } from "@/behaviors/motionPause";
import { init as offer } from "@/behaviors/offer";
import { init as page } from "@/behaviors/page";
import { init as payDialog } from "@/behaviors/payDialog";
import { init as pricing } from "@/behaviors/pricing";
import { init as skillsShowMore } from "@/behaviors/skillsShowMore";
import { muteMarkedVideos } from "@/lib/video";

let started = false;

export default function Behaviors() {
  useEffect(() => {
    if (started) return; // StrictMode runs effects twice in dev
    started = true;
    muteMarkedVideos();
    for (const run of [motionPause, skillsShowMore, appDemo, beforeAfter, cloneStyle, comparePrice, mcpTabs, page, login, offer, downloadLink, payDialog, pricing]) {
      try {
        run();
      } catch (error) {
        console.error(error);
      }
    }
  }, []);
  return null;
}
