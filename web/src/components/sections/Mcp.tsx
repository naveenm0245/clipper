import { m } from "@/lib/media";

export default function Mcp() {
  return (
    <section className="k-wrap k-sec" id="mcp" data-mcp="" data-astro-cid-efo7lns7="">
      <div className="k-head center" data-astro-cid-efo7lns7="">
        <span className="k-label" data-astro-cid-efo7lns7="">
          <span className="k-ico" data-astro-cid-efo7lns7="">
            <img src={m("/claude.svg")} alt="" loading="lazy" data-astro-cid-efo7lns7="" />
          </span>
          Add it to Claude or ChatGPT
        </span>
        <h2 data-astro-cid-efo7lns7="">
          Raw clip in. Finished short out. Inside Claude or ChatGPT.
        </h2>
        <p data-astro-cid-efo7lns7="">
          Install the ReelGen MCP once: no desktop app, nothing to open. Then give Claude or Codex (ChatGPT) your raw clip and pick a skill: ReelGen cuts the dead air, builds the motion graphics, adds the sound effects and sets the type, all on your computer. It starts by itself in the background when your AI needs it.
        </p>
      </div>
      <ol className="mc" data-astro-cid-efo7lns7="">
        <li className="mc-step" data-astro-cid-efo7lns7="">
          <span className="mc-n" aria-hidden="true" data-astro-cid-efo7lns7="">
            1
          </span>
          <div className="mc-body" data-astro-cid-efo7lns7="">
            <h3 data-astro-cid-efo7lns7="">
              Install the ReelGen MCP
            </h3>
            <p data-astro-cid-efo7lns7="">
              After you buy, paste this into Claude Code or Codex. It runs the installer for you; approve it in the browser with the account you bought with.
            </p>
            <div className="mc-code" data-astro-cid-efo7lns7="">
              <code data-astro-cid-efo7lns7="">
                Read https://reelgenai.com/mcp to install ReelGen MCP
              </code>
              <button type="button" className="mc-copy" data-copy="Read https://reelgenai.com/mcp to install ReelGen MCP" aria-label="Copy the line to paste into Claude Code or Codex" data-astro-cid-efo7lns7="">
                Copy
              </button>
            </div>
            <div className="mc-os" role="tablist" aria-label="Your computer" data-astro-cid-efo7lns7="">
              <button type="button" role="tab" className="mc-tab" data-os="mac" aria-selected="true" data-astro-cid-efo7lns7="">
                Mac
              </button>
              <button type="button" role="tab" className="mc-tab" data-os="win" aria-selected="false" data-astro-cid-efo7lns7="">
                Windows
              </button>
            </div>
            <p data-os-only="mac" data-astro-cid-efo7lns7="">
              Or run it yourself in Terminal:
            </p>
            <p data-os-only="win" hidden data-astro-cid-efo7lns7="">
              Or run it yourself in PowerShell:
            </p>
            <div className="mc-code" data-os-only="mac" data-astro-cid-efo7lns7="">
              <code data-astro-cid-efo7lns7="">
                curl -fsSL https://reelgenai.com/install-mcp.sh | bash
              </code>
              <button type="button" className="mc-copy" data-copy="curl -fsSL https://reelgenai.com/install-mcp.sh | bash" aria-label="Copy the Mac install command" data-astro-cid-efo7lns7="">
                Copy
              </button>
            </div>
            <div className="mc-code" data-os-only="win" hidden data-astro-cid-efo7lns7="">
              <code data-astro-cid-efo7lns7="">
                irm https://reelgenai.com/install-mcp.ps1 | iex
              </code>
              <button type="button" className="mc-copy" data-copy="irm https://reelgenai.com/install-mcp.ps1 | iex" aria-label="Copy the Windows install command" data-astro-cid-efo7lns7="">
                Copy
              </button>
            </div>
          </div>
        </li>
        <li className="mc-step" data-astro-cid-efo7lns7="">
          <span className="mc-n" aria-hidden="true" data-astro-cid-efo7lns7="">
            2
          </span>
          <div className="mc-body" data-astro-cid-efo7lns7="">
            <h3 data-astro-cid-efo7lns7="">
              It connects itself
            </h3>
            <p data-astro-cid-efo7lns7="">
              The installer adds ReelGen to Claude Code, Claude Desktop, Codex, OpenCode and Antigravity on your computer. Start a new chat in Claude Code or Codex, or quit and reopen Claude Desktop. In Claude Code, type{" "}
              <code className="mc-inline" data-astro-cid-efo7lns7="">
                /reelgen
              </code>
              {" "}to see every skill.
            </p>
            <details className="mc-more" data-astro-cid-efo7lns7="">
              <summary data-astro-cid-efo7lns7="">
                Claude Code didn't pick it up?
              </summary>
              <p data-astro-cid-efo7lns7="">
                Every app, step by step:{" "}
                <a href="/docs/" data-astro-cid-efo7lns7="">
                  ReelGen docs
                </a>
                .
              </p>
              <p data-os-only="mac" data-astro-cid-efo7lns7="">
                Paste this in Terminal, then start a new chat.
              </p>
              <p data-os-only="win" hidden data-astro-cid-efo7lns7="">
                Paste this in PowerShell, then start a new chat.
              </p>
              <div className="mc-code" data-os-only="mac" data-astro-cid-efo7lns7="">
                <code data-astro-cid-efo7lns7="">
                  claude mcp add reelgen -s user -- "$HOME/Library/Application Support/ReelGen MCP/mcp/reelgen-mcp"
                </code>
                <button type="button" className="mc-copy" data-copy={"claude mcp add reelgen -s user -- \"$HOME/Library/Application Support/ReelGen MCP/mcp/reelgen-mcp\""} aria-label="Copy the Claude Code command for Mac" data-astro-cid-efo7lns7="">
                  Copy
                </button>
              </div>
              <div className="mc-code" data-os-only="win" hidden data-astro-cid-efo7lns7="">
                <code data-astro-cid-efo7lns7="">
                  claude mcp add reelgen -s user -- "$env:APPDATA\ReelGen MCP\mcp\reelgen-mcp.cmd"
                </code>
                <button type="button" className="mc-copy" data-copy={"claude mcp add reelgen -s user -- \"$env:APPDATA\\ReelGen MCP\\mcp\\reelgen-mcp.cmd\""} aria-label="Copy the Claude Code command for Windows" data-astro-cid-efo7lns7="">
                  Copy
                </button>
              </div>
            </details>
          </div>
        </li>
        <li className="mc-step" data-astro-cid-efo7lns7="">
          <span className="mc-n" aria-hidden="true" data-astro-cid-efo7lns7="">
            3
          </span>
          <div className="mc-body" data-astro-cid-efo7lns7="">
            <h3 data-astro-cid-efo7lns7="">
              Sign in once, from your AI
            </h3>
            <p data-astro-cid-efo7lns7="">
              The first time you ask for an edit, Claude or Codex opens your browser to sign in with Google. That's it: no app window, no settings.
            </p>
          </div>
        </li>
        <li className="mc-step" data-astro-cid-efo7lns7="">
          <span className="mc-n" aria-hidden="true" data-astro-cid-efo7lns7="">
            4
          </span>
          <div className="mc-body" data-astro-cid-efo7lns7="">
            <h3 data-astro-cid-efo7lns7="">
              Ask for an edit
            </h3>
            <p data-astro-cid-efo7lns7="">
              Give Claude or Codex your raw, unedited clip and a skill, or just say what you want, like you would to an editor. You get an MP4 ready to post.
            </p>
            <div className="mc-msg" data-astro-cid-efo7lns7="">
              Make my raw clip ~/Desktop/take1.mov into a Layercut short
            </div>
            <div className="mc-skills" data-astro-cid-efo7lns7="">
              <p data-astro-cid-efo7lns7="">
                The 9 skills, one command each in Claude Code:
              </p>
              <div className="mc-chips" data-astro-cid-efo7lns7="">
                <code data-astro-cid-efo7lns7="">
                  /reelgen-layercut
                </code>
                <code data-astro-cid-efo7lns7="">
                  /reelgen-spiral
                </code>
                <code data-astro-cid-efo7lns7="">
                  /reelgen-eclipse
                </code>
                <code data-astro-cid-efo7lns7="">
                  /reelgen-aurora
                </code>
                <code data-astro-cid-efo7lns7="">
                  /reelgen-explainer
                </code>
                <code data-astro-cid-efo7lns7="">
                  /reelgen-retro
                </code>
                <code data-astro-cid-efo7lns7="">
                  /reelgen-billboard
                </code>
                <code data-astro-cid-efo7lns7="">
                  /reelgen-wine
                </code>
                <code data-astro-cid-efo7lns7="">
                  /reelgen-vox-collage
                </code>
              </div>
            </div>
          </div>
        </li>
      </ol>
      <p className="mc-req" data-astro-cid-efo7lns7="">
        <span data-astro-cid-efo7lns7="">
          Runs on your computer: no server in between
        </span>
        <span data-astro-cid-efo7lns7="">
          No desktop app needed
        </span>
        <span data-astro-cid-efo7lns7="">
          Claude Code, Claude Desktop or Codex (ChatGPT)
        </span>
        <span data-astro-cid-efo7lns7="">
          A ReelGen licence
        </span>
      </p>
    </section>
  );
}
