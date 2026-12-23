import type { Metadata } from "next";
import PageScripts from "@/components/PageScripts";
import DocsHeader from "@/components/site/DocsHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { m } from "@/lib/media";

export const metadata: Metadata = {
  "title": "Tutorial 1: the ReelGen editor · ReelGen Docs",
  "description": "Learn the ReelGen editor step by step, with screenshots: add footage, ask the AI to edit, make a Layercut motion-graphics short, cut by words, add captions, music, text and effects, and export.",
  "alternates": {
    "canonical": "/docs/tutorial/editor/"
  },
  "openGraph": {
    "title": "Tutorial 1: the ReelGen editor · ReelGen Docs",
    "description": "Learn the ReelGen editor step by step, with screenshots: add footage, ask the AI to edit, make a Layercut motion-graphics short, cut by words, add captions, music, text and effects, and export.",
    "type": "website",
    "url": "/docs/tutorial/editor/",
    "siteName": "ReelGen",
    "images": [
      "/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Tutorial 1: the ReelGen editor · ReelGen Docs",
    "description": "Learn the ReelGen editor step by step, with screenshots: add footage, ask the AI to edit, make a Layercut motion-graphics short, cut by words, add captions, music, text and effects, and export.",
    "images": [
      "/og.jpg"
    ]
  }
};

export default function DocsTutorialEditorPage() {
  return (
    <>
      <style href="s-dddf7ad7" precedence="default">{".dcs-crumb[data-astro-cid-xdw7ae55]{color:inherit;text-decoration:none}.dcs-crumb[data-astro-cid-xdw7ae55]:hover{color:var(--brand)}.dcs-next[data-astro-cid-xdw7ae55]{color:var(--muted);margin:0 0 8px;font-size:15px}\n"}</style>
      <DocsHeader />
      <div className="dcs">
        <nav className="dcs-side" aria-label="Docs">
          <a href="/docs/" className="dcs-link">
            Overview
          </a>
          <span className="dcs-group">
            Tutorial
          </span>
          <a href="/docs/tutorial/editor/" className="dcs-link on" aria-current="page">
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
          <p className="k-label" data-astro-cid-xdw7ae55="">
            <a href="/docs/" className="dcs-crumb" data-astro-cid-xdw7ae55="">
              Docs
            </a>
            {" "}/ Tutorial / The editor
          </p>
          <h1 data-astro-cid-xdw7ae55="">
            Tutorial 1: the editor
          </h1>
          <p className="dcs-next" data-astro-cid-xdw7ae55="">
            Part 2:{" "}
            <a href="/docs/tutorial/mcp/" data-astro-cid-xdw7ae55="">
              use ReelGen from Claude, Codex and other AI apps (the MCP)
            </a>
            .
          </p>
          <p className="dcs-lead" data-astro-cid-xdw7ae55="">
            The ReelGen editor is a full video editor with an AI editor inside it. Drop in a raw clip, ask for what you want, and watch it cut, caption and add motion graphics on the timeline. Every screenshot here is the real app editing a real clip.
          </p>
          <h2 data-astro-cid-xdw7ae55="">
            Start
          </h2>
          <ol className="dcs-steps">
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Install the editor and open it
                </h3>
                <p>
                  The editor is the ReelGen desktop app for Mac and Windows. Install it with one line from{" "}
                  <a href="/desktop/">
                    reelgenai.com/desktop
                  </a>
                  , then open{" "}
                  <strong>
                    ReelGen
                  </strong>
                  . The home screen asks what video you are making: type it, drop your footage on the box, or pick a skill at the bottom to make your video in that style.
                </p>
                <figure className="dcs-shot">
                  <a href={m("/docs-tutorial/editor-home.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/editor-home.webp")} alt="The ReelGen home screen: a box to describe your video or drop footage, and the skills underneath" width="1800" height="1126" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Add your footage
                </h3>
                <p>
                  Drop a video on the box (MP4, MOV, audio or pictures work too) or click{" "}
                  <strong>
                    Browse
                  </strong>
                  . The editor opens with your clip already on the timeline. The first time, ReelGen reads the words in your video on this computer (
                  <em>
                    Reading your words
                  </em>
                  ); it downloads its speech model once, then it is quick.
                </p>
                <figure className="dcs-shot">
                  <a href={m("/docs-tutorial/editor-first-import.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/editor-first-import.webp")} alt="The editor right after adding a clip: the Library on the left, the preview in the middle, the timeline at the bottom and the chat on the right" width="1800" height="1126" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Know the four areas
                </h3>
                <p>
                  <strong>
                    Left:
                  </strong>
                  {" "}the Library (your media) and the panels: Prompts, Audio, Captions, Text, Effects, Transcript and Settings.{" "}
                  <strong>
                    Middle:
                  </strong>
                  {" "}the preview.{" "}
                  <strong>
                    Bottom:
                  </strong>
                  {" "}the timeline with its tools (split, trim, duplicate, delete, markers, zoom).{" "}
                  <strong>
                    Right:
                  </strong>
                  {" "}the chat, where you ask ReelGen for an edit in plain words. Click a clip on the timeline and it is attached to your next chat message.
                </p>
                <figure className="dcs-shot">
                  <a href={m("/docs-tutorial/editor-tour.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/editor-tour.webp")} alt="The four areas of the editor, with captions, the cut video and music on the timeline" width="1800" height="1126" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
          </ol>
          <h2 data-astro-cid-xdw7ae55="">
            Edit with AI
          </h2>
          <ol className="dcs-steps">
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Pick the AI that edits for you
                </h3>
                <p>
                  Click the model name under the chat box. ReelGen works with Claude, GPT (Codex), Gemini and OpenCode, using the AI apps already on your computer. One that says{" "}
                  <strong>
                    Sign in
                  </strong>
                  {" "}needs you to sign in to that app once. The{" "}
                  <strong>
                    Effort
                  </strong>
                  {" "}slider trades speed for care.
                </p>
                <figure className="dcs-shot narrow">
                  <a href={m("/docs-tutorial/editor-ai-menu.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/editor-ai-menu.webp")} alt="The model menu under the chat box: Claude, GPT, Gemini and OpenCode models, and the Effort slider" width="744" height="1300" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Ask for an edit in plain words
                </h3>
                <p>
                  Type what you want the way you would tell an editor, or click a suggestion:{" "}
                  <em>
                    Tighten the pacing and cut the pauses
                  </em>
                  ,{" "}
                  <em>
                    Add captions
                  </em>
                  ,{" "}
                  <em>
                    Add music under my voice
                  </em>
                  . Send it and ReelGen gets to work: it watches the video, finds the pauses and repeated takes, and writes a plan. You see every step in the chat.
                </p>
                <div className="dc-code">
                  <p className="dc-where">
                    In the chat
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"Tighten the pacing: cut the pauses and the repeated takes, then add captions and chill music under my voice"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy="Tighten the pacing: cut the pauses and the repeated takes, then add captions and chill music under my voice" aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
                <figure className="dcs-shot narrow">
                  <a href={m("/docs-tutorial/editor-working.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/editor-working.webp")} alt="The chat while ReelGen works: it found the pauses and the retakes and wrote the edit plan" width="744" height="1240" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Check what it did
                </h3>
                <p>
                  When it is done it tells you what it changed, and the timeline shows it. Here it took the clip from 55 to 30 seconds in 2 minutes: one clean take of the opening line instead of three, no long pauses, captions on their own track and a chill track 12 dB under the voice. The Transcript panel now says{" "}
                  <em>
                    No dead air, retakes or fillers
                  </em>
                  . Undo any step with Cmd+Z (Ctrl+Z on Windows), or ask for a change in the chat.
                </p>
                <figure className="dcs-shot">
                  <a href={m("/docs-tutorial/editor-edited.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/editor-edited.webp")} alt="After the edit: the AI's summary in the chat, the clip cut into tight pieces, a captions track and a music track" width="1800" height="1126" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Or make it in a skill's style
                </h3>
                <p>
                  Pick a skill on the home screen (Layercut, Spiral, Eclipse, Aurora, Explainer, Retro, Billboard, Wine, Vox Collage) and drop your clip, or ask for it in the chat. ReelGen builds the full motion-graphics edit for you: here a Layercut edit with a giant word behind the speaker, glowing captions and moving plates, all on the timeline so you can still change any piece.{" "}
                  <a href="/docs/skills/">
                    See every skill
                  </a>
                  .
                </p>
                <div className="dc-code">
                  <p className="dc-where">
                    In the chat
                  </p>
                  <div className="dc-box">
                    <pre>
                      <code>
                        {"Make this a Layercut short"}
                      </code>
                    </pre>
                    <button type="button" className="dc-copy" data-copy="Make this a Layercut short" aria-label="Copy">
                      Copy
                    </button>
                  </div>
                </div>
                <figure className="dcs-shot">
                  <a href={m("/docs-tutorial/editor-layercut.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/editor-layercut.webp")} alt="A Layercut edit in the editor: a big word behind the speaker's head and glowing captions, with every layer on the timeline" width="1800" height="1126" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
          </ol>
          <h2 data-astro-cid-xdw7ae55="">
            Edit by hand
          </h2>
          <ol className="dcs-steps">
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Cut by deleting words (Transcript)
                </h3>
                <p>
                  Open{" "}
                  <strong>
                    Transcript
                  </strong>
                  {" "}in the left rail. Your video is written out word by word, with pauses and repeated takes (
                  <em>
                    Retake
                  </em>
                  ) marked. Click a word to jump there; Shift-click or drag to select words, then press Delete to cut them from the video. The buttons on top cut every pause, filler word or retake in one go.
                </p>
                <figure className="dcs-shot">
                  <a href={m("/docs-tutorial/editor-transcript.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/editor-transcript.webp")} alt="The Transcript panel with retakes and pauses marked above the words" width="1600" height="1394" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Add captions
                </h3>
                <p>
                  Open{" "}
                  <strong>
                    Captions
                  </strong>
                  , pick a style (Classic, Cyan Slide, Italic Red and many more) and click{" "}
                  <strong>
                    Generate captions
                  </strong>
                  . They are made on your computer from your words, one word at a time, on their own track that you can move or hide.
                </p>
                <figure className="dcs-shot">
                  <a href={m("/docs-tutorial/editor-captions.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/editor-captions.webp")} alt="The Captions panel: Generate captions and the caption styles" width="1600" height="1394" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Add music and sound effects
                </h3>
                <p>
                  Open{" "}
                  <strong>
                    Audio
                  </strong>
                  . Under{" "}
                  <strong>
                    Music
                  </strong>
                  , filter by mood (Chill, Engaging, Inspirational, Hard…), press play to listen and{" "}
                  <strong>
                    +
                  </strong>
                  {" "}to add a track at the playhead.{" "}
                  <strong>
                    Sound effects
                  </strong>
                  {" "}has whooshes, pops and hits for your cuts. Music is turned down under speech by itself.
                </p>
                <figure className="dcs-shot">
                  <a href={m("/docs-tutorial/editor-music.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/editor-music.webp")} alt="The Audio panel with music moods and tracks" width="1600" height="1394" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Add text and effects
                </h3>
                <p>
                  <strong>
                    Text
                  </strong>
                  {" "}has ready presets (Title, Subtitle, Lower third, Big bold word): click one to add it at the playhead, then type over it in the preview.{" "}
                  <strong>
                    Effects
                  </strong>
                  {" "}adds a finish (blur, grain, vignette, soft glow) or a colour look (black and white, vintage, warm) to the selected clip.
                </p>
                <figure className="dcs-shot">
                  <a href={m("/docs-tutorial/editor-text.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/editor-text.webp")} alt="The Text panel with its presets" width="1600" height="1394" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Use a motion-graphics prompt
                </h3>
                <p>
                  <strong>
                    Prompts
                  </strong>
                  {" "}is a library of motion-graphics looks (kinetic type, product UI, charts, shapes, characters…), each with the video it made. Search or filter, then put one on your video, at a moment in it, or after it as a new piece.
                </p>
                <figure className="dcs-shot">
                  <a href={m("/docs-tutorial/editor-prompts.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/editor-prompts.webp")} alt="The Prompts library: motion-graphics looks you can add to your video" width="1600" height="1394" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
          </ol>
          <h2 data-astro-cid-xdw7ae55="">
            Export
          </h2>
          <ol className="dcs-steps">
            <li className="dcs-step">
              <div className="dcs-step-body">
                <h3>
                  Export your video
                </h3>
                <p>
                  Click{" "}
                  <strong>
                    Export
                  </strong>
                  {" "}at the top right (Cmd+E, Ctrl+E on Windows). Choose the format (MP4), the quality and whether to keep the audio, click{" "}
                  <strong>
                    Export
                  </strong>
                  {" "}and pick where to save it. The format at the top (9:16 here) sets the shape: 9:16 for Reels, Shorts and TikTok, 16:9 for YouTube.
                </p>
                <figure className="dcs-shot">
                  <a href={m("/docs-tutorial/editor-export.webp")} target="_blank" rel="noopener">
                    <img src={m("/docs-tutorial/editor-export.webp")} alt="The Export menu: format, quality and audio" width="1800" height="1126" loading="lazy" decoding="async" />
                  </a>
                </figure>
              </div>
            </li>
          </ol>
          <h2 data-astro-cid-xdw7ae55="">
            Questions
          </h2>
          <div className="dcs-faq" data-astro-cid-xdw7ae55="">
            <details data-astro-cid-xdw7ae55="">
              <summary data-astro-cid-xdw7ae55="">
                Do I need the editor to use ReelGen?
              </summary>
              <p data-astro-cid-xdw7ae55="">
                No. The editor is optional. With the{" "}
                <a href="/docs/tutorial/mcp/">
                  ReelGen MCP
                </a>
                {" "}you make the same videos from Claude, Codex, OpenCode or Antigravity without opening any window.
              </p>
            </details>
            <details data-astro-cid-xdw7ae55="">
              <summary data-astro-cid-xdw7ae55="">
                The AI says it is not connected or asks me to sign in
              </summary>
              <p data-astro-cid-xdw7ae55="">
                Open the model menu under the chat box and pick a model whose app you are signed in to, or click{" "}
                <strong>
                  Sign in
                </strong>
                {" "}next to it. Claude needs Claude Code, GPT needs Codex, and so on.
              </p>
            </details>
            <details data-astro-cid-xdw7ae55="">
              <summary data-astro-cid-xdw7ae55="">
                Where is my footage kept?
              </summary>
              <p data-astro-cid-xdw7ae55="">
                On your computer. ReelGen edits, reads your words and renders on your machine; nothing is uploaded to edit.
              </p>
            </details>
            <details data-astro-cid-xdw7ae55="">
              <summary data-astro-cid-xdw7ae55="">
                I made a mistake
              </summary>
              <p data-astro-cid-xdw7ae55="">
                Press Cmd+Z (Ctrl+Z on Windows) to undo, or ask in the chat:{" "}
                <em>
                  undo that
                </em>
                .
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
