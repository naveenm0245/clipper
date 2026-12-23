import { m } from "@/lib/media";

export default function SiteFooter() {
  return (
    <footer className="k-foot">
      <div className="k-foot-top">
        <div>
          <a href="/" className="k-logo">
            <img src={m("/logo.webp")} alt="" width="30" height="30" />
            ReelGen
          </a>
          <p>
            The Claude MCP that turns raw clips into finished shorts.
          </p>
          <a className="k-foot-mail" href="mailto:contact@reelgenai.com">
            contact@reelgenai.com
          </a>
        </div>
        <div className="k-foot-cols">
          <nav aria-label="Explore">
            <span>
              Explore
            </span>
            <a href="/docs/">
              Docs: add it to your AI app
            </a>
            <a href="/#skills">
              Skills
            </a>
            <a href="/#pricing">
              Pricing
            </a>
            <a href="/#faq">
              FAQ
            </a>
            <a href="/capcut-alternative/">
              CapCut alternative
            </a>
            <a href="/descript-alternative/">
              Descript alternative
            </a>
            <a href="/opus-clip-alternative/">
              Opus Clip alternative
            </a>
            <a href="/ai-video-editor-mac/">
              AI video editor for Mac
            </a>
            <a href="/ai-video-editor-lifetime-deal/">
              AI video editor lifetime deal
            </a>
          </nav>
          <nav aria-label="Use cases">
            <span>
              Use cases
            </span>
            <a href="/ai-reels-editor/">
              AI reels editor
            </a>
            <a href="/ai-caption-generator/">
              Auto captions for video
            </a>
            <a href="/clone-editing-style/">
              Edit like your favourite creator
            </a>
            <a href="/remove-filler-words/">
              Remove silence and filler words
            </a>
            <a href="/ai-motion-graphics/">
              Motion graphics from text
            </a>
            <a href="/ai-color-grading/">
              AI colour grading
            </a>
            <a href="/add-music-to-video/">
              Add music and sound effects
            </a>
            <a href="/podcast-video-editor/">
              Podcast video editor
            </a>
            <a href="/hormozi-style-editing/">
              Hormozi style editing
            </a>
          </nav>
          <nav aria-label="Works with">
            <span>
              Works with
            </span>
            <a href="/claude-code-video-editor/">
              Claude Code
            </a>
            <a href="/codex-video-editor/">
              Codex
            </a>
            <a href="/antigravity-video-editor/">
              Antigravity
            </a>
            <a href="/opencode-video-editor/">
              OpenCode
            </a>
          </nav>
          <nav aria-label="Legal">
            <span>
              Legal
            </span>
            <a href="/terms">
              Terms of Service
            </a>
            <a href="/privacy">
              Privacy Policy
            </a>
            <a href="/refund">
              Refund Policy
            </a>
          </nav>
        </div>
      </div>
      <p className="k-copy">
        © 2026 ReelGen. All rights reserved.
      </p>
    </footer>
  );
}
