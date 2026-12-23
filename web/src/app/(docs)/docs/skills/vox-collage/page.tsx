import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import DocsHeader from "@/components/site/DocsHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Vox Collage skill · ReelGen Docs",
  "description": "Vox Collage in ReelGen: A story film from a topic or a script: magazine cut-outs, maps and charts, no camera. A real before and after, and the one line you type in your AI app.",
  "alternates": {
    "canonical": "/docs/skills/vox-collage/"
  },
  "openGraph": {
    "title": "Vox Collage skill · ReelGen Docs",
    "description": "Vox Collage in ReelGen: A story film from a topic or a script: magazine cut-outs, maps and charts, no camera. A real before and after, and the one line you type in your AI app.",
    "type": "website",
    "url": "/docs/skills/vox-collage/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Vox Collage skill · ReelGen Docs",
    "description": "Vox Collage in ReelGen: A story film from a topic or a script: magazine cut-outs, maps and charts, no camera. A real before and after, and the one line you type in your AI app.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function DocsSkillsVoxCollagePage() {
  return (
    <>
      <style href="s-b947b11f" precedence="default">{".dba[data-astro-cid-zxzrrnrt]{background:var(--ring);border-radius:28px;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;max-width:640px;padding:18px 18px 14px;display:grid;position:relative}.dba[data-astro-cid-zxzrrnrt].small{border-radius:20px;gap:10px;max-width:none;padding:10px 10px 8px}.dba-side[data-astro-cid-zxzrrnrt]{gap:10px;margin:0;display:grid;position:relative}.dba-media[data-astro-cid-zxzrrnrt]{aspect-ratio:9/16;object-fit:cover;cursor:pointer;background:#111;border-radius:18px;width:100%;display:block;box-shadow:0 14px 30px -18px #0f0f0f8c}.small[data-astro-cid-zxzrrnrt] .dba-media[data-astro-cid-zxzrrnrt]{border-radius:12px}.dba-chip[data-astro-cid-zxzrrnrt]{z-index:1;color:#fff;backdrop-filter:blur(6px);background:#0000009e;border-radius:999px;padding:4px 11px;font-size:12px;font-weight:500;position:absolute;top:12px;left:12px}.dba-chip[data-astro-cid-zxzrrnrt].after{background:var(--brand)}.small[data-astro-cid-zxzrrnrt] .dba-chip[data-astro-cid-zxzrrnrt]{padding:3px 8px;font-size:11px;top:7px;left:7px}.dba-side[data-astro-cid-zxzrrnrt] figcaption[data-astro-cid-zxzrrnrt]{color:var(--muted);text-align:center;font-size:13px}.small[data-astro-cid-zxzrrnrt] .dba-side[data-astro-cid-zxzrrnrt] figcaption[data-astro-cid-zxzrrnrt]{font-size:12px}.dba-mark[data-astro-cid-zxzrrnrt]{z-index:2;width:64px;height:64px;box-shadow:0 0 0 6px var(--ring), 0 10px 24px -8px #0f0f0f59;background:#fff;border-radius:50%;place-items:center;display:grid;position:absolute;top:calc(50% - 12px);left:50%;transform:translate(-50%,-50%)}.dba-mark[data-astro-cid-zxzrrnrt] img[data-astro-cid-zxzrrnrt]{object-fit:contain;width:40px;height:40px}.dba-mark[data-astro-cid-zxzrrnrt] svg[data-astro-cid-zxzrrnrt]{background:var(--brand);color:#fff;border-radius:50%;width:22px;height:22px;padding:4px;position:absolute;bottom:2px;right:-10px}.small[data-astro-cid-zxzrrnrt] .dba-mark[data-astro-cid-zxzrrnrt]{width:44px;height:44px;box-shadow:0 0 0 4px var(--ring), 0 8px 18px -8px #0f0f0f59;top:calc(50% - 10px)}.small[data-astro-cid-zxzrrnrt] .dba-mark[data-astro-cid-zxzrrnrt] img[data-astro-cid-zxzrrnrt]{width:28px;height:28px}.small[data-astro-cid-zxzrrnrt] .dba-mark[data-astro-cid-zxzrrnrt] svg[data-astro-cid-zxzrrnrt]{width:18px;height:18px;padding:3px;bottom:0;right:-8px}.dba-prompt[data-astro-cid-zxzrrnrt]{box-shadow:inset 0 0 0 1px var(--line);cursor:default;background:#f1efe9;flex-direction:column;justify-content:center;gap:12px;padding:18px;display:flex}.dba-prompt-label[data-astro-cid-zxzrrnrt],.dba-prompt-note[data-astro-cid-zxzrrnrt]{color:var(--muted);letter-spacing:.04em;text-transform:uppercase;font-size:12px;font-weight:600}.dba-prompt-note[data-astro-cid-zxzrrnrt]{letter-spacing:0;text-transform:none;font-weight:500}.dba-prompt[data-astro-cid-zxzrrnrt] p[data-astro-cid-zxzrrnrt]{color:#e8e8f0;font-family:var(--mono);overflow-wrap:anywhere;background:#0f0f0f;border-radius:12px;margin:0;padding:14px;font-size:13px;line-height:1.55}.dba-prompt[data-astro-cid-zxzrrnrt] p[data-astro-cid-zxzrrnrt] code[data-astro-cid-zxzrrnrt]{color:#9aa4ff;background:0 0;margin-bottom:4px;padding:0;display:block}.small[data-astro-cid-zxzrrnrt] .dba-prompt[data-astro-cid-zxzrrnrt]{gap:8px;padding:10px}.small[data-astro-cid-zxzrrnrt] .dba-prompt[data-astro-cid-zxzrrnrt] p[data-astro-cid-zxzrrnrt]{padding:9px;font-size:11px}.small[data-astro-cid-zxzrrnrt] .dba-prompt-note[data-astro-cid-zxzrrnrt]{display:none}@media (width<=640px){.dba[data-astro-cid-zxzrrnrt]{border-radius:22px;gap:12px;padding:12px 12px 10px}.dba-mark[data-astro-cid-zxzrrnrt]{width:48px;height:48px}.dba-mark[data-astro-cid-zxzrrnrt] img[data-astro-cid-zxzrrnrt]{width:30px;height:30px}}\n.dcs-crumb[data-astro-cid-6obdzn55]{color:inherit;text-decoration:none}.dcs-crumb[data-astro-cid-6obdzn55]:hover{color:var(--brand)}.dsk-note[data-astro-cid-6obdzn55]{color:var(--muted);margin:12px 0 0;font-size:14px}.dsk-scenes[data-astro-cid-6obdzn55]{margin:20px 0 0}.dsk-scenes[data-astro-cid-6obdzn55] img[data-astro-cid-6obdzn55]{border-radius:14px;width:100%;height:auto;display:block}.dsk-scenes[data-astro-cid-6obdzn55] figcaption[data-astro-cid-6obdzn55]{color:var(--muted);margin-top:6px;font-size:13px}.dsk-more[data-astro-cid-6obdzn55]{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:16px;display:grid}.dsk-more[data-astro-cid-6obdzn55] figure[data-astro-cid-6obdzn55]{gap:8px;margin:0;display:grid}.dsk-more[data-astro-cid-6obdzn55] figure[data-astro-cid-6obdzn55]>figcaption[data-astro-cid-6obdzn55]{color:var(--ink);font-size:14px;font-weight:500}@media (width<=640px){.dsk-more[data-astro-cid-6obdzn55]{grid-template-columns:1fr}}.dsk-features[data-astro-cid-6obdzn55]{color:var(--muted);gap:10px;margin:0;padding-left:20px;font-size:15px;line-height:1.55;display:grid}.dsk-features[data-astro-cid-6obdzn55] strong[data-astro-cid-6obdzn55]{color:var(--ink);font-weight:500}.dsk-next[data-astro-cid-6obdzn55]{color:var(--muted);margin-top:28px;font-size:15px}\n"}</style>
      <DocsHeader />
      <div className="dcs">
        <nav className="dcs-side" aria-label="Docs">
          <a href="/docs/" className="dcs-link">
            Overview
          </a>
          <span className="dcs-group">
            Tutorial
          </span>
          <a href="/docs/tutorial/editor/" className="dcs-link">
            1. The editor
          </a>
          <a href="/docs/tutorial/mcp/" className="dcs-link">
            2. The MCP in your AI app
          </a>
          <span className="dcs-group">
            Add it to
          </span>
          <a href="/docs/claude-code/" className="dcs-link">
            <img src={m("/docs-logos/claude.png")} alt="" width="18" height="18" />
            Claude Code
          </a>
          <a href="/docs/claude-desktop/" className="dcs-link">
            <img src={m("/docs-logos/claude.png")} alt="" width="18" height="18" />
            Claude Desktop
          </a>
          <a href="/docs/codex/" className="dcs-link">
            <img src={m("/docs-logos/codex.png")} alt="" width="18" height="18" />
            Codex (ChatGPT)
          </a>
          <a href="/docs/opencode/" className="dcs-link">
            <img src={m("/docs-logos/opencode.png")} alt="" width="18" height="18" />
            OpenCode
          </a>
          <a href="/docs/antigravity/" className="dcs-link">
            <img src={m("/docs-logos/antigravity.png")} alt="" width="18" height="18" />
            Antigravity
          </a>
          <span className="dcs-group">
            Skills
          </span>
          <a href="/docs/skills/" className="dcs-link">
            <img className="dcs-mascot" src={m("/logo.webp")} alt="" width="22" height="22" />
            All 9 skills
          </a>
          <a href="/docs/skills/billboard/" className="dcs-link">
            <img className="dcs-mascot" src={m("/docs-skills/mascots/billboard.webp")} alt="" width="22" height="22" />
            Billboard
          </a>
          <a href="/docs/skills/layercut/" className="dcs-link">
            <img className="dcs-mascot" src={m("/docs-skills/mascots/layercut.webp")} alt="" width="22" height="22" />
            Layercut
          </a>
          <a href="/docs/skills/spiral/" className="dcs-link">
            <img className="dcs-mascot" src={m("/docs-skills/mascots/spiral.webp")} alt="" width="22" height="22" />
            Spiral
          </a>
          <a href="/docs/skills/vox-collage/" className="dcs-link on" aria-current="page">
            <img className="dcs-mascot" src={m("/docs-skills/mascots/vox-collage.webp")} alt="" width="22" height="22" />
            Vox Collage
          </a>
          <a href="/docs/skills/eclipse/" className="dcs-link">
            <img className="dcs-mascot" src={m("/docs-skills/mascots/eclipse.webp")} alt="" width="22" height="22" />
            Eclipse
          </a>
          <a href="/docs/skills/explainer/" className="dcs-link">
            <img className="dcs-mascot" src={m("/docs-skills/mascots/explainer.webp")} alt="" width="22" height="22" />
            Explainer
          </a>
          <a href="/docs/skills/wine/" className="dcs-link">
            <img className="dcs-mascot" src={m("/docs-skills/mascots/wine.webp")} alt="" width="22" height="22" />
            Wine
          </a>
          <a href="/docs/skills/aurora/" className="dcs-link">
            <img className="dcs-mascot" src={m("/docs-skills/mascots/aurora.webp")} alt="" width="22" height="22" />
            Aurora
          </a>
          <a href="/docs/skills/retro/" className="dcs-link">
            <img className="dcs-mascot" src={m("/docs-skills/mascots/retro.webp")} alt="" width="22" height="22" />
            Retro
          </a>
          <span className="dcs-group">
            Guides
          </span>
          <a href="/docs/clone/" className="dcs-link">
            Clone your influencer
          </a>
          <span className="dcs-group">
            Help
          </span>
          <a href="/docs/#troubleshooting" className="dcs-link">
            Troubleshooting
          </a>
          <a href="/docs/#uninstall" className="dcs-link">
            Uninstall
          </a>
        </nav>
        <main className="dcs-main">
          <p className="k-label" data-astro-cid-6obdzn55="">
            <a href="/docs/" className="dcs-crumb" data-astro-cid-6obdzn55="">
              Docs
            </a>
            {" "}/{" "}
            <a href="/docs/skills/" className="dcs-crumb" data-astro-cid-6obdzn55="">
              Skills
            </a>
            {" "}/ Vox Collage
          </p>
          <h1 data-astro-cid-6obdzn55="">
            Vox Collage
          </h1>
          <p className="dcs-lead" data-astro-cid-6obdzn55="">
            A story film from a topic or a script: magazine cut-outs, maps and charts, no camera.
          </p>
          <h2 data-astro-cid-6obdzn55="">
            Before and after
          </h2>
          <div className="dba" data-astro-cid-zxzrrnrt="">
            <figure className="dba-side" data-astro-cid-zxzrrnrt="">
              <span className="dba-chip" data-astro-cid-zxzrrnrt="">
                Before
              </span>
              <div className="dba-media dba-prompt" data-astro-cid-zxzrrnrt="">
                <span className="dba-prompt-label" data-astro-cid-zxzrrnrt="">
                  You type
                </span>
                <p data-astro-cid-zxzrrnrt="">
                  <code data-astro-cid-zxzrrnrt="">
                    {"/reelgen-vox-collage"}
                  </code>
                  How the Empire State Building was built in 410 days
                </p>
                <span className="dba-prompt-note" data-astro-cid-zxzrrnrt="">
                  No camera, no footage.
                </span>
              </div>
              <figcaption data-astro-cid-zxzrrnrt="">
                A topic
              </figcaption>
            </figure>
            <span className="dba-mark" aria-hidden="true" data-astro-cid-zxzrrnrt="">
              <img src={m("/logo.webp")} alt="" width="40" height="40" data-astro-cid-zxzrrnrt="" />
              <svg viewBox="0 0 16 16" data-astro-cid-zxzrrnrt="">
                <path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" data-astro-cid-zxzrrnrt="" />
              </svg>
            </span>
            <figure className="dba-side" data-astro-cid-zxzrrnrt="">
              <span className="dba-chip after" data-astro-cid-zxzrrnrt="">
                After
              </span>
              <video className="dba-media" src={m("/compare/after-vox-collage.mp4?v=27")} poster={m("/compare/after-vox-collage.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The Vox Collage video" data-astro-cid-zxzrrnrt="" data-muted=""></video>
              <figcaption data-astro-cid-zxzrrnrt="">
                Vox Collage · 0:39
              </figcaption>
            </figure>
          </div>
          <p className="dsk-note" data-astro-cid-6obdzn55="">
            The film on the right was made from the one line on the left.
          </p>
          <figure className="dsk-scenes" data-astro-cid-6obdzn55="">
            <img src={m("/docs-skills/vox-collage-scenes.jpg")} alt="Six scenes from the film: a city that builds itself, a map, a race of towers on a ruler, a city map with a pin, 1929 and a train route" loading="lazy" width="1600" height="474" data-astro-cid-6obdzn55="" />
            <figcaption data-astro-cid-6obdzn55="">
              Six of its scenes.
            </figcaption>
          </figure>
          <h2 data-astro-cid-6obdzn55="">
            More examples
          </h2>
          <p className="dsk-note" data-astro-cid-6obdzn55="">
            Another film, made the same way from one line.
          </p>
          <div className="dsk-more" data-astro-cid-6obdzn55="">
            <figure data-astro-cid-6obdzn55="">
              <figcaption data-astro-cid-6obdzn55="">
                Another topic: the Burj Khalifa
              </figcaption>
              <div className="dba small" data-astro-cid-zxzrrnrt="">
                <figure className="dba-side" data-astro-cid-zxzrrnrt="">
                  <span className="dba-chip" data-astro-cid-zxzrrnrt="">
                    Before
                  </span>
                  <div className="dba-media dba-prompt" data-astro-cid-zxzrrnrt="">
                    <span className="dba-prompt-label" data-astro-cid-zxzrrnrt="">
                      You type
                    </span>
                    <p data-astro-cid-zxzrrnrt="">
                      <code data-astro-cid-zxzrrnrt="">
                        {"/reelgen-vox-collage"}
                      </code>
                      How the Burj Khalifa became the tallest building on Earth
                    </p>
                    <span className="dba-prompt-note" data-astro-cid-zxzrrnrt="">
                      No camera, no footage.
                    </span>
                  </div>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    A topic
                  </figcaption>
                </figure>
                <span className="dba-mark" aria-hidden="true" data-astro-cid-zxzrrnrt="">
                  <img src={m("/logo.webp")} alt="" width="40" height="40" data-astro-cid-zxzrrnrt="" />
                  <svg viewBox="0 0 16 16" data-astro-cid-zxzrrnrt="">
                    <path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" data-astro-cid-zxzrrnrt="" />
                  </svg>
                </span>
                <figure className="dba-side" data-astro-cid-zxzrrnrt="">
                  <span className="dba-chip after" data-astro-cid-zxzrrnrt="">
                    After
                  </span>
                  <video className="dba-media" src={m("/docs-skills/vox-burj.mp4?v=27")} poster={m("/docs-skills/vox-burj.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The Vox Collage video" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Vox Collage · 0:15
                  </figcaption>
                </figure>
              </div>
            </figure>
          </div>
          <h2 data-astro-cid-6obdzn55="">
            Make one
          </h2>
          <ol className="dcs-steps" data-astro-cid-6obdzn55="">
            <li className="dcs-step" data-astro-cid-6obdzn55="">
              <div className="dcs-step-body" data-astro-cid-6obdzn55="">
                <h3 data-astro-cid-6obdzn55="">
                  Give it a topic or your script
                </h3>
                <p data-astro-cid-6obdzn55="">
                  In a new chat in your AI app, type the skill and your topic, or paste your script. No camera needed.
                </p>
                <div className="dc-code">
                  <p className="dc-where">
                    In your AI app
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"/reelgen-vox-collage How the Empire State Building was built in 410 days"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy="/reelgen-vox-collage How the Empire State Building was built in 410 days" aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
                <p data-astro-cid-6obdzn55="">
                  Or in plain words:{" "}
                  <code data-astro-cid-6obdzn55="">
                    {"Make a Vox Collage film about how the Empire State Building was built in 410 days"}
                  </code>
                </p>
              </div>
            </li>
            <li className="dcs-step" data-astro-cid-6obdzn55="">
              <div className="dcs-step-body" data-astro-cid-6obdzn55="">
                <h3 data-astro-cid-6obdzn55="">
                  Answer its one question
                </h3>
                <p data-astro-cid-6obdzn55="">
                  It splits your story into 8 to 12 scenes and shows you the plan (one fact, one scene, one big word each), then stills of every scene. Say yes and it makes the film.
                </p>
              </div>
            </li>
            <li className="dcs-step" data-astro-cid-6obdzn55="">
              <div className="dcs-step-body" data-astro-cid-6obdzn55="">
                <h3 data-astro-cid-6obdzn55="">
                  Get the video
                </h3>
                <p data-astro-cid-6obdzn55="">
                  The MP4 is saved in Movies/ReelGen (Videos\ReelGen on Windows). Want a change? Say it in plain words and it edits the same project.
                </p>
              </div>
            </li>
          </ol>
          <h2 data-astro-cid-6obdzn55="">
            What you get
          </h2>
          <ul className="dsk-features" data-astro-cid-6obdzn55="">
            <li data-astro-cid-6obdzn55="">
              <strong data-astro-cid-6obdzn55="">
                A world that builds itself.
              </strong>
              {" "}A paper city with a skyline, a street, drifting clouds, a plane and a car, and your story's main object rising in the middle.
            </li>
            <li data-astro-cid-6obdzn55="">
              <strong data-astro-cid-6obdzn55="">
                Maps that travel.
              </strong>
              {" "}The camera flies along a dashed arc across a vintage map. Other map scenes drop a pin on a city map or run a train along a real route.
            </li>
            <li data-astro-cid-6obdzn55="">
              <strong data-astro-cid-6obdzn55="">
                Charts made of cut-outs.
              </strong>
              {" "}Pieces grow on a ruler while the numbers count up and the winner is circled. Also a price line, a ring that fills and a grid of people.
            </li>
            <li data-astro-cid-6obdzn55="">
              <strong data-astro-cid-6obdzn55="">
                Watch it grow.
              </strong>
              {" "}The camera rides up as the object grows, a counter runs and calendar pages fly off.
            </li>
            <li data-astro-cid-6obdzn55="">
              <strong data-astro-cid-6obdzn55="">
                Proof on paper.
              </strong>
              {" "}A newspaper lands on the desk, a press camera flashes and a stamp hits.
            </li>
            <li data-astro-cid-6obdzn55="">
              <strong data-astro-cid-6obdzn55="">
                Dusk and dawn.
              </strong>
              {" "}Dusk falls for the twist, the accent word turns cream and a small pie chart tells it. The film ends at dawn with a timeline.
            </li>
          </ul>
          <p className="dsk-next" data-astro-cid-6obdzn55="">
            More on the{" "}
            <a href="/vox-collage/" data-astro-cid-6obdzn55="">
              Vox Collage page
            </a>
            . Next skill:{" "}
            <a href="/docs/skills/eclipse/" data-astro-cid-6obdzn55="">
              Eclipse
            </a>
            .
          </p>
          <p className="dcs-ask">
            Stuck? Email{" "}
            <a href="mailto:contact@reelgenai.com">
              contact@reelgenai.com
            </a>
            {" "}with what your AI app said.
          </p>
        </main>
      </div>
      <SiteFooter />
      <PageScripts names={["docsVideos","docsOs"]} />
    </>
  );
}
