import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import DocsHeader from "@/components/site/DocsHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Clone your influencer · ReelGen Docs",
  "description": "Clone a creator's editing style with the ReelGen MCP: give your AI app an Instagram or YouTube profile or a few reels, and every edit after that follows their style.",
  "alternates": {
    "canonical": "/docs/clone/"
  },
  "openGraph": {
    "title": "Clone your influencer · ReelGen Docs",
    "description": "Clone a creator's editing style with the ReelGen MCP: give your AI app an Instagram or YouTube profile or a few reels, and every edit after that follows their style.",
    "type": "website",
    "url": "/docs/clone/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Clone your influencer · ReelGen Docs",
    "description": "Clone a creator's editing style with the ReelGen MCP: give your AI app an Instagram or YouTube profile or a few reels, and every edit after that follows their style.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function DocsClonePage() {
  return (
    <>
      <style href="s-adfb63ac" precedence="default">{".dcs-crumb[data-astro-cid-tltnwg67]{color:inherit;text-decoration:none}.dcs-crumb[data-astro-cid-tltnwg67]:hover{color:var(--brand)}\n"}</style>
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
          <a href="/docs/clone/" className="dcs-link on" aria-current="page">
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
          <p className="k-label" data-astro-cid-tltnwg67="">
            <a href="/docs/" className="dcs-crumb" data-astro-cid-tltnwg67="">
              Docs
            </a>
            {" "}/ Clone your influencer
          </p>
          <h1 data-astro-cid-tltnwg67="">
            Clone your influencer
          </h1>
          <p className="dcs-lead" data-astro-cid-tltnwg67="">
            Give your AI app a creator's Instagram or YouTube profile, or a few reels you love. ReelGen studies every cut, caption and shot, your AI app writes the style down, and every video you make after that follows it. It runs on your computer.
          </p>
          <h2 data-astro-cid-tltnwg67="">
            How it works
          </h2>
          <ol className="dcs-steps">
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Ask your AI app to clone a creator
                </h3>
                <p>
                  In any app with ReelGen: Claude Code, Claude Desktop, Codex, OpenCode or Antigravity. Give an Instagram profile, a YouTube channel (
                  <code>
                    {"youtube.com/@creatorname"}
                  </code>
                  ), a few reel or Shorts links, or reference videos on your computer (
                  <code>
                    {"~/Desktop/ref1.mp4"}
                  </code>
                  ). Add how many of their latest reels to learn from if you like: 3 by default, up to 5.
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
                  Instagram profile? Sign in to Instagram once
                </h3>
                <p>
                  Instagram shows profiles only to people who are signed in, so the first time a small window opens with Instagram's own sign-in page. Sign in there and the clone carries on. Your Instagram login stays on your computer. Rather not sign in? Paste reel links instead: they need no sign-in. YouTube needs no sign-in either.
                </p>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Wait a few minutes
                </h3>
                <p>
                  ReelGen downloads the creator's latest reels (3 by default, up to 5) and studies each one: every cut to the frame, every caption measured, a frame from every shot. That takes about a minute per reel. Your AI app shows{" "}
                  <em>
                    Still working
                  </em>
                  {" "}and keeps checking by itself.
                </p>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Your AI app learns the style
                </h3>
                <p>
                  It looks at the frames and measurements, writes the style down (pace, framing, captions, text cards, motion, colour, sound) and saves it. Then it tells you in a few lines what it learned.
                </p>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Make your video
                </h3>
                <p>
                  From now on every edit follows that style. Give it your raw clip as usual. For captions that look exactly like the creator's (same font, size, colours and position), ask for captions in the cloned style.
                </p>
                <div className="dc-code">
                  <p className="dc-where">
                    In your AI app
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"Edit ~/Desktop/take1.mov in the style you just learned, with captions in the cloned style"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy="Edit ~/Desktop/take1.mov in the style you just learned, with captions in the cloned style" aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Switch styles any time
                </h3>
                <p>
                  Every clone is kept by name, so you can clone as many creators as you like and switch between them without cloning again. Ask which styles you have saved, or say which one to use:
                </p>
                <div className="dc-code">
                  <p className="dc-where">
                    In your AI app
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"Edit ~/Desktop/take2.mov in @creatorname's style"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy="Edit ~/Desktop/take2.mov in @creatorname's style" aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </li>
          </ol>
          <h2 data-astro-cid-tltnwg67="">
            Questions
          </h2>
          <div className="dcs-faq" data-astro-cid-tltnwg67="">
            <details data-astro-cid-tltnwg67="">
              <summary data-astro-cid-tltnwg67="">
                Which creators can I clone?
              </summary>
              <p data-astro-cid-tltnwg67="">
                Any public Instagram or YouTube account with recent reels or Shorts, or any reel link that opens without signing in (Instagram, YouTube Shorts, TikTok and more). Private accounts cannot be read. Learn from a style; make your own content with it.
              </p>
            </details>
            <details data-astro-cid-tltnwg67="">
              <summary data-astro-cid-tltnwg67="">
                It says{" "}
                <em>
                  Still working
                </em>
                {" "}for a long time
              </summary>
              <p data-astro-cid-tltnwg67="">
                That is normal: about a minute per reel, plus the download. Your AI app asks again on its own. If it stops asking, tell it to carry on.
              </p>
            </details>
            <details data-astro-cid-tltnwg67="">
              <summary data-astro-cid-tltnwg67="">
                The Instagram window did not open
              </summary>
              <p data-astro-cid-tltnwg67="">
                Look behind your other windows, or paste 3 reel links instead of the profile: links need no sign-in.
              </p>
            </details>
            <details data-astro-cid-tltnwg67="">
              <summary data-astro-cid-tltnwg67="">
                My AI app says it cannot see the pictures
              </summary>
              <p data-astro-cid-tltnwg67="">
                Cloning needs a model that can read images. Claude and Codex can. In OpenCode, pick a vision model.
              </p>
            </details>
            <details data-astro-cid-tltnwg67="">
              <summary data-astro-cid-tltnwg67="">
                Can I keep more than one style?
              </summary>
              <p data-astro-cid-tltnwg67="">
                Yes. Every clone is kept by name in your style library. Ask your AI app which styles you have saved, and switch any time:{" "}
                <em>
                  edit this in @creatorname's style
                </em>
                . Say{" "}
                <em>
                  use the default style
                </em>
                {" "}to go back to the normal ReelGen look. The style you had before is never lost: it stays in the library.
              </p>
            </details>
            <details data-astro-cid-tltnwg67="">
              <summary data-astro-cid-tltnwg67="">
                My AI app has no clone_creator tool
              </summary>
              <p data-astro-cid-tltnwg67="">
                Cloning came in ReelGen MCP 0.1.28, and saving many styles in 0.1.29. It updates itself after 30 minutes without use; to update now, run the installer again from{" "}
                <a href="/docs/">
                  the docs
                </a>
                , then start a new chat.
              </p>
            </details>
          </div>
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
