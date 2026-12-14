import type { GradeName, Project, ThemePreset } from "../project.ts";

/**
 * Looks: an accent colour for every graphic and a colour grade for the footage. The grade runs
 * in ffmpeg while decoding, on the background and the cut-out speaker alike, so they match.
 */
export const THEMES: Record<ThemePreset, { accent: string; grade: string | null; note: string }> = {
  none: { accent: "#FFD60A", grade: null, note: "footage as filmed" },
  gold: {
    accent: "#E2B04A",
    grade: "eq=contrast=1.07:saturation=0.88:brightness=-0.025,colorbalance=rs=0.05:gs=0.015:bs=-0.07:rm=0.05:bm=-0.05:rh=0.03:bh=-0.03,vignette=angle=PI/4.5",
    note: "warm amber, premium",
  },
  cobalt: {
    accent: "#2F6BFF",
    grade: "eq=contrast=1.1:saturation=0.8:brightness=-0.035,colorbalance=rs=-0.03:bs=0.08:bm=0.04:rh=-0.02:bh=0.03,vignette=angle=PI/4.5",
    note: "cool, high contrast blue",
  },
  violet: {
    accent: "#A78BFA",
    grade: "eq=contrast=1.08:saturation=0.82:brightness=-0.06,colorbalance=rs=0.04:gs=-0.05:bs=0.1:rm=0.02:bm=0.07,vignette=angle=PI/4",
    note: "dark room lit violet",
  },
  wine: {
    accent: "#C2304B",
    grade: "eq=contrast=1.08:saturation=0.9:brightness=-0.05,colorbalance=rs=0.1:gs=-0.05:bs=0.0:rm=0.08:gm=-0.04:bm=0.0,vignette=angle=PI/4",
    note: "wine-red studio",
  },
  silver: {
    accent: "#DADDE3",
    grade: "eq=contrast=1.05:saturation=0.94:brightness=-0.01,vignette=angle=PI/4.5",
    note: "footage nearly as filmed, white and silver graphics, charcoal scenes",
  },
  lime: {
    accent: "#C6F432",
    grade: "eq=contrast=1.12:saturation=0.8:brightness=-0.08,colorbalance=gs=0.04:gm=0.02:bs=-0.02,vignette=angle=PI/3.6",
    note: "dark with acid-lime accents",
  },
  film: {
    accent: "#E8462E",
    grade: "eq=contrast=1.12:saturation=1.1:brightness=-0.02:gamma_r=1.04:gamma_b=0.93,colorbalance=rs=0.06:bs=-0.06:rh=0.04,noise=alls=4:allf=t,vignette=angle=PI/4",
    note: "warm 80s film with grain",
  },
};

/** Second colour for small icons (the plate dot). */
export function secondaryOf(p: Project): string {
  return p.theme?.preset === "silver" ? "#5AA9FF" : p.theme?.preset === "wine" ? "#E9B949" : accentOf(p);
}

export function accentOf(p: Project): string {
  return p.theme?.accent ?? THEMES[p.theme?.preset ?? "none"].accent;
}

/** Colour grades on their own, for any style (set_theme grade). */
export const GRADES: Record<GradeName, { grade: string | null; note: string }> = {
  none: { grade: null, note: "as filmed" },
  natural: {
    grade: "eq=contrast=1.05:saturation=1.08:brightness=0.01:gamma=0.98",
    note: "a light fix: a touch more contrast and colour, still true to life",
  },
  warm: {
    grade: "eq=contrast=1.05:saturation=1.05,colorbalance=rs=0.05:gs=0.01:bs=-0.05:rm=0.04:bm=-0.04",
    note: "golden, friendly skin tones",
  },
  cool: {
    grade: "eq=contrast=1.06:saturation=0.92,colorbalance=rs=-0.03:bs=0.05:rm=-0.02:bm=0.03",
    note: "clean, crisp, slightly blue",
  },
  cinematic: {
    grade:
      "eq=contrast=1.12:saturation=0.9:brightness=-0.03,colorbalance=rs=-0.06:gs=0.0:bs=0.08:rm=0.02:bm=-0.02:rh=0.07:gh=0.02:bh=-0.07,vignette=angle=PI/4.2",
    note: "teal shadows, warm skin, film contrast and a vignette",
  },
  mono: {
    grade: "hue=s=0,eq=contrast=1.18:brightness=-0.02:gamma=0.95,vignette=angle=PI/4.5",
    note: "rich black and white",
  },
  vivid: {
    grade: "eq=contrast=1.1:saturation=1.28:brightness=0.01,unsharp=5:5:0.6",
    note: "punchy colour and crisp detail, for loud fast edits",
  },
  matte: {
    grade: "curves=all='0/0.07 0.5/0.5 1/0.94',eq=saturation=0.85:contrast=0.98",
    note: "soft lifted blacks, pastel, calm",
  },
  moody: {
    grade: "eq=contrast=1.14:saturation=0.75:brightness=-0.07,colorbalance=bs=0.05:bm=0.02:rh=0.03,vignette=angle=PI/3.8",
    note: "dark, low colour, heavy vignette",
  },
};

/** ffmpeg filter for the project's grade, or null. */
export function gradeOf(p: Project): string | null {
  if (p.theme?.grade) return GRADES[p.theme.grade].grade;
  return THEMES[p.theme?.preset ?? "none"].grade;
}
