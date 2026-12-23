import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import DownloadHeader from "@/components/site/DownloadHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";
import { API } from "@/lib/config";

export const metadata: Metadata = {
  "title": "Add ReelGen to your AI agent · ReelGen",
  "description": "Install the ReelGen MCP on Mac (Apple silicon and Intel) or Windows and add it to Claude Code, Claude Desktop, Codex, OpenCode or Antigravity. No desktop app needed. For ReelGen owners.",
  "alternates": {
    "canonical": "/download/"
  },
  "openGraph": {
    "title": "Download ReelGen for Mac and Windows",
    "description": "For ReelGen owners. Add ReelGen to Claude and turn raw clips into finished shorts.",
    "type": "website",
    "url": "/download/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Download ReelGen for Mac and Windows",
    "description": "For ReelGen owners. Add ReelGen to Claude and turn raw clips into finished shorts.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function DownloadPage() {
  return (
    <>
      <DownloadHeader />
      <main className="k-dl" data-dl="" data-api={API} data-latest={`${API}/releases/latest`}>
        <section className="k-dl-hero">
          <img className="k-dl-mascot one" src={m("/k/hue.webp")} alt="" width="110" height="110" />
          <img className="k-dl-mascot two" src={m("/k/echo.webp")} alt="" width="104" height="104" />
          <span className="k-dl-tile">
            <img src={m("/logo.webp")} alt="" />
          </span>
          <h1>
            Add the ReelGen MCP
          </h1>
          <p className="k-dl-sub" data-sub="">
            For ReelGen owners. One paste, and your AI agent installs the ReelGen MCP and connects it, on Mac or Windows. It runs when your AI app calls it. Prefer an app window? The desktop app is below.
          </p>
          <div className="k-dl-paste">
            <p className="k-dl-paste-title">
              Paste this into Claude Code, Codex, OpenCode or Antigravity
            </p>
            <div className="k-dl-cmd">
              <code>
                {"Read https://reelgenai.com/mcp to install ReelGen MCP"}
              </code>
              <button className="k-btn dark sm" type="button" data-copy="Read https://reelgenai.com/mcp to install ReelGen MCP">
                Copy
              </button>
            </div>
            <ol className="k-dl-steps">
              <li>
                <b>
                  1
                </b>
                <span>
                  <strong>
                    Paste it
                  </strong>
                  Your agent runs the installer for you.
                </span>
              </li>
              <li>
                <b>
                  2
                </b>
                <span>
                  <strong>
                    Approve in the browser
                  </strong>
                  In the tab that opens, with the Google account you bought with.
                </span>
              </li>
              <li>
                <b>
                  3
                </b>
                <span>
                  <strong>
                    Start a new chat
                  </strong>
                  The first edit asks you to sign in once. Then give it your raw clip, for example{" "}
                  <code>
                    {"/reelgen-layercut ~/Desktop/take1.mov"}
                  </code>
                </span>
              </li>
            </ol>
          </div>
          <div className="k-dl-main">
            <p className="k-dl-paste-title">
              Or install the desktop app
            </p>
            <p className="k-dl-meta" data-meta="">
              Checking the latest version…
            </p>
            <div className="k-dl-os k-dl-app-cli" aria-label="Install the desktop app with one command">
              <p className="k-dl-app-cli-title">
                Run one line in Terminal (Mac) or PowerShell (Windows). It asks you to approve once in your browser.
              </p>
              <div className="k-dl-os-row">
                <span className="k-dl-os-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.68 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.65-.39 6.58 1.1 8.73.73 1.05 1.6 2.23 2.73 2.19 1.1-.04 1.51-.7 2.84-.7 1.32 0 1.7.7 2.86.68 1.18-.02 1.93-1.07 2.65-2.13.83-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.3-3.48ZM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.68-.92 2.67.97.08 1.96-.49 2.56-1.22Z" />
                  </svg>
                </span>
                <div className="k-dl-os-name">
                  <strong>
                    macOS
                  </strong>
                  <span>
                    Terminal · Apple silicon & Intel
                  </span>
                </div>
                <div className="k-dl-os-cmd">
                  <code>
                    {"curl -fsSL https://reelgenai.com/install.sh | bash"}
                  </code>
                  <button type="button" data-copy="curl -fsSL https://reelgenai.com/install.sh | bash">
                    Copy
                  </button>
                </div>
              </div>
              <div className="k-dl-os-row">
                <span className="k-dl-os-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M3 5.1 10.4 4v7.1H3V5.1Zm0 13.8 7.4 1.1v-7H3v5.9Zm8.3 1.2L21 21.5V12.9h-9.7v7.2Zm0-16.2v7.3H21V2.5l-9.7 1.4Z" />
                  </svg>
                </span>
                <div className="k-dl-os-name">
                  <strong>
                    Windows
                  </strong>
                  <span>
                    PowerShell · x64
                  </span>
                </div>
                <div className="k-dl-os-cmd">
                  <code>
                    {"irm https://reelgenai.com/install.ps1 | iex"}
                  </code>
                  <button type="button" data-copy="irm https://reelgenai.com/install.ps1 | iex">
                    Copy
                  </button>
                </div>
              </div>
            </div>
          </div>
          <details className="k-dl-manual" open>
            <summary>
              Prefer to install it yourself?
            </summary>
            <p>
              Run one line in Terminal (Mac) or PowerShell (Windows). It installs the ReelGen MCP and connects it to the AI apps on your computer. No desktop app. Step-by-step for each app:{" "}
              <a href="/docs/">
                docs
              </a>
              .
            </p>
            <div className="k-dl-os" aria-label="Install with one command">
              <div className="k-dl-os-row">
                <span className="k-dl-os-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.68 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.65-.39 6.58 1.1 8.73.73 1.05 1.6 2.23 2.73 2.19 1.1-.04 1.51-.7 2.84-.7 1.32 0 1.7.7 2.86.68 1.18-.02 1.93-1.07 2.65-2.13.83-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.3-3.48ZM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.68-.92 2.67.97.08 1.96-.49 2.56-1.22Z" />
                  </svg>
                </span>
                <div className="k-dl-os-name">
                  <strong>
                    macOS
                  </strong>
                  <span>
                    macOS 12+ · Apple silicon & Intel
                  </span>
                </div>
                <div className="k-dl-os-cmd">
                  <code>
                    {"curl -fsSL https://reelgenai.com/install-mcp.sh | bash"}
                  </code>
                  <button type="button" data-copy="curl -fsSL https://reelgenai.com/install-mcp.sh | bash">
                    Copy
                  </button>
                </div>
              </div>
              <div className="k-dl-os-row">
                <span className="k-dl-os-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M3 5.1 10.4 4v7.1H3V5.1Zm0 13.8 7.4 1.1v-7H3v5.9Zm8.3 1.2L21 21.5V12.9h-9.7v7.2Zm0-16.2v7.3H21V2.5l-9.7 1.4Z" />
                  </svg>
                </span>
                <div className="k-dl-os-name">
                  <strong>
                    Windows
                  </strong>
                  <span>
                    Windows 10+ · x64
                  </span>
                </div>
                <div className="k-dl-os-cmd">
                  <code>
                    {"irm https://reelgenai.com/install-mcp.ps1 | iex"}
                  </code>
                  <button type="button" data-copy="irm https://reelgenai.com/install-mcp.ps1 | iex">
                    Copy
                  </button>
                </div>
              </div>
            </div>
          </details>
          <p className="k-dl-soon" data-soon="" hidden>
            The first release is on its way. This page lights up the moment it's published, so check back soon.
          </p>
        </section>
      </main>
      <SiteFooter />
      <dialog className="k-login" data-login-dialog="" data-api={API} aria-labelledby="k-login-title">
        <div className="k-login-card">
          <button className="k-login-close" type="button" aria-label="Close" data-login-close="">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <img src={m("/logo.webp")} alt="" width="48" height="48" />
          <h2 id="k-login-title">
            Log in to ReelGen
          </h2>
          <p className="k-login-sub">
            One account for the website and the app. Buy here, then sign in to the app in one click.
          </p>
          <a className="k-btn dark full" data-login-google="" href={`${API}/auth/google/start`}>
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
              <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
              <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
            </svg>
            Continue with Google
          </a>
          <p className="k-login-error" data-login-error="" hidden></p>
          <p className="k-login-fine">
            By continuing you agree to the{" "}
            <a href="/terms">
              Terms
            </a>
            {" "}and{" "}
            <a href="/privacy">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </dialog>
      <svg className="lq-defs" aria-hidden="true" focusable="false">
        <defs>
          <filter id="lq-glass" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves="1" seed="1" result="turbulence" />
            <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />
            <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="70" xChannelSelector="R" yChannelSelector="B" result="displaced" />
            <feGaussianBlur in="displaced" stdDeviation="4" result="finalBlur" />
            <feComposite in="finalBlur" in2="finalBlur" operator="over" />
          </filter>
        </defs>
      </svg>
      <PageScripts names={["login","downloadPage"]} />
    </>
  );
}
