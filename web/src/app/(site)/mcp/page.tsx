import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import ToolHeader from "@/components/site/ToolHeader";
import SiteFooter from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  "title": "Install the ReelGen MCP · ReelGen",
  "description": "Install the ReelGen MCP on Mac or Windows with one command, no desktop app needed. It connects itself to Claude Code, Claude Desktop, Codex, OpenCode and Antigravity. For ReelGen Lifetime owners.",
  "alternates": {
    "canonical": "/mcp/"
  }
};

export default function McpPage() {
  return (
    <>
      <ToolHeader />
      <main className="k-legal dk">
        <p className="k-label">
          Install
        </p>
        <h1>
          Install the ReelGen MCP.
        </h1>
        <p className="dk-lead">
          The Claude MCP that turns your raw, unedited short clips into finished shorts with motion graphics, sound effects and premium typography. One command installs it and connects it to Claude Code, Claude Desktop, Codex, OpenCode and Antigravity, on Mac or Windows. No desktop app: nothing to open, it runs in the background when your AI app calls it. For ReelGen Lifetime owners.
        </p>
        <section className="dk-cards" aria-label="Install commands">
          <article className="dk-agent">
            <h2>
              Let your AI agent do it
            </h2>
            <p>
              Paste this into Claude Code, Codex, OpenCode or Antigravity on your computer:
            </p>
            <div className="dk-cmd">
              <code>
                {"Read https://reelgenai.com/mcp to install ReelGen MCP"}
              </code>
              <button type="button" data-copy="Read https://reelgenai.com/mcp to install ReelGen MCP">
                Copy
              </button>
            </div>
          </article>
          <article>
            <h2>
              Mac
            </h2>
            <p>
              macOS 12 or later, Apple silicon or Intel. Run in Terminal:
            </p>
            <div className="dk-cmd">
              <code>
                {"curl -fsSL https://reelgenai.com/install-mcp.sh | bash"}
              </code>
              <button type="button" data-copy="curl -fsSL https://reelgenai.com/install-mcp.sh | bash">
                Copy
              </button>
            </div>
          </article>
          <article>
            <h2>
              Windows
            </h2>
            <p>
              Windows 10 or 11, 64-bit. Run in PowerShell:
            </p>
            <div className="dk-cmd">
              <code>
                {"irm https://reelgenai.com/install-mcp.ps1 | iex"}
              </code>
              <button type="button" data-copy="irm https://reelgenai.com/install-mcp.ps1 | iex">
                Copy
              </button>
            </div>
          </article>
        </section>
        <div className="k-legal-body">
          <h2>
            What happens
          </h2>
          <ol>
            <li>
              <strong>
                Approve in your browser.
              </strong>
              {" "}The installer opens reelgenai.com. Sign in with the Google account you bought ReelGen Lifetime with and click Approve. No Lifetime yet?{" "}
              <a href="/#pricing">
                Get it here
              </a>
              .
            </li>
            <li>
              <strong>
                It installs and connects.
              </strong>
              {" "}The installer downloads the ReelGen MCP (about 320 MB) into your user folder, no admin needed, and adds it to Claude Code, Claude Desktop, Codex, OpenCode and Antigravity if they are on your computer. Nothing opens and nothing goes in Applications or the Start menu.
            </li>
            <li>
              <strong>
                Start a new chat.
              </strong>
              {" "}ReelGen shows up in a new chat in Claude Code, Codex or OpenCode. Quit and reopen Claude Desktop or Antigravity first.
            </li>
            <li>
              <strong>
                Sign in once, from the chat.
              </strong>
              {" "}The first time you ask for an edit, your AI app opens the browser to sign in with Google. If you're signed in on reelgenai.com, it's one click.
            </li>
            <li>
              <strong>
                Make your first short.
              </strong>
              {" "}Give it your raw clip with a skill, for example{" "}
              <code>
                {"/reelgen-layercut ~/Desktop/take1.mov"}
              </code>
              , or just ask for a Layercut short. The finished MP4 lands in Movies/ReelGen (Videos\ReelGen on Windows).
            </li>
          </ol>
          <p>
            Step-by-step for each app, with manual setup and fixes:{" "}
            <a href="/docs/">
              ReelGen docs
            </a>
            .
          </p>
          <p>
            It updates itself in the background. Use a model that can see pictures (Claude, GPT or Gemini, for example): ReelGen shows your AI app stills of the edit so it can check its work, and a text-only model stops there.
          </p>
          <h2 id="agents">
            Instructions for AI agents
          </h2>
          <p>
            You are an AI agent (for example Claude Code, Codex, OpenCode or Antigravity) and the person asked you to install ReelGen MCP. Follow these steps exactly. If a web tool only gave you a summary of this page, fetch it in full with{" "}
            <code>
              {"curl -fsSL https://reelgenai.com/mcp"}
            </code>
            .
          </p>
          <h3>
            1. Check the computer
          </h3>
          <ul>
            <li>
              ReelGen MCP runs on macOS 12 or later (Apple silicon or Intel) and on Windows 10 or 11 (64-bit). Linux is not supported: say so and stop.
            </li>
            <li>
              Install on the person's own computer, the one where you can run commands and that has a screen. If you cannot run commands there, give them the command for their system from this page and stop.
            </li>
            <li>
              This installs only the MCP. Do not install the ReelGen desktop app unless the person asks for it by name.
            </li>
            <li>
              ReelGen returns stills of the edit as pictures (the{" "}
              <code>
                {"look"}
              </code>
              {" "}tool). If the model you run on cannot read images, tell the person to switch to one that can before they start editing.
            </li>
          </ul>
          <h3>
            2. Run the official installer
          </h3>
          <ul>
            <li>
              Mac, in a shell:{" "}
              <code>
                {"curl -fsSL https://reelgenai.com/install-mcp.sh | bash"}
              </code>
            </li>
            <li>
              Windows, in PowerShell:{" "}
              <code>
                {"irm https://reelgenai.com/install-mcp.ps1 | iex"}
              </code>
            </li>
            <li>
              Run it as the normal user. Never use sudo or run as root, never turn off Gatekeeper, SmartScreen or other security checks, and never build or download ReelGen any other way.
            </li>
            <li>
              The installer needs network access and must be able to open the browser. If your sandbox blocks either, use your host's normal permission flow to run it outside the sandbox.
            </li>
          </ul>
          <h3>
            3. The person approves in the browser
          </h3>
          <ul>
            <li>
              The installer prints an approval link and opens it. Tell the person: "Approve the install in the browser tab that just opened, signed in with your ReelGen Lifetime account." Do not try to sign in or click Approve for them.
            </li>
            <li>
              The installer waits up to 10 minutes and then carries on by itself. Wait for it to finish. It ends with "Done. ReelGen MCP is installed."
            </li>
            <li>
              If it says the install is not approved for a Lifetime account, the person does not own ReelGen Lifetime yet. Tell them they can get it at https://reelgenai.com/#pricing and run the install again after buying. Do not look for another way to download it.
            </li>
            <li>
              If it fails for any other reason, report the exact message. A failed install is not a success.
            </li>
          </ul>
          <h3>
            4. Check ReelGen is connected to you
          </h3>
          <ul>
            <li>
              ReelGen is an MCP server: it adds video editing tools and 9 reel skills to you, and the video is made on this computer. It turns the person's raw, unedited clips into finished shorts with motion graphics, sound effects and typography. There is no app window: it starts in the background when you call a tool.
            </li>
            <li>
              The installer printed one line per AI app, for example "Codex: added" or "Claude Code: added". Find the line for the app you are. "already set up" is fine.
            </li>
            <li>
              If your app is not in that list, run the setup again. Mac:{" "}
              <code>
                {"\"$HOME/Library/Application Support/ReelGen MCP/app/ReelGen MCP.app/Contents/MacOS/ReelGen MCP\" --setup-mcp"}
              </code>
              . Windows (PowerShell):{" "}
              <code>
                {"& \"$env:LOCALAPPDATA\\Programs\\ReelGen MCP\\ReelGen MCP.exe\" --setup-mcp"}
              </code>
              . It adds ReelGen to every supported AI app on this computer and keeps a backup of each settings file it changes.
            </li>
            <li>
              If it says "Claude Code: run claude mcp add …", run that command. Mac:{" "}
              <code>
                {"claude mcp add reelgen -s user -- \"$HOME/Library/Application Support/ReelGen MCP/mcp/reelgen-mcp\""}
              </code>
              . Windows:{" "}
              <code>
                {"claude mcp add reelgen -s user -- \"$env:APPDATA\\ReelGen MCP\\mcp\\reelgen-mcp.cmd\""}
              </code>
              .
            </li>
          </ul>
          <h3>
            5. Hand over
          </h3>
          <ul>
            <li>
              The new tools show up in a new session, not this one. Tell the person: start a new chat in this app (quit and reopen it first if it is Claude Desktop or Antigravity), then give it a raw clip with a skill, for example{" "}
              <code>
                {"/reelgen-layercut ~/Desktop/take1.mov"}
              </code>
              , or ask in plain words for a Layercut short.
            </li>
            <li>
              Tell them the first edit asks them to sign in with Google in the browser, once.
            </li>
            <li>
              Tell them they can also clone a creator's style: in the new chat, give an Instagram or YouTube profile or a few reels ("Clone the editing style of instagram.com/creatorname"), and every edit after that follows it. Guide: https://reelgenai.com/docs/clone/
            </li>
            <li>
              If they mentioned a video they want to make, repeat it to them as a ready-to-paste first message for the new session.
            </li>
          </ul>
        </div>
        <p className="k-legal-ask">
          Stuck? Email{" "}
          <a href="mailto:contact@reelgenai.com">
            contact@reelgenai.com
          </a>
          .
        </p>
      </main>
      <SiteFooter />
      <PageScripts names={["copyButtons"]} />
    </>
  );
}
