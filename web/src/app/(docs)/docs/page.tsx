import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import DocsHeader from "@/components/site/DocsHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Add ReelGen to your AI app · ReelGen Docs",
  "description": "Docs for the ReelGen MCP: install it with one line on Mac or Windows, add it to Claude Code, Claude Desktop, Codex, OpenCode or Antigravity, make your first short, and fix common problems.",
  "alternates": {
    "canonical": "/docs/"
  },
  "openGraph": {
    "title": "Add ReelGen to your AI app · ReelGen Docs",
    "description": "Docs for the ReelGen MCP: install it with one line on Mac or Windows, add it to Claude Code, Claude Desktop, Codex, OpenCode or Antigravity, make your first short, and fix common problems.",
    "type": "website",
    "url": "/docs/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Add ReelGen to your AI app · ReelGen Docs",
    "description": "Docs for the ReelGen MCP: install it with one line on Mac or Windows, add it to Claude Code, Claude Desktop, Codex, OpenCode or Antigravity, make your first short, and fix common problems.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function DocsPage() {
  return (
    <>
      <style href="s-bf51d143" precedence="default">{".dcs-tuts[data-astro-cid-avn6we46]{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:8px;display:grid}.dcs-tut[data-astro-cid-avn6we46]{box-shadow:0 0 0 1px var(--line);color:var(--ink);background:#fff;border-radius:16px;text-decoration:none;transition:box-shadow .2s;display:grid;overflow:hidden}.dcs-tut[data-astro-cid-avn6we46]:hover{box-shadow:0 0 0 1px var(--brand), 0 6px 18px #444ce71a}.dcs-tut[data-astro-cid-avn6we46] img[data-astro-cid-avn6we46]{aspect-ratio:16/10;object-fit:cover;object-position:top left;background:#111;width:100%;height:auto;display:block}.dcs-tut[data-astro-cid-avn6we46] span[data-astro-cid-avn6we46]{color:var(--muted);gap:3px;padding:14px 16px 16px;font-size:13px;line-height:1.45;display:grid}.dcs-tut[data-astro-cid-avn6we46] strong[data-astro-cid-avn6we46]{color:var(--ink);font-size:16px;font-weight:500}.dcs-apps[data-astro-cid-avn6we46]{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;display:grid}.dcs-app[data-astro-cid-avn6we46]{box-shadow:0 0 0 1px var(--line);color:var(--ink);background:#fff;border-radius:16px;grid-template-columns:40px minmax(0,1fr) auto;align-items:center;gap:14px;padding:16px;text-decoration:none;transition:box-shadow .2s;display:grid}.dcs-app[data-astro-cid-avn6we46]:hover{box-shadow:0 0 0 1px var(--brand), 0 6px 18px #444ce71a}.dcs-app-mark[data-astro-cid-avn6we46]{object-fit:contain;width:40px;height:40px}.dcs-app-text[data-astro-cid-avn6we46]{gap:2px;min-width:0;display:grid}.dcs-app-text[data-astro-cid-avn6we46] strong[data-astro-cid-avn6we46]{font-size:16px;font-weight:500}.dcs-app-text[data-astro-cid-avn6we46] span[data-astro-cid-avn6we46]{color:var(--muted);font-size:13px;line-height:1.4}.dcs-app-go[data-astro-cid-avn6we46]{color:var(--muted)}@media (width<=640px){.dcs-tuts[data-astro-cid-avn6we46],.dcs-apps[data-astro-cid-avn6we46]{grid-template-columns:1fr}}\n"}</style>
      <DocsHeader />
      <div className="dcs">
        <nav className="dcs-side" aria-label="Docs">
          <a href="/docs/" className="dcs-link on" aria-current="page">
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
          <div className="dcs-os" role="group" aria-label="Your computer">
            <button type="button" data-set-os="mac">
              Mac
            </button>
            <button type="button" data-set-os="win">
              Windows
            </button>
          </div>
          <p className="k-label" data-astro-cid-avn6we46="">
            Docs
          </p>
          <h1 data-astro-cid-avn6we46="">
            Add ReelGen to your AI app
          </h1>
          <p className="dcs-lead" data-astro-cid-avn6we46="">
            ReelGen is an MCP: it gives your AI app video editing tools and 9 reel skills, and turns your raw clip into a finished short on your computer. It runs in the background when your AI app calls it. Install it once, and it works in Claude Code, Claude Desktop, Codex, OpenCode and Antigravity.
          </p>
          <div className="dcs-tuts" data-astro-cid-avn6we46="">
            <a className="dcs-tut" href="/docs/tutorial/editor/" data-astro-cid-avn6we46="">
              <img src={m("/docs-tutorial/editor-tour.webp")} alt="" width="1800" height="1126" loading="lazy" data-astro-cid-avn6we46="" />
              <span data-astro-cid-avn6we46="">
                <strong data-astro-cid-avn6we46="">
                  Tutorial 1: the editor
                </strong>
                Add footage, ask the AI to edit, captions, music, export.
              </span>
            </a>
            <a className="dcs-tut" href="/docs/tutorial/mcp/" data-astro-cid-avn6we46="">
              <img src={m("/docs-tutorial/mcp-result.webp")} alt="" width="2000" height="739" loading="lazy" data-astro-cid-avn6we46="" />
              <span data-astro-cid-avn6we46="">
                <strong data-astro-cid-avn6we46="">
                  Tutorial 2: the MCP in your AI app
                </strong>
                Install, approve, ask Claude for a short, get the video.
              </span>
            </a>
          </div>
          <h2 data-astro-cid-avn6we46="">
            1. Install the ReelGen MCP
          </h2>
          <ol className="dcs-steps" data-astro-cid-avn6we46="">
            <li className="dcs-step" data-astro-cid-avn6we46="">
              <div className="dcs-step-body" data-astro-cid-avn6we46="">
                <h3 data-astro-cid-avn6we46="">
                  Paste one line into your AI agent
                </h3>
                <p data-astro-cid-avn6we46="">
                  In Claude Code, Codex, OpenCode or Antigravity. It runs the installer for you.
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
            <li className="dcs-step" data-astro-cid-avn6we46="">
              <div className="dcs-step-body" data-astro-cid-avn6we46="">
                <h3 data-astro-cid-avn6we46="">
                  Or run the installer yourself
                </h3>
                <p data-astro-cid-avn6we46="">
                  macOS 12 or later (Apple silicon or Intel), or Windows 10 or 11 (64-bit). No admin needed.
                </p>
                <div className="dc-code" data-os-only="mac">
                  <p className="dc-where">
                    Terminal
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"curl -fsSL https://reelgenai.com/install-mcp.sh | bash"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy="curl -fsSL https://reelgenai.com/install-mcp.sh | bash" aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
                <div className="dc-code" data-os-only="win">
                  <p className="dc-where">
                    PowerShell
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"irm https://reelgenai.com/install-mcp.ps1 | iex"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy="irm https://reelgenai.com/install-mcp.ps1 | iex" aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </li>
            <li className="dcs-step" data-astro-cid-avn6we46="">
              <div className="dcs-step-body" data-astro-cid-avn6we46="">
                <h3 data-astro-cid-avn6we46="">
                  Approve it in the browser
                </h3>
                <p data-astro-cid-avn6we46="">
                  The installer opens reelgenai.com: sign in with the Google account you bought ReelGen Lifetime with and click Approve. It then downloads ReelGen MCP (about 320 MB) into your user folder and adds it to every AI app it finds. No Lifetime yet?{" "}
                  <a href="/#pricing" data-astro-cid-avn6we46="">
                    Get it here
                  </a>
                  .
                </p>
              </div>
            </li>
          </ol>
          <h2 data-astro-cid-avn6we46="">
            2. Open your AI app
          </h2>
          <p className="dcs-lead" data-astro-cid-avn6we46="">
            The installer already added ReelGen to the apps on your computer. Each page shows how to check it, add it by hand if needed, and make your first short.
          </p>
          <div className="dcs-apps" data-astro-cid-avn6we46="">
            <a className="dcs-app" href="/docs/claude-code/" data-astro-cid-avn6we46="">
              <img className="dcs-app-mark" src={m("/docs-logos/claude.png")} alt="" width="40" height="40" data-astro-cid-avn6we46="" />
              <span className="dcs-app-text" data-astro-cid-avn6we46="">
                <strong data-astro-cid-avn6we46="">
                  Claude Code
                </strong>
                <span data-astro-cid-avn6we46="">
                  Terminal, VS Code, JetBrains and the Code tab in Claude
                </span>
              </span>
              <span className="dcs-app-go" aria-hidden="true" data-astro-cid-avn6we46="">
                →
              </span>
            </a>
            <a className="dcs-app" href="/docs/claude-desktop/" data-astro-cid-avn6we46="">
              <img className="dcs-app-mark" src={m("/docs-logos/claude.png")} alt="" width="40" height="40" data-astro-cid-avn6we46="" />
              <span className="dcs-app-text" data-astro-cid-avn6we46="">
                <strong data-astro-cid-avn6we46="">
                  Claude Desktop
                </strong>
                <span data-astro-cid-avn6we46="">
                  The Claude app for Mac and Windows, in a normal chat
                </span>
              </span>
              <span className="dcs-app-go" aria-hidden="true" data-astro-cid-avn6we46="">
                →
              </span>
            </a>
            <a className="dcs-app" href="/docs/codex/" data-astro-cid-avn6we46="">
              <img className="dcs-app-mark" src={m("/docs-logos/codex.png")} alt="" width="40" height="40" data-astro-cid-avn6we46="" />
              <span className="dcs-app-text" data-astro-cid-avn6we46="">
                <strong data-astro-cid-avn6we46="">
                  Codex (ChatGPT)
                </strong>
                <span data-astro-cid-avn6we46="">
                  OpenAI Codex: the codex CLI, the IDE extension and the ChatGPT app
                </span>
              </span>
              <span className="dcs-app-go" aria-hidden="true" data-astro-cid-avn6we46="">
                →
              </span>
            </a>
            <a className="dcs-app" href="/docs/opencode/" data-astro-cid-avn6we46="">
              <img className="dcs-app-mark" src={m("/docs-logos/opencode.png")} alt="" width="40" height="40" data-astro-cid-avn6we46="" />
              <span className="dcs-app-text" data-astro-cid-avn6we46="">
                <strong data-astro-cid-avn6we46="">
                  OpenCode
                </strong>
                <span data-astro-cid-avn6we46="">
                  The open-source coding agent for the terminal
                </span>
              </span>
              <span className="dcs-app-go" aria-hidden="true" data-astro-cid-avn6we46="">
                →
              </span>
            </a>
            <a className="dcs-app" href="/docs/antigravity/" data-astro-cid-avn6we46="">
              <img className="dcs-app-mark" src={m("/docs-logos/antigravity.png")} alt="" width="40" height="40" data-astro-cid-avn6we46="" />
              <span className="dcs-app-text" data-astro-cid-avn6we46="">
                <strong data-astro-cid-avn6we46="">
                  Antigravity
                </strong>
                <span data-astro-cid-avn6we46="">
                  Google Antigravity, the IDE and the agy CLI
                </span>
              </span>
              <span className="dcs-app-go" aria-hidden="true" data-astro-cid-avn6we46="">
                →
              </span>
            </a>
          </div>
          <h2 data-astro-cid-avn6we46="">
            3. Make your first short
          </h2>
          <ol className="dcs-steps" data-astro-cid-avn6we46="">
            <li className="dcs-step" data-astro-cid-avn6we46="">
              <div className="dcs-step-body" data-astro-cid-avn6we46="">
                <h3 data-astro-cid-avn6we46="">
                  Start a new chat and give it your clip
                </h3>
                <p data-astro-cid-avn6we46="">
                  Apps load new tools only in a new chat (quit and reopen Claude Desktop and Antigravity). Ask in plain words, or use a skill command. The first time, your AI app opens the browser so you sign in to ReelGen with Google, once.
                </p>
                <div className="dc-code">
                  <p className="dc-where">
                    In your AI app
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"Make my raw clip ~/Desktop/take1.mov into a Layercut short"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy="Make my raw clip ~/Desktop/take1.mov into a Layercut short" aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
                <p data-astro-cid-avn6we46="">
                  The 9 skills:{" "}
                  <code data-astro-cid-avn6we46="">
                    {"/reelgen-layercut"}
                  </code>
                  {" "}
                  <code data-astro-cid-avn6we46="">
                    {"/reelgen-spiral"}
                  </code>
                  {" "}
                  <code data-astro-cid-avn6we46="">
                    {"/reelgen-eclipse"}
                  </code>
                  {" "}
                  <code data-astro-cid-avn6we46="">
                    {"/reelgen-aurora"}
                  </code>
                  {" "}
                  <code data-astro-cid-avn6we46="">
                    {"/reelgen-explainer"}
                  </code>
                  {" "}
                  <code data-astro-cid-avn6we46="">
                    {"/reelgen-retro"}
                  </code>
                  {" "}
                  <code data-astro-cid-avn6we46="">
                    {"/reelgen-billboard"}
                  </code>
                  {" "}
                  <code data-astro-cid-avn6we46="">
                    {"/reelgen-wine"}
                  </code>
                  {" "}
                  <code data-astro-cid-avn6we46="">
                    {"/reelgen-vox-collage"}
                  </code>
                  . Give a video with no style and you get Layercut. The finished MP4 is saved in Movies/ReelGen (Videos\ReelGen on Windows).
                </p>
                <p data-astro-cid-avn6we46="">
                  Vox Collage takes a topic or your script instead of a clip:{" "}
                  <code data-astro-cid-avn6we46="">
                    {"/reelgen-vox-collage How the Empire State Building was built in 410 days"}
                  </code>
                  .{" "}
                  <a href="/docs/skills/" data-astro-cid-avn6we46="">
                    See every skill's before and after
                  </a>
                  .
                </p>
              </div>
            </li>
          </ol>
          <h2 data-astro-cid-avn6we46="">
            4. Clone your influencer
          </h2>
          <ol className="dcs-steps" data-astro-cid-avn6we46="">
            <li className="dcs-step" data-astro-cid-avn6we46="">
              <div className="dcs-step-body" data-astro-cid-avn6we46="">
                <h3 data-astro-cid-avn6we46="">
                  Edit in any creator's style
                </h3>
                <p data-astro-cid-avn6we46="">
                  Give your AI app a creator's Instagram or YouTube profile, or a few reels you love. ReelGen studies their cuts, captions and shots, and every edit after that follows their style.{" "}
                  <a href="/docs/clone/" data-astro-cid-avn6we46="">
                    How it works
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
          </ol>
          <h2 id="troubleshooting" data-astro-cid-avn6we46="">
            Troubleshooting
          </h2>
          <div className="dcs-faq" data-astro-cid-avn6we46="">
            <details data-astro-cid-avn6we46="">
              <summary data-astro-cid-avn6we46="">
                The ReelGen tools don't show up
              </summary>
              <p data-astro-cid-avn6we46="">
                Start a new chat (or quit and reopen Claude Desktop and Antigravity): apps load new tools only at the start. Still missing? Run the setup again; it adds ReelGen to every AI app on the computer and prints one line per app.
                <br />
                Mac (Terminal):{" "}
                <code>
                  {"\"$HOME/Library/Application Support/ReelGen MCP/app/ReelGen MCP.app/Contents/MacOS/ReelGen MCP\" --setup-mcp"}
                </code>
                <br />
                Windows (PowerShell):{" "}
                <code>
                  {"& \"$env:LOCALAPPDATA\\Programs\\ReelGen MCP\\ReelGen MCP.exe\" --setup-mcp"}
                </code>
              </p>
            </details>
            <details data-astro-cid-avn6we46="">
              <summary data-astro-cid-avn6we46="">
                “Signed out. Call sign_in”
              </summary>
              <p data-astro-cid-avn6we46="">
                Normal the first time. Your AI app calls sign_in and your browser opens: sign in with the Google account you bought ReelGen with. Then it carries on by itself.
              </p>
            </details>
            <details data-astro-cid-avn6we46="">
              <summary data-astro-cid-avn6we46="">
                “This account has no ReelGen Lifetime”
              </summary>
              <p data-astro-cid-avn6we46="">
                You signed in with a different Google account from the one you bought with. Ask your AI app to sign in to ReelGen again and pick the right account.
              </p>
            </details>
            <details data-astro-cid-avn6we46="">
              <summary data-astro-cid-avn6we46="">
                It asks for permission at every step
              </summary>
              <p data-astro-cid-avn6we46="">
                Each app has a setting to allow ReelGen' tools once. See the “without asking at every step” part of your app's page; the installer sets it for you.
              </p>
            </details>
            <details data-astro-cid-avn6we46="">
              <summary data-astro-cid-avn6we46="">
                “ReelGen MCP could not start”
              </summary>
              <p data-astro-cid-avn6we46="">
                Run the install command again (it replaces the files and fixes the entries), then start a new chat.
              </p>
            </details>
            <details data-astro-cid-avn6we46="">
              <summary data-astro-cid-avn6we46="">
                An error about images or a multimodal model
              </summary>
              <p data-astro-cid-avn6we46="">
                Your AI app is using a model that cannot see pictures. Switch to one that can (Claude, GPT or Gemini, for example).
              </p>
            </details>
            <details data-astro-cid-avn6we46="">
              <summary data-astro-cid-avn6we46="">
                Where is my video?
              </summary>
              <p data-astro-cid-avn6we46="">
                In Movies/ReelGen on Mac and Videos\ReelGen on Windows. Your AI app also tells you the exact path when the export is done.
              </p>
            </details>
          </div>
          <h2 id="uninstall" data-astro-cid-avn6we46="">
            Uninstall
          </h2>
          <ol className="dcs-steps" data-astro-cid-avn6we46="">
            <li className="dcs-step" data-astro-cid-avn6we46="">
              <div className="dcs-step-body" data-astro-cid-avn6we46="">
                <h3 data-astro-cid-avn6we46="">
                  Remove ReelGen MCP
                </h3>
                <p data-os-only="mac" data-astro-cid-avn6we46="">
                  Delete its folder. Your finished videos in Movies/ReelGen stay.
                </p>
                <p data-os-only="win" data-astro-cid-avn6we46="">
                  Open Settings → Apps → Installed apps, find ReelGen MCP and choose Uninstall. Your finished videos in Videos\ReelGen stay.
                </p>
                <div data-os-only="mac" data-astro-cid-avn6we46="">
                  <div className="dc-code">
                    <p className="dc-where">
                      Terminal
                    </p>
                    <div className="dc-box">
                      <pre>
                        <code>
                          {"rm -rf \"$HOME/Library/Application Support/ReelGen MCP\""}
                        </code>
                      </pre>
                      <button type="button" className="dc-copy" data-copy={"rm -rf \"$HOME/Library/Application Support/ReelGen MCP\""} aria-label="Copy">
                        Copy
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li className="dcs-step" data-astro-cid-avn6we46="">
              <div className="dcs-step-body" data-astro-cid-avn6we46="">
                <h3 data-astro-cid-avn6we46="">
                  Remove it from your AI apps
                </h3>
                <p data-astro-cid-avn6we46="">
                  For Claude Code, Codex and Antigravity, run these (one per app you use). For Claude Desktop and OpenCode, delete the{" "}
                  <code data-astro-cid-avn6we46="">
                    {"reelgen"}
                  </code>
                  {" "}entry from the settings file shown on their pages.
                </p>
                <div className="dc-code">
                  <p className="dc-where">
                    Terminal or PowerShell
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"claude mcp remove reelgen -s user\ncodex mcp remove reelgen\nagy mcp remove reelgen"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy={"claude mcp remove reelgen -s user\ncodex mcp remove reelgen\nagy mcp remove reelgen"} aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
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
      <PageScripts names={["docsOs"]} />
    </>
  );
}
