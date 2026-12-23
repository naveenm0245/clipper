import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import DocsHeader from "@/components/site/DocsHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Tutorial 2: ReelGen in your AI app (MCP) · ReelGen Docs",
  "description": "Use ReelGen from Claude Code, Claude Desktop, Codex, OpenCode or Antigravity, step by step with screenshots: install the MCP, approve it, check it is connected, ask for a Layercut short and get the finished video.",
  "alternates": {
    "canonical": "/docs/tutorial/mcp/"
  },
  "openGraph": {
    "title": "Tutorial 2: ReelGen in your AI app (MCP) · ReelGen Docs",
    "description": "Use ReelGen from Claude Code, Claude Desktop, Codex, OpenCode or Antigravity, step by step with screenshots: install the MCP, approve it, check it is connected, ask for a Layercut short and get the finished video.",
    "type": "website",
    "url": "/docs/tutorial/mcp/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Tutorial 2: ReelGen in your AI app (MCP) · ReelGen Docs",
    "description": "Use ReelGen from Claude Code, Claude Desktop, Codex, OpenCode or Antigravity, step by step with screenshots: install the MCP, approve it, check it is connected, ask for a Layercut short and get the finished video.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function DocsTutorialMcpPage() {
  return (
    <>
      <style href="s-11f11cd6" precedence="default">{".dcs-crumb[data-astro-cid-gbsbrqnd]{color:inherit;text-decoration:none}.dcs-crumb[data-astro-cid-gbsbrqnd]:hover{color:var(--brand)}.dcs-next[data-astro-cid-gbsbrqnd]{color:var(--muted);margin:0 0 8px;font-size:15px}\n.dba[data-astro-cid-zxzrrnrt]{background:var(--ring);border-radius:28px;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;max-width:640px;padding:18px 18px 14px;display:grid;position:relative}.dba[data-astro-cid-zxzrrnrt].small{border-radius:20px;gap:10px;max-width:none;padding:10px 10px 8px}.dba-side[data-astro-cid-zxzrrnrt]{gap:10px;margin:0;display:grid;position:relative}.dba-media[data-astro-cid-zxzrrnrt]{aspect-ratio:9/16;object-fit:cover;cursor:pointer;background:#111;border-radius:18px;width:100%;display:block;box-shadow:0 14px 30px -18px #0f0f0f8c}.small[data-astro-cid-zxzrrnrt] .dba-media[data-astro-cid-zxzrrnrt]{border-radius:12px}.dba-chip[data-astro-cid-zxzrrnrt]{z-index:1;color:#fff;backdrop-filter:blur(6px);background:#0000009e;border-radius:999px;padding:4px 11px;font-size:12px;font-weight:500;position:absolute;top:12px;left:12px}.dba-chip[data-astro-cid-zxzrrnrt].after{background:var(--brand)}.small[data-astro-cid-zxzrrnrt] .dba-chip[data-astro-cid-zxzrrnrt]{padding:3px 8px;font-size:11px;top:7px;left:7px}.dba-side[data-astro-cid-zxzrrnrt] figcaption[data-astro-cid-zxzrrnrt]{color:var(--muted);text-align:center;font-size:13px}.small[data-astro-cid-zxzrrnrt] .dba-side[data-astro-cid-zxzrrnrt] figcaption[data-astro-cid-zxzrrnrt]{font-size:12px}.dba-mark[data-astro-cid-zxzrrnrt]{z-index:2;width:64px;height:64px;box-shadow:0 0 0 6px var(--ring), 0 10px 24px -8px #0f0f0f59;background:#fff;border-radius:50%;place-items:center;display:grid;position:absolute;top:calc(50% - 12px);left:50%;transform:translate(-50%,-50%)}.dba-mark[data-astro-cid-zxzrrnrt] img[data-astro-cid-zxzrrnrt]{object-fit:contain;width:40px;height:40px}.dba-mark[data-astro-cid-zxzrrnrt] svg[data-astro-cid-zxzrrnrt]{background:var(--brand);color:#fff;border-radius:50%;width:22px;height:22px;padding:4px;position:absolute;bottom:2px;right:-10px}.small[data-astro-cid-zxzrrnrt] .dba-mark[data-astro-cid-zxzrrnrt]{width:44px;height:44px;box-shadow:0 0 0 4px var(--ring), 0 8px 18px -8px #0f0f0f59;top:calc(50% - 10px)}.small[data-astro-cid-zxzrrnrt] .dba-mark[data-astro-cid-zxzrrnrt] img[data-astro-cid-zxzrrnrt]{width:28px;height:28px}.small[data-astro-cid-zxzrrnrt] .dba-mark[data-astro-cid-zxzrrnrt] svg[data-astro-cid-zxzrrnrt]{width:18px;height:18px;padding:3px;bottom:0;right:-8px}.dba-prompt[data-astro-cid-zxzrrnrt]{box-shadow:inset 0 0 0 1px var(--line);cursor:default;background:#f1efe9;flex-direction:column;justify-content:center;gap:12px;padding:18px;display:flex}.dba-prompt-label[data-astro-cid-zxzrrnrt],.dba-prompt-note[data-astro-cid-zxzrrnrt]{color:var(--muted);letter-spacing:.04em;text-transform:uppercase;font-size:12px;font-weight:600}.dba-prompt-note[data-astro-cid-zxzrrnrt]{letter-spacing:0;text-transform:none;font-weight:500}.dba-prompt[data-astro-cid-zxzrrnrt] p[data-astro-cid-zxzrrnrt]{color:#e8e8f0;font-family:var(--mono);overflow-wrap:anywhere;background:#0f0f0f;border-radius:12px;margin:0;padding:14px;font-size:13px;line-height:1.55}.dba-prompt[data-astro-cid-zxzrrnrt] p[data-astro-cid-zxzrrnrt] code[data-astro-cid-zxzrrnrt]{color:#9aa4ff;background:0 0;margin-bottom:4px;padding:0;display:block}.small[data-astro-cid-zxzrrnrt] .dba-prompt[data-astro-cid-zxzrrnrt]{gap:8px;padding:10px}.small[data-astro-cid-zxzrrnrt] .dba-prompt[data-astro-cid-zxzrrnrt] p[data-astro-cid-zxzrrnrt]{padding:9px;font-size:11px}.small[data-astro-cid-zxzrrnrt] .dba-prompt-note[data-astro-cid-zxzrrnrt]{display:none}@media (width<=640px){.dba[data-astro-cid-zxzrrnrt]{border-radius:22px;gap:12px;padding:12px 12px 10px}.dba-mark[data-astro-cid-zxzrrnrt]{width:48px;height:48px}.dba-mark[data-astro-cid-zxzrrnrt] img[data-astro-cid-zxzrrnrt]{width:30px;height:30px}}\n"}</style>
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
          <a href="/docs/tutorial/mcp/" className="dcs-link on" aria-current="page">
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
          <a href="/docs/skills/vox-collage/" className="dcs-link">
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
          <p className="k-label" data-astro-cid-gbsbrqnd="">
            <a href="/docs/" className="dcs-crumb" data-astro-cid-gbsbrqnd="">
              Docs
            </a>
            {" "}/ Tutorial / The MCP
          </p>
          <h1 data-astro-cid-gbsbrqnd="">
            Tutorial 2: ReelGen in your AI app
          </h1>
          <p className="dcs-next" data-astro-cid-gbsbrqnd="">
            Part 1:{" "}
            <a href="/docs/tutorial/editor/" data-astro-cid-gbsbrqnd="">
              the ReelGen editor
            </a>
            .
          </p>
          <p className="dcs-lead" data-astro-cid-gbsbrqnd="">
            The ReelGen MCP gives your AI app video editing tools. You chat, it edits: no editor window, no timeline to learn. This walks through a real run, from install to the finished short.
          </p>
          <h2 data-astro-cid-gbsbrqnd="">
            Set it up once
          </h2>
          <ol className="dcs-steps">
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Run the installer
                </h3>
                <p>
                  Paste the line into your AI agent (Claude Code, Codex, OpenCode or Antigravity) and it installs ReelGen for you, or run it yourself in Terminal (Mac) or PowerShell (Windows). It takes a minute and needs no admin rights.
                </p>
                <div className="dc-code">
                  <p className="dc-where">
                    In your AI agent
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"Read https://reelgenai.com/mcp to install ReelGen MCP"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy="Read https://reelgenai.com/mcp to install ReelGen MCP" aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Approve it in your browser
                </h3>
                <p>
                  The installer opens this page on reelgenai.com. Log in with the Google account you bought ReelGen with and click{" "}
                  <strong>
                    Approve install
                  </strong>
                  . The installer carries on by itself: it downloads ReelGen MCP and adds it to every AI app on your computer.
                </p>
                <figure className="dcs-shot">
                  <a href={m("/docs-tutorial/mcp-approve.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/mcp-approve.webp")} alt="The Approve this install page on reelgenai.com, with a Log in button" width="1600" height="800" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Check it is connected
                </h3>
                <p>
                  In Claude Code, run this in a terminal.{" "}
                  <strong>
                    Status: ✔ Connected
                  </strong>
                  {" "}means your AI app can use ReelGen. Other apps have their own check: see{" "}
                  <a href="/docs/">
                    your app's page
                  </a>
                  .
                </p>
                <div className="dc-code">
                  <p className="dc-where">
                    Terminal or PowerShell
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"claude mcp get reelgen"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy="claude mcp get reelgen" aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
                <figure className="dcs-shot">
                  <a href={m("/docs-tutorial/mcp-connected.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/mcp-connected.webp")} alt="claude mcp get reelgen showing Status: Connected" width="1600" height="434" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
          </ol>
          <h2 data-astro-cid-gbsbrqnd="">
            Make a short
          </h2>
          <ol className="dcs-steps">
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Start a new chat and give it your clip
                </h3>
                <p>
                  Open a new chat (apps load new tools only at the start of one) and ask in plain words, with the path to your video. Use a skill command such as{" "}
                  <code>
                    {"/reelgen-layercut"}
                  </code>
                  , or name the style in your sentence. Say whether to cut the pauses first; if you don't, it asks you once.
                </p>
                <div className="dc-code">
                  <p className="dc-where">
                    In Claude Code
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"/reelgen-layercut ~/Desktop/podcast.mp4 cut the pauses first"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy="/reelgen-layercut ~/Desktop/podcast.mp4 cut the pauses first" aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Let it work
                </h3>
                <p>
                  Your AI app calls the ReelGen tools one after another: it makes a project, imports your clip, reads your words, cuts the pauses, builds the motion graphics, then looks at stills of the result to check its own work. You see each step as it happens. Nothing opens on screen and your footage stays on your computer.
                </p>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Get your video
                </h3>
                <p>
                  When it is done it exports the MP4 and tells you where it is:{" "}
                  <strong>
                    Movies/ReelGen
                  </strong>
                  {" "}on Mac,{" "}
                  <strong>
                    Videos\ReelGen
                  </strong>
                  {" "}on Windows. This run saved{" "}
                  <code>
                    {"Movies/ReelGen/founder-advice-layercut.mp4"}
                  </code>
                  : 1080×1920, 7.7 seconds, with sound effects and music under the voice. Play it below.
                </p>
                <figure className="dcs-shot">
                  <a href={m("/docs-tutorial/mcp-result.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/mcp-result.webp")} alt="Frames from the finished short: FOUNDER and PODCAST behind the speaker's head, a typing search bar, a DO IT scene and FIGURE IT OUT rows" width="2000" height="738" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
          </ol>
          <h2 id="result" data-astro-cid-gbsbrqnd="">
            The result
          </h2>
          <p className="dcs-lead" data-astro-cid-gbsbrqnd="">
            The raw clip went in; this came out. Tap a video to hear it.
          </p>
          <div className="dba" data-astro-cid-zxzrrnrt="">
            <figure className="dba-side" data-astro-cid-zxzrrnrt="">
              <span className="dba-chip" data-astro-cid-zxzrrnrt="">
                Before
              </span>
              <video className="dba-media" src={m("/docs-tutorial/mcp-before.mp4?v=27")} poster={m("/docs-tutorial/mcp-before.webp?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The raw clip" data-astro-cid-zxzrrnrt="" data-muted=""></video>
              <figcaption data-astro-cid-zxzrrnrt="">
                Raw clip · 0:10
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
              <video className="dba-media" src={m("/docs-tutorial/mcp-after.mp4?v=27")} poster={m("/docs-tutorial/mcp-after.webp?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The Layercut video" data-astro-cid-zxzrrnrt="" data-muted=""></video>
              <figcaption data-astro-cid-zxzrrnrt="">
                Layercut · 0:07
              </figcaption>
            </figure>
          </div>
          <h2 data-astro-cid-gbsbrqnd="">
            Keep editing
          </h2>
          <ol className="dcs-steps">
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Change anything by asking
                </h3>
                <p>
                  Keep talking in the same chat. ReelGen remembers the project, so small changes take seconds.
                </p>
                <div className="dc-code">
                  <p className="dc-where">
                    In the chat
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"Make the big word bigger, use the Cyan Slide captions and export again"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy="Make the big word bigger, use the Cyan Slide captions and export again" aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </li>
          </ol>
          <h2 data-astro-cid-gbsbrqnd="">
            Go further
          </h2>
          <ol className="dcs-steps">
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Edit like a creator you love
                </h3>
                <p>
                  Give your AI app a creator's Instagram or YouTube profile and every edit follows their style.{" "}
                  <a href="/docs/clone/">
                    How cloning works
                  </a>
                  .
                </p>
                <div className="dc-code">
                  <p className="dc-where">
                    In your AI app
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"Clone the editing style of instagram.com/creatorname"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy="Clone the editing style of instagram.com/creatorname" aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Try every skill
                </h3>
                <p>
                  Nine styles, from Layercut to Vox Collage (which needs only a topic, no clip).{" "}
                  <a href="/docs/skills/">
                    See each one's before and after
                  </a>
                  .
                </p>
              </div>
            </li>
          </ol>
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
