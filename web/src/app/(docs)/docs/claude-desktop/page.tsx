import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import DocsHeader from "@/components/site/DocsHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Add ReelGen to Claude Desktop · ReelGen Docs",
  "description": "How to add the ReelGen MCP to Claude Desktop on Mac and Windows: the one-line installer, adding it by hand, checking it is connected and making your first short.",
  "alternates": {
    "canonical": "/docs/claude-desktop/"
  },
  "openGraph": {
    "title": "Add ReelGen to Claude Desktop · ReelGen Docs",
    "description": "How to add the ReelGen MCP to Claude Desktop on Mac and Windows: the one-line installer, adding it by hand, checking it is connected and making your first short.",
    "type": "website",
    "url": "/docs/claude-desktop/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Add ReelGen to Claude Desktop · ReelGen Docs",
    "description": "How to add the ReelGen MCP to Claude Desktop on Mac and Windows: the one-line installer, adding it by hand, checking it is connected and making your first short.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function DocsClaudeDesktopPage() {
  return (
    <>
      <style href="s-6ca49ed4" precedence="default">{".dcs-crumb[data-astro-cid-fxxejl6o]{color:inherit;text-decoration:none}.dcs-crumb[data-astro-cid-fxxejl6o]:hover{color:var(--brand)}.dcs-title[data-astro-cid-fxxejl6o]{align-items:center;gap:14px;display:flex}.dcs-title[data-astro-cid-fxxejl6o] img[data-astro-cid-fxxejl6o]{object-fit:contain;flex:none;width:52px;height:52px}@media (width<=640px){.dcs-title[data-astro-cid-fxxejl6o] img[data-astro-cid-fxxejl6o]{width:40px;height:40px}}.dcs-more[data-astro-cid-fxxejl6o]{color:var(--muted);margin-top:16px;font-size:15px}\n"}</style>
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
          <a href="/docs/claude-desktop/" className="dcs-link on" aria-current="page">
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
          <p className="k-label" data-astro-cid-fxxejl6o="">
            <a href="/docs/" className="dcs-crumb" data-astro-cid-fxxejl6o="">
              Docs
            </a>
            {" "}/ Claude Desktop
          </p>
          <h1 className="dcs-title" data-astro-cid-fxxejl6o="">
            <img src={m("/docs-logos/claude.png")} alt="" width="52" height="52" data-astro-cid-fxxejl6o="" />
            <span data-astro-cid-fxxejl6o="">
              Add ReelGen to Claude Desktop
            </span>
          </h1>
          <p className="dcs-lead" data-astro-cid-fxxejl6o="">
            The Claude app for Mac and Windows, in a normal chat. It reads its MCP servers from one settings file.
          </p>
          <h2 data-astro-cid-fxxejl6o="">
            The quick way
          </h2>
          <ol className="dcs-steps" data-astro-cid-fxxejl6o="">
            <li className="dcs-step" data-astro-cid-fxxejl6o="">
              <div className="dcs-step-body" data-astro-cid-fxxejl6o="">
                <h3 data-astro-cid-fxxejl6o="">
                  Run the ReelGen MCP installer
                </h3>
                <p data-astro-cid-fxxejl6o="">
                  It installs the ReelGen MCP and adds it to Claude Desktop and every other AI app on your computer, with the settings below already done. Approve the install in the browser with the Google account you bought ReelGen with. Or paste{" "}
                  <code data-astro-cid-fxxejl6o="">
                    {"Read https://reelgenai.com/mcp to install ReelGen MCP"}
                  </code>
                  {" "}into your AI agent and it runs this for you.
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
          </ol>
          <h2 data-astro-cid-fxxejl6o="">
            Add it by hand
          </h2>
          <p className="dcs-lead" data-astro-cid-fxxejl6o="">
            Only if you installed ReelGen MCP but Claude Desktop doesn't show it, or you prefer to set it up yourself.
          </p>
          <ol className="dcs-steps">
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Open the settings file
                </h3>
                <p>
                  In Claude, open{" "}
                  <strong>
                    Settings → Developer → Edit Config
                  </strong>
                  . It opens{" "}
                  <code>
                    {"claude_desktop_config.json"}
                  </code>
                  {" "}in its folder; open it in any text editor.
                </p>
                <div className="dc-code" data-os-only="mac">
                  <p className="dc-where">
                    The file
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"~/Library/Application Support/Claude/claude_desktop_config.json"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy="~/Library/Application Support/Claude/claude_desktop_config.json" aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
                <div className="dc-code" data-os-only="win">
                  <p className="dc-where">
                    The file
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"%APPDATA%\\Claude\\claude_desktop_config.json"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy={"%APPDATA%\\Claude\\claude_desktop_config.json"} aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Add ReelGen
                </h3>
                <p>
                  Add{" "}
                  <code>
                    {"reelgen"}
                  </code>
                  {" "}inside{" "}
                  <code>
                    {"mcpServers"}
                  </code>
                  {" "}and save. If the file already lists other servers, add it next to them. Replace{" "}
                  <code>
                    {"YOUR-NAME"}
                  </code>
                  {" "}with your user name on this computer (on Windows, your folder in C:\Users). To print the exact path, run{" "}
                  <code>
                    {"echo \"$HOME/Library/Application Support/ReelGen MCP/mcp/reelgen-mcp\""}
                  </code>
                  {" "}in Terminal on Mac.
                </p>
                <div className="dc-code" data-os-only="mac">
                  <p className="dc-where">
                    claude_desktop_config.json
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"{\n  \"mcpServers\": {\n    \"reelgen\": {\n      \"command\": \"/Users/YOUR-NAME/Library/Application Support/ReelGen MCP/mcp/reelgen-mcp\",\n      \"args\": []\n    }\n  }\n}"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy={"{\n  \"mcpServers\": {\n    \"reelgen\": {\n      \"command\": \"/Users/YOUR-NAME/Library/Application Support/ReelGen MCP/mcp/reelgen-mcp\",\n      \"args\": []\n    }\n  }\n}"} aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
                <div className="dc-code" data-os-only="win">
                  <p className="dc-where">
                    claude_desktop_config.json
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"{\n  \"mcpServers\": {\n    \"reelgen\": {\n      \"command\": \"C:\\\\Users\\\\YOUR-NAME\\\\AppData\\\\Roaming\\\\ReelGen MCP\\\\mcp\\\\reelgen-mcp.cmd\",\n      \"args\": []\n    }\n  }\n}"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy={"{\n  \"mcpServers\": {\n    \"reelgen\": {\n      \"command\": \"C:\\\\Users\\\\YOUR-NAME\\\\AppData\\\\Roaming\\\\ReelGen MCP\\\\mcp\\\\reelgen-mcp.cmd\",\n      \"args\": []\n    }\n  }\n}"} aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Quit Claude fully and open it again
                </h3>
                <p>
                  Closing the window is not enough: quit it (Cmd+Q on Mac, or quit from the tray icon on Windows), then open it again.
                </p>
              </div>
            </li>
          </ol>
          <h2 data-astro-cid-fxxejl6o="">
            Check it's connected
          </h2>
          <ol className="dcs-steps">
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Look for it in a new chat
                </h3>
                <p>
                  Start a new chat and open the tools menu under the message box:{" "}
                  <strong>
                    reelgen
                  </strong>
                  {" "}should be listed with its tools turned on. If Claude shows an error about it, see the fixes below.
                </p>
              </div>
            </li>
          </ol>
          <h2 data-astro-cid-fxxejl6o="">
            Make your first short
          </h2>
          <ol className="dcs-steps">
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Ask for your first short
                </h3>
                <p>
                  In a new chat, give Claude your clip and a skill in plain words. The first time Claude uses a ReelGen tool it asks for permission: choose{" "}
                  <strong>
                    Allow always
                  </strong>
                  {" "}so it does not stop at every step.
                </p>
                <div className="dc-code">
                  <p className="dc-where">
                    In the chat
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
              </div>
            </li>
          </ol>
          <h2 data-astro-cid-fxxejl6o="">
            If something's wrong
          </h2>
          <div className="dcs-faq" data-astro-cid-fxxejl6o="">
            <details data-astro-cid-fxxejl6o="">
              <summary data-astro-cid-fxxejl6o="">
                reelgen is not in the tools menu
              </summary>
              <p data-astro-cid-fxxejl6o="">
                Quit Claude fully and open it again. Then check the file is valid JSON (a missing comma breaks every server) and that the path in{" "}
                <code>
                  {"command"}
                </code>
                {" "}exists.
              </p>
            </details>
            <details data-astro-cid-fxxejl6o="">
              <summary data-astro-cid-fxxejl6o="">
                Claude asks before every step
              </summary>
              <p data-astro-cid-fxxejl6o="">
                Choose{" "}
                <strong>
                  Allow always
                </strong>
                {" "}(not Allow once) on the permission prompt.
              </p>
            </details>
          </div>
          <p className="dcs-more" data-astro-cid-fxxejl6o="">
            More fixes:{" "}
            <a href="/docs/#troubleshooting" data-astro-cid-fxxejl6o="">
              Troubleshooting
            </a>
            . Next app:{" "}
            <a href="/docs/codex/" data-astro-cid-fxxejl6o="">
              Codex (ChatGPT)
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
      <PageScripts names={["docsOs"]} />
    </>
  );
}
