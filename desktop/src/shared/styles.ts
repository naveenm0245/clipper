/** The styles the app offers. skill is the recipe folder under engine/skills that drives it. */
export type Style = {
  id: string;
  name: string;
  tagline: string;
  skill: string;
  input: "clip" | "topic";
  /** Card colours until we have our own preview clips. */
  colors: [string, string];
  ink: string;
};

export const STYLES: Style[] = [
  { id: "captions", name: "Clean captions", tagline: "Pauses cut, word-by-word captions. Simple and polished.", skill: "reel-captions", input: "clip", colors: ["#2B2B2E", "#4A4A50"], ink: "#F2F2F2" },
  { id: "punchy", name: "Punchy", tagline: "Cut tight, bold captions, punch-in zooms and pops. Built for retention.", skill: "reel-punchy", input: "clip", colors: ["#141414", "#F5D90A"], ink: "#FFFFFF" },
  { id: "highlight", name: "Best moment", tagline: "Drop a long podcast or talk. Get its strongest 30 seconds as a short.", skill: "reel-highlight", input: "clip", colors: ["#16202B", "#3E7CB1"], ink: "#EAF3FF" },
  { id: "tidy", name: "Just tidy", tagline: "Ums, false starts and dead air gone. Your video, only cleaner.", skill: "reel-tidy", input: "clip", colors: ["#E9EEF0", "#B9C7CC"], ink: "#1D2A30" },
  { id: "cinematic", name: "Cinematic", tagline: "Film grade, slow push-ins, quiet captions. For stories that breathe.", skill: "reel-cinematic", input: "clip", colors: ["#0D1B1E", "#C67B3C"], ink: "#F6E7D3" },
  { id: "billboard", name: "Billboard", tagline: "Big glowing words behind you, checklists when you list things.", skill: "reel-billboard", input: "clip", colors: ["#0E1B3D", "#2D5BD8"], ink: "#FFFFFF" },
  { id: "layercut", name: "Layercut", tagline: "Cool silver words and line graphics layered behind your head.", skill: "reel-layercut", input: "clip", colors: ["#1C1F24", "#8B95A3"], ink: "#F4F6F8" },
  { id: "spiral", name: "Spiral", tagline: "A glowing lime ribbon and serif words. Made for product explainers.", skill: "reel-spiral", input: "clip", colors: ["#0F140C", "#B8E62E"], ink: "#F3FFD6" },
  { id: "eclipse", name: "Eclipse", tagline: "One continuous shot, giant cobalt words slamming in behind you.", skill: "reel-eclipse", input: "clip", colors: ["#050A1F", "#1F4BFF"], ink: "#E8EEFF" },
  { id: "aurora", name: "Aurora", tagline: "Warm gold and amber, karaoke captions, pull quotes. Premium.", skill: "reel-aurora", input: "clip", colors: ["#2A1606", "#E0A43A"], ink: "#FFF4DE" },
  { id: "explainer", name: "Explainer", tagline: "Your words set big on a cream page, you in a small photo card.", skill: "reel-explainer", input: "clip", colors: ["#F3ECDD", "#E8735A"], ink: "#1E1A16" },
  { id: "retro", name: "Retro", tagline: "Loud vintage posters: a new printed pattern behind every key phrase.", skill: "reel-retro", input: "clip", colors: ["#C8352B", "#F2B53A"], ink: "#FFF8E8" },
  { id: "wine", name: "Wine", tagline: "Deep wine red with gold touches. For course and brand intros.", skill: "reel-wine", input: "clip", colors: ["#2A0710", "#8E1B33"], ink: "#F7E3B0" },
  { id: "vox-collage", name: "Vox Collage", tagline: "No camera needed: a story film of paper cut-outs from a topic.", skill: "reel-vox-collage", input: "topic", colors: ["#E6DED2", "#9EC1E4"], ink: "#2D4A80" },
];

export const styleById = (id: string) => STYLES.find((s) => s.id === id);
