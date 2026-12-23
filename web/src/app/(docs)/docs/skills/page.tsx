import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import DocsHeader from "@/components/site/DocsHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "The 9 skills · ReelGen Docs",
  "description": "Every ReelGen skill with a real before and after: the raw clip, the finished video, and the one line you type in your AI app.",
  "alternates": {
    "canonical": "/docs/skills/"
  },
  "openGraph": {
    "title": "The 9 skills · ReelGen Docs",
    "description": "Every ReelGen skill with a real before and after: the raw clip, the finished video, and the one line you type in your AI app.",
    "type": "website",
    "url": "/docs/skills/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "The 9 skills · ReelGen Docs",
    "description": "Every ReelGen skill with a real before and after: the raw clip, the finished video, and the one line you type in your AI app.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function DocsSkillsPage() {
  return (
    <>
      <style href="s-50d0f00e" precedence="default">{".dba[data-astro-cid-zxzrrnrt]{background:var(--ring);border-radius:28px;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;max-width:640px;padding:18px 18px 14px;display:grid;position:relative}.dba[data-astro-cid-zxzrrnrt].small{border-radius:20px;gap:10px;max-width:none;padding:10px 10px 8px}.dba-side[data-astro-cid-zxzrrnrt]{gap:10px;margin:0;display:grid;position:relative}.dba-media[data-astro-cid-zxzrrnrt]{aspect-ratio:9/16;object-fit:cover;cursor:pointer;background:#111;border-radius:18px;width:100%;display:block;box-shadow:0 14px 30px -18px #0f0f0f8c}.small[data-astro-cid-zxzrrnrt] .dba-media[data-astro-cid-zxzrrnrt]{border-radius:12px}.dba-chip[data-astro-cid-zxzrrnrt]{z-index:1;color:#fff;backdrop-filter:blur(6px);background:#0000009e;border-radius:999px;padding:4px 11px;font-size:12px;font-weight:500;position:absolute;top:12px;left:12px}.dba-chip[data-astro-cid-zxzrrnrt].after{background:var(--brand)}.small[data-astro-cid-zxzrrnrt] .dba-chip[data-astro-cid-zxzrrnrt]{padding:3px 8px;font-size:11px;top:7px;left:7px}.dba-side[data-astro-cid-zxzrrnrt] figcaption[data-astro-cid-zxzrrnrt]{color:var(--muted);text-align:center;font-size:13px}.small[data-astro-cid-zxzrrnrt] .dba-side[data-astro-cid-zxzrrnrt] figcaption[data-astro-cid-zxzrrnrt]{font-size:12px}.dba-mark[data-astro-cid-zxzrrnrt]{z-index:2;width:64px;height:64px;box-shadow:0 0 0 6px var(--ring), 0 10px 24px -8px #0f0f0f59;background:#fff;border-radius:50%;place-items:center;display:grid;position:absolute;top:calc(50% - 12px);left:50%;transform:translate(-50%,-50%)}.dba-mark[data-astro-cid-zxzrrnrt] img[data-astro-cid-zxzrrnrt]{object-fit:contain;width:40px;height:40px}.dba-mark[data-astro-cid-zxzrrnrt] svg[data-astro-cid-zxzrrnrt]{background:var(--brand);color:#fff;border-radius:50%;width:22px;height:22px;padding:4px;position:absolute;bottom:2px;right:-10px}.small[data-astro-cid-zxzrrnrt] .dba-mark[data-astro-cid-zxzrrnrt]{width:44px;height:44px;box-shadow:0 0 0 4px var(--ring), 0 8px 18px -8px #0f0f0f59;top:calc(50% - 10px)}.small[data-astro-cid-zxzrrnrt] .dba-mark[data-astro-cid-zxzrrnrt] img[data-astro-cid-zxzrrnrt]{width:28px;height:28px}.small[data-astro-cid-zxzrrnrt] .dba-mark[data-astro-cid-zxzrrnrt] svg[data-astro-cid-zxzrrnrt]{width:18px;height:18px;padding:3px;bottom:0;right:-8px}.dba-prompt[data-astro-cid-zxzrrnrt]{box-shadow:inset 0 0 0 1px var(--line);cursor:default;background:#f1efe9;flex-direction:column;justify-content:center;gap:12px;padding:18px;display:flex}.dba-prompt-label[data-astro-cid-zxzrrnrt],.dba-prompt-note[data-astro-cid-zxzrrnrt]{color:var(--muted);letter-spacing:.04em;text-transform:uppercase;font-size:12px;font-weight:600}.dba-prompt-note[data-astro-cid-zxzrrnrt]{letter-spacing:0;text-transform:none;font-weight:500}.dba-prompt[data-astro-cid-zxzrrnrt] p[data-astro-cid-zxzrrnrt]{color:#e8e8f0;font-family:var(--mono);overflow-wrap:anywhere;background:#0f0f0f;border-radius:12px;margin:0;padding:14px;font-size:13px;line-height:1.55}.dba-prompt[data-astro-cid-zxzrrnrt] p[data-astro-cid-zxzrrnrt] code[data-astro-cid-zxzrrnrt]{color:#9aa4ff;background:0 0;margin-bottom:4px;padding:0;display:block}.small[data-astro-cid-zxzrrnrt] .dba-prompt[data-astro-cid-zxzrrnrt]{gap:8px;padding:10px}.small[data-astro-cid-zxzrrnrt] .dba-prompt[data-astro-cid-zxzrrnrt] p[data-astro-cid-zxzrrnrt]{padding:9px;font-size:11px}.small[data-astro-cid-zxzrrnrt] .dba-prompt-note[data-astro-cid-zxzrrnrt]{display:none}@media (width<=640px){.dba[data-astro-cid-zxzrrnrt]{border-radius:22px;gap:12px;padding:12px 12px 10px}.dba-mark[data-astro-cid-zxzrrnrt]{width:48px;height:48px}.dba-mark[data-astro-cid-zxzrrnrt] img[data-astro-cid-zxzrrnrt]{width:30px;height:30px}}\n.dcs-crumb[data-astro-cid-qq4yw5kn]{color:inherit;text-decoration:none}.dcs-crumb[data-astro-cid-qq4yw5kn]:hover{color:var(--brand)}.dsk-grid[data-astro-cid-qq4yw5kn]{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.dsk-card[data-astro-cid-qq4yw5kn]{box-shadow:0 0 0 1px var(--line);background:#fff;border-radius:18px;gap:14px;padding:16px;display:grid}.dsk-text[data-astro-cid-qq4yw5kn]{justify-items:start;gap:6px;display:grid}.dsk-text[data-astro-cid-qq4yw5kn] h2[data-astro-cid-qq4yw5kn]{margin:0;font-size:20px}.dsk-text[data-astro-cid-qq4yw5kn] h2[data-astro-cid-qq4yw5kn] a[data-astro-cid-qq4yw5kn]{color:var(--ink);text-decoration:none}.dsk-text[data-astro-cid-qq4yw5kn] p[data-astro-cid-qq4yw5kn]{color:var(--muted);margin:0;font-size:14px;line-height:1.5}.dsk-more[data-astro-cid-qq4yw5kn]{color:var(--brand);font-size:14px;text-decoration:none}@media (width<=760px){.dsk-grid[data-astro-cid-qq4yw5kn]{grid-template-columns:1fr}}\n"}</style>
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
          <a href="/docs/skills/" className="dcs-link on" aria-current="page">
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
          <p className="k-label" data-astro-cid-qq4yw5kn="">
            <a href="/docs/" className="dcs-crumb" data-astro-cid-qq4yw5kn="">
              Docs
            </a>
            {" "}/ Skills
          </p>
          <h1 data-astro-cid-qq4yw5kn="">
            The 9 skills
          </h1>
          <p className="dcs-lead" data-astro-cid-qq4yw5kn="">
            Each skill is a finished look. Give your AI app your raw clip and the skill's name, and you get the video on the right. Vox Collage is the one made from a topic instead of a clip. Every example below was made from what sits beside it.
          </p>
          <div className="dsk-grid" data-astro-cid-qq4yw5kn="">
            <article className="dsk-card" data-astro-cid-qq4yw5kn="">
              <div className="dba small" data-astro-cid-zxzrrnrt="">
                <figure className="dba-side" data-astro-cid-zxzrrnrt="">
                  <span className="dba-chip" data-astro-cid-zxzrrnrt="">
                    Before
                  </span>
                  <video className="dba-media" src={m("/compare/before-billboard.mp4?v=27")} poster={m("/compare/before-billboard.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The raw clip" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Raw clip · 0:15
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
                  <video className="dba-media" src={m("/compare/after-billboard.mp4?v=27")} poster={m("/compare/after-billboard.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The Billboard video" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Billboard · 0:12
                  </figcaption>
                </figure>
              </div>
              <div className="dsk-text" data-astro-cid-qq4yw5kn="">
                <h2 data-astro-cid-qq4yw5kn="">
                  <a href="/docs/skills/billboard/" data-astro-cid-qq4yw5kn="">
                    Billboard
                  </a>
                </h2>
                <p data-astro-cid-qq4yw5kn="">
                  One giant word behind you on every phrase, thin words sliding in.
                </p>
                <code data-astro-cid-qq4yw5kn="">
                  {"/reelgen-billboard"}
                </code>
                <a className="dsk-more" href="/docs/skills/billboard/" data-astro-cid-qq4yw5kn="">
                  How to use it, and 17 more examples →
                </a>
              </div>
            </article>
            <article className="dsk-card" data-astro-cid-qq4yw5kn="">
              <div className="dba small" data-astro-cid-zxzrrnrt="">
                <figure className="dba-side" data-astro-cid-zxzrrnrt="">
                  <span className="dba-chip" data-astro-cid-zxzrrnrt="">
                    Before
                  </span>
                  <video className="dba-media" src={m("/compare/before-layercut.mp4?v=27")} poster={m("/compare/before-layercut.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The raw clip" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Raw clip · 0:23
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
                  <video className="dba-media" src={m("/compare/after-layercut.mp4?v=27")} poster={m("/compare/after-layercut.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The Layercut video" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Layercut · 0:23
                  </figcaption>
                </figure>
              </div>
              <div className="dsk-text" data-astro-cid-qq4yw5kn="">
                <h2 data-astro-cid-qq4yw5kn="">
                  <a href="/docs/skills/layercut/" data-astro-cid-qq4yw5kn="">
                    Layercut
                  </a>
                </h2>
                <p data-astro-cid-qq4yw5kn="">
                  A silver word behind your head, plates, charts and a 3D fly-through.
                </p>
                <code data-astro-cid-qq4yw5kn="">
                  {"/reelgen-layercut"}
                </code>
                <a className="dsk-more" href="/docs/skills/layercut/" data-astro-cid-qq4yw5kn="">
                  How to use it, and 7 more examples →
                </a>
              </div>
            </article>
            <article className="dsk-card" data-astro-cid-qq4yw5kn="">
              <div className="dba small" data-astro-cid-zxzrrnrt="">
                <figure className="dba-side" data-astro-cid-zxzrrnrt="">
                  <span className="dba-chip" data-astro-cid-zxzrrnrt="">
                    Before
                  </span>
                  <video className="dba-media" src={m("/compare/before-spiral.mp4?v=27")} poster={m("/compare/before-spiral.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The raw clip" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Raw clip · 0:18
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
                  <video className="dba-media" src={m("/compare/after-spiral.mp4?v=27")} poster={m("/compare/after-spiral.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The Spiral video" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Spiral · 0:14
                  </figcaption>
                </figure>
              </div>
              <div className="dsk-text" data-astro-cid-qq4yw5kn="">
                <h2 data-astro-cid-qq4yw5kn="">
                  <a href="/docs/skills/spiral/" data-astro-cid-qq4yw5kn="">
                    Spiral
                  </a>
                </h2>
                <p data-astro-cid-qq4yw5kn="">
                  A glass ribbon wraps behind you, frosted cards sit behind your head.
                </p>
                <code data-astro-cid-qq4yw5kn="">
                  {"/reelgen-spiral"}
                </code>
                <a className="dsk-more" href="/docs/skills/spiral/" data-astro-cid-qq4yw5kn="">
                  How to use it, and 5 more examples →
                </a>
              </div>
            </article>
            <article className="dsk-card" data-astro-cid-qq4yw5kn="">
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
              <div className="dsk-text" data-astro-cid-qq4yw5kn="">
                <h2 data-astro-cid-qq4yw5kn="">
                  <a href="/docs/skills/vox-collage/" data-astro-cid-qq4yw5kn="">
                    Vox Collage
                  </a>
                </h2>
                <p data-astro-cid-qq4yw5kn="">
                  A story film from a topic or a script: magazine cut-outs, maps and charts, no camera.
                </p>
                <code data-astro-cid-qq4yw5kn="">
                  {"/reelgen-vox-collage"}
                </code>
                <a className="dsk-more" href="/docs/skills/vox-collage/" data-astro-cid-qq4yw5kn="">
                  How to use it, and 1 more example →
                </a>
              </div>
            </article>
            <article className="dsk-card" data-astro-cid-qq4yw5kn="">
              <div className="dba small" data-astro-cid-zxzrrnrt="">
                <figure className="dba-side" data-astro-cid-zxzrrnrt="">
                  <span className="dba-chip" data-astro-cid-zxzrrnrt="">
                    Before
                  </span>
                  <video className="dba-media" src={m("/compare/before-glasses.mp4?v=27")} poster={m("/compare/before-glasses.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The raw clip" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Raw clip · 0:09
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
                  <video className="dba-media" src={m("/compare/after-eclipse.mp4?v=27")} poster={m("/compare/after-eclipse.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The Eclipse video" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Eclipse · 0:09
                  </figcaption>
                </figure>
              </div>
              <div className="dsk-text" data-astro-cid-qq4yw5kn="">
                <h2 data-astro-cid-qq4yw5kn="">
                  <a href="/docs/skills/eclipse/" data-astro-cid-qq4yw5kn="">
                    Eclipse
                  </a>
                </h2>
                <p data-astro-cid-qq4yw5kn="">
                  Giant blue words slam in behind your head, captions pop word by word.
                </p>
                <code data-astro-cid-qq4yw5kn="">
                  {"/reelgen-eclipse"}
                </code>
                <a className="dsk-more" href="/docs/skills/eclipse/" data-astro-cid-qq4yw5kn="">
                  How to use it, and 1 more example →
                </a>
              </div>
            </article>
            <article className="dsk-card" data-astro-cid-qq4yw5kn="">
              <div className="dba small" data-astro-cid-zxzrrnrt="">
                <figure className="dba-side" data-astro-cid-zxzrrnrt="">
                  <span className="dba-chip" data-astro-cid-zxzrrnrt="">
                    Before
                  </span>
                  <video className="dba-media" src={m("/compare/before-interview.mp4?v=27")} poster={m("/compare/before-interview.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The raw clip" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Raw clip · 0:27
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
                  <video className="dba-media" src={m("/compare/after-explainer.mp4?v=27")} poster={m("/compare/after-explainer.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The Explainer video" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Explainer · 0:27
                  </figcaption>
                </figure>
              </div>
              <div className="dsk-text" data-astro-cid-qq4yw5kn="">
                <h2 data-astro-cid-qq4yw5kn="">
                  <a href="/docs/skills/explainer/" data-astro-cid-qq4yw5kn="">
                    Explainer
                  </a>
                </h2>
                <p data-astro-cid-qq4yw5kn="">
                  Your footage in cards on a paper board, big type on every word, marks drawn by hand.
                </p>
                <code data-astro-cid-qq4yw5kn="">
                  {"/reelgen-explainer"}
                </code>
                <a className="dsk-more" href="/docs/skills/explainer/" data-astro-cid-qq4yw5kn="">
                  How to use it →
                </a>
              </div>
            </article>
            <article className="dsk-card" data-astro-cid-qq4yw5kn="">
              <div className="dba small" data-astro-cid-zxzrrnrt="">
                <figure className="dba-side" data-astro-cid-zxzrrnrt="">
                  <span className="dba-chip" data-astro-cid-zxzrrnrt="">
                    Before
                  </span>
                  <video className="dba-media" src={m("/compare/before-wine.mp4?v=27")} poster={m("/compare/before-wine.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The raw clip" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Raw clip · 0:12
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
                  <video className="dba-media" src={m("/compare/after-wine.mp4?v=27")} poster={m("/compare/after-wine.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The Wine video" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Wine · 0:10
                  </figcaption>
                </figure>
              </div>
              <div className="dsk-text" data-astro-cid-qq4yw5kn="">
                <h2 data-astro-cid-qq4yw5kn="">
                  <a href="/docs/skills/wine/" data-astro-cid-qq4yw5kn="">
                    Wine
                  </a>
                </h2>
                <p data-astro-cid-qq4yw5kn="">
                  A wine-red studio, a glass phone card, a red trend line and a gold orb.
                </p>
                <code data-astro-cid-qq4yw5kn="">
                  {"/reelgen-wine"}
                </code>
                <a className="dsk-more" href="/docs/skills/wine/" data-astro-cid-qq4yw5kn="">
                  How to use it, and 1 more example →
                </a>
              </div>
            </article>
            <article className="dsk-card" data-astro-cid-qq4yw5kn="">
              <div className="dba small" data-astro-cid-zxzrrnrt="">
                <figure className="dba-side" data-astro-cid-zxzrrnrt="">
                  <span className="dba-chip" data-astro-cid-zxzrrnrt="">
                    Before
                  </span>
                  <video className="dba-media" src={m("/compare/before-glasses.mp4?v=27")} poster={m("/compare/before-glasses.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The raw clip" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Raw clip · 0:09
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
                  <video className="dba-media" src={m("/compare/after-aurora.mp4?v=27")} poster={m("/compare/after-aurora.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The Aurora video" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Aurora · 0:09
                  </figcaption>
                </figure>
              </div>
              <div className="dsk-text" data-astro-cid-qq4yw5kn="">
                <h2 data-astro-cid-qq4yw5kn="">
                  <a href="/docs/skills/aurora/" data-astro-cid-qq4yw5kn="">
                    Aurora
                  </a>
                </h2>
                <p data-astro-cid-qq4yw5kn="">
                  A word behind your head on every thought, gold karaoke captions and pull quotes.
                </p>
                <code data-astro-cid-qq4yw5kn="">
                  {"/reelgen-aurora"}
                </code>
                <a className="dsk-more" href="/docs/skills/aurora/" data-astro-cid-qq4yw5kn="">
                  How to use it, and 1 more example →
                </a>
              </div>
            </article>
            <article className="dsk-card" data-astro-cid-qq4yw5kn="">
              <div className="dba small" data-astro-cid-zxzrrnrt="">
                <figure className="dba-side" data-astro-cid-zxzrrnrt="">
                  <span className="dba-chip" data-astro-cid-zxzrrnrt="">
                    Before
                  </span>
                  <video className="dba-media" src={m("/compare/before-interview.mp4?v=27")} poster={m("/compare/before-interview.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The raw clip" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Raw clip · 0:27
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
                  <video className="dba-media" src={m("/compare/after-retro.mp4?v=27")} poster={m("/compare/after-retro.jpg?v=27")} muted loop playsInline preload="none" data-dba="" aria-label="The Retro video" data-astro-cid-zxzrrnrt="" data-muted=""></video>
                  <figcaption data-astro-cid-zxzrrnrt="">
                    Retro · 0:27
                  </figcaption>
                </figure>
              </div>
              <div className="dsk-text" data-astro-cid-qq4yw5kn="">
                <h2 data-astro-cid-qq4yw5kn="">
                  <a href="/docs/skills/retro/" data-astro-cid-qq4yw5kn="">
                    Retro
                  </a>
                </h2>
                <p data-astro-cid-qq4yw5kn="">
                  A 1980s collage: a new poster scene on every phrase, chunky headlines and film grain.
                </p>
                <code data-astro-cid-qq4yw5kn="">
                  {"/reelgen-retro"}
                </code>
                <a className="dsk-more" href="/docs/skills/retro/" data-astro-cid-qq4yw5kn="">
                  How to use it, and 1 more example →
                </a>
              </div>
            </article>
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
      <PageScripts names={["docsVideos","docsOs"]} />
    </>
  );
}
