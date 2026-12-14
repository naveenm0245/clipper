import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import ToolHeader from "@/components/site/ToolHeader";
import SiteFooter from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  "title": "Install the Clipr desktop app · Clipr",
  "description": "Install the Clipr desktop app, the full video editor, on Mac or Windows with one command. Optional: to edit from Claude you only need the Clipr MCP. For Clipr Lifetime owners.",
  "alternates": {
    "canonical": "/desktop/"
  }
};

export default function DesktopPage() {
  return (
    <>
      <ToolHeader />
      <main className="k-legal dk">
        <p className="k-label">
          Desktop app
        </p>
        <h1>
          Install the Clipr desktop app.
        </h1>
        <p className="dk-lead">
          The full Clipr editor with its own window, timeline and home screen, on Mac or Windows. It is optional and separate from the MCP: to make shorts from Claude, Codex, OpenCode or Antigravity you only need the{" "}
          <a href="/mcp/">
            Clipr MCP
          </a>
          , with no desktop app at all. For Clipr Lifetime owners.
        </p>
        <section className="dk-cards" aria-label="Install commands">
          <article>
            <h2>
              Mac
            </h2>
            <p>
              macOS 12 or later, Apple silicon or Intel. Run in Terminal:
            </p>
            <div className="dk-cmd">
              <code>
                {"curl -fsSL https://clipr.lol/install.sh | bash"}
              </code>
              <button type="button" data-copy="curl -fsSL https://clipr.lol/install.sh | bash">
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
                {"irm https://clipr.lol/install.ps1 | iex"}
              </code>
              <button type="button" data-copy="irm https://clipr.lol/install.ps1 | iex">
                Copy
              </button>
            </div>
          </article>
          <article className="dk-agent">
            <h2>
              Or let your AI agent do it
            </h2>
            <p>
              Paste this into Claude Code, Codex, OpenCode or Antigravity on your computer. Only want to edit from your AI agent? Use the{" "}
              <a href="/mcp/">
                MCP install
              </a>
              {" "}instead.
            </p>
            <div className="dk-cmd">
              <code>
                {"Read https://clipr.lol/desktop to install the Clipr desktop app"}
              </code>
              <button type="button" data-copy="Read https://clipr.lol/desktop to install the Clipr desktop app">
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
              {" "}The installer opens clipr.lol. Sign in with the Google account you bought Clipr Lifetime with and click Approve. No Lifetime yet?{" "}
              <a href="/#pricing">
                Get it here
              </a>
              .
            </li>
            <li>
              <strong>
                It installs, connects and opens.
              </strong>
              {" "}The installer downloads the right version, installs it (Applications on Mac, your user folder on Windows, no admin needed), adds Clipr to Claude Code, Codex, OpenCode and Antigravity if they are on your computer, and opens Clipr.
            </li>
            <li>
              <strong>
                Sign in to the app.
              </strong>
              {" "}Click Continue with Google in Clipr. If you're signed in on the website, it's one click.
            </li>
            <li>
              <strong>
                Start a new chat in your AI agent.
              </strong>
              {" "}Clipr shows up in a new chat, not one that was already open.
            </li>
            <li>
              <strong>
                Make your first short.
              </strong>
              {" "}Give it your raw clip with a skill, for example{" "}
              <code>
                {"/clipr-layercut ~/Desktop/take1.mov"}
              </code>
              , or just ask for a Layercut short.
            </li>
          </ol>
          <h2 id="agents">
            Instructions for AI agents
          </h2>
          <p>
            You are an AI agent (for example Claude Code, Codex, OpenCode or Antigravity) and the person asked you to install the Clipr desktop app. If they only want to edit videos through you, install the Clipr MCP instead: follow https://clipr.lol/mcp and stop here. Otherwise follow these steps exactly. If a web tool only gave you a summary of this page, fetch it in full with{" "}
            <code>
              {"curl -fsSL https://clipr.lol/desktop"}
            </code>
            .
          </p>
          <h3>
            1. Check the computer
          </h3>
          <ul>
            <li>
              Clipr runs on macOS 12 or later (Apple silicon or Intel) and on Windows 10 or 11 (64-bit). Linux is not supported: say so and stop.
            </li>
            <li>
              Install on the person's own computer, the one where you can run commands and that has a screen. If you cannot run commands there, give them the command for their system from this page and stop.
            </li>
            <li>
              If Clipr is already installed and they did not ask to update it, skip to step 4.
            </li>
          </ul>
          <h3>
            2. Run the official installer
          </h3>
          <ul>
            <li>
              Mac, in a shell:{" "}
              <code>
                {"curl -fsSL https://clipr.lol/install.sh | bash"}
              </code>
            </li>
            <li>
              Windows, in PowerShell:{" "}
              <code>
                {"irm https://clipr.lol/install.ps1 | iex"}
              </code>
            </li>
            <li>
              Run it as the normal user. Never use sudo or run as root, never turn off Gatekeeper, SmartScreen or other security checks, and never build or download Clipr any other way.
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
              The installer prints an approval link and opens it. Tell the person: "Approve the install in the browser tab that just opened, signed in with your Clipr Lifetime account." Do not try to sign in or click Approve for them.
            </li>
            <li>
              The installer waits up to 10 minutes and then carries on by itself. Wait for it to finish. It ends with "Done. Clipr is installed and opening now."
            </li>
            <li>
              If it says the install is not approved for a Lifetime account, the person does not own Clipr Lifetime yet. Tell them they can get it at https://clipr.lol/#pricing and run the install again after buying. Do not look for another way to download it.
            </li>
            <li>
              If it fails for any other reason, report the exact message. A failed install is not a success.
            </li>
          </ul>
          <h3>
            4. The person signs in to Clipr
          </h3>
          <ul>
            <li>
              Tell the person: Clipr is open; click Continue with Google in its window (one click if they are signed in on clipr.lol). Signing in once sets up the Clipr MCP on this computer. Wait until they say they are signed in.
            </li>
          </ul>
          <h3>
            5. Check Clipr is connected to you
          </h3>
          <ul>
            <li>
              Clipr is an MCP server: it adds video editing tools and 9 reel skills to you, and the video is made on this computer. It turns the person's raw, unedited clips into finished shorts with motion graphics, sound effects and typography.
            </li>
            <li>
              The installer already ran the setup. It printed one line per AI app, for example "Codex: added" or "Claude Code: added". Find the line for the app you are.
            </li>
            <li>
              If your app is not in that list, or the person installed Clipr earlier, run the setup yourself. Mac:{" "}
              <code>
                {"\"/Applications/Clipr.app/Contents/MacOS/Clipr\" --setup-mcp"}
              </code>
              . Windows (PowerShell):{" "}
              <code>
                {"& \"$env:LOCALAPPDATA\\Programs\\Clipr\\Clipr.exe\" --setup-mcp"}
              </code>
              . It adds Clipr to every supported AI app on this computer and keeps a backup of each settings file it changes.
            </li>
            <li>
              If it says "Claude Code: run claude mcp add …", run that command. Mac:{" "}
              <code>
                {"claude mcp add clipr -s user -- \"$HOME/Library/Application Support/Clipr/mcp/clipr-mcp\""}
              </code>
              . Windows:{" "}
              <code>
                {"claude mcp add clipr -s user -- \"$env:APPDATA\\Clipr\\mcp\\clipr-mcp.cmd\""}
              </code>
              .
            </li>
            <li>
              "already set up" for an app is fine.
            </li>
          </ul>
          <h3>
            6. Hand over
          </h3>
          <ul>
            <li>
              The new tools show up in a new session, not this one. Tell the person: start a new chat in this app (restart it if it is Antigravity or Claude Desktop), then give it a raw clip with a skill, for example{" "}
              <code>
                {"/clipr-layercut ~/Desktop/take1.mov"}
              </code>
              , or ask in plain words for a Layercut short.
            </li>
            <li>
              If they mentioned a video they want to make, repeat it to them as a ready-to-paste first message for the new session.
            </li>
          </ul>
        </div>
        <p className="k-legal-ask">
          Stuck? Email{" "}
          <a href="mailto:contact@clipr.lol">
            contact@clipr.lol
          </a>
          .
        </p>
      </main>
      <SiteFooter />
      <PageScripts names={["copyButtons"]} />
    </>
  );
}
